"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { checkCredentials, createSession, destroySession, requireAdmin } from "@/lib/auth";
import { allCategories, allProducts, allProjects } from "@/lib/data";
import { disconnectDrive, trashRemovedImages } from "@/lib/drive";
import { deleteContent, deleteEnquiry, getContent, reorderContent, saveContent, updateEnquiryStatus, type EnquiryStatus, type Kind } from "@/lib/store";
import { slugify } from "@/lib/slug";
import type { CategoryRec, Img, ProductRec, ProjectRec } from "@/content/types";

export type ActionResult = { ok: true; id?: string } | { ok: false; error: string };

/* ---------- Auth ---------- */
export async function login(_prev: { error?: string; email?: string } | undefined, form: FormData) {
  const email = String(form.get("email") ?? "");
  const password = String(form.get("password") ?? "");
  if (!checkCredentials(email, password)) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return { error: "Wrong email or password.", email }; // keep the email filled in after the form resets
  }
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------- Helpers ---------- */
const img = z.object({ src: z.string().min(1).max(500), alt: z.string().max(200) });
const lines = z.array(z.string().trim().min(1).max(120)).max(30);
const slugField = z.string().trim().max(80).regex(/^[a-z0-9-]*$/, "Web address can only use a-z, 0-9 and -");

const srcs = (images: (Img | null | undefined)[]) => images.filter((i): i is Img => !!i).map((i) => i.src);

function refresh() {
  revalidatePath("/", "layout"); // public site picks up changes immediately
}

function fail(e: unknown): ActionResult {
  if (e instanceof z.ZodError) return { ok: false, error: e.issues[0]?.message ?? "Please check the form." };
  return { ok: false, error: e instanceof Error ? e.message : "Something went wrong." };
}

function uniqueSlug(wanted: string, taken: string[]) {
  const base = wanted || "item";
  let slug = base;
  for (let n = 2; taken.includes(slug); n++) slug = `${base}-${n}`;
  return slug;
}

/* ---------- Categories ---------- */
const categoryInput = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2, "Please enter a name").max(60),
  slug: slugField,
  blurb: z.string().trim().max(160),
  image: img.nullable(),
  visible: z.boolean(),
});

export async function saveCategory(input: z.input<typeof categoryInput>): Promise<ActionResult> {
  await requireAdmin();
  try {
    const d = categoryInput.parse(input);
    const all = await allCategories();
    const prev = all.find((c) => c.id === d.id);
    const id = prev?.id ?? randomUUID();
    const slug = uniqueSlug(d.slug || slugify(d.name), all.filter((c) => c.id !== id).map((c) => c.slug));
    await saveContent<CategoryRec>("category", id, { slug, name: d.name, blurb: d.blurb, image: d.image, visible: d.visible });
    if (prev) await trashRemovedImages(srcs([prev.image]), srcs([d.image]));
    refresh();
    return { ok: true, id };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteCategory(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    const count = (await allProducts()).filter((p) => p.categoryId === id).length;
    if (count) return { ok: false, error: `This category still has ${count} product(s). Move or delete them first.` };
    const prev = await getContent<CategoryRec>("category", id);
    await deleteContent(id);
    if (prev) await trashRemovedImages(srcs([prev.image]), []);
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/* ---------- Products ---------- */
const productInput = z.object({
  id: z.string().optional(),
  categoryId: z.string().min(1, "Please choose a category"),
  name: z.string().trim().min(2, "Please enter a name").max(80),
  slug: slugField,
  summary: z.string().trim().max(160),
  description: z.string().trim().max(2000),
  images: z.array(img).max(20),
  materials: lines,
  sizes: lines,
  features: lines,
  featured: z.boolean(),
  visible: z.boolean(),
});

export async function saveProduct(input: z.input<typeof productInput>): Promise<ActionResult> {
  await requireAdmin();
  try {
    const d = productInput.parse(input);
    if (!(await allCategories()).some((c) => c.id === d.categoryId)) return { ok: false, error: "Please choose a category." };
    const all = await allProducts();
    const prev = all.find((p) => p.id === d.id);
    const id = prev?.id ?? randomUUID();
    const slug = uniqueSlug(d.slug || slugify(d.name), all.filter((p) => p.id !== id).map((p) => p.slug));
    const { id: _ignored, ...rest } = d;
    await saveContent<ProductRec>("product", id, { ...rest, slug });
    if (prev) await trashRemovedImages(srcs(prev.images), srcs(d.images));
    refresh();
    return { ok: true, id };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteProduct(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    const prev = await getContent<ProductRec>("product", id);
    await deleteContent(id);
    if (prev) await trashRemovedImages(srcs(prev.images), []);
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/* ---------- Projects ---------- */
const projectInput = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2, "Please enter a title").max(100),
  slug: slugField,
  location: z.string().trim().max(80),
  propertyType: z.string().trim().min(2, "Please enter the property type (e.g. 3BHK Flat)").max(60),
  year: z.string().trim().max(10),
  summary: z.string().trim().max(600),
  cover: img.nullable(),
  rooms: z
    .array(z.object({ name: z.string().trim().min(1, "Every room needs a name").max(60), note: z.string().trim().max(300), images: z.array(img).max(20) }))
    .max(20),
  featured: z.boolean(),
  visible: z.boolean(),
});

const projectImages = (p: Pick<ProjectRec, "cover" | "rooms">) => srcs([p.cover, ...p.rooms.flatMap((r) => r.images)]);

export async function saveProject(input: z.input<typeof projectInput>): Promise<ActionResult> {
  await requireAdmin();
  try {
    const d = projectInput.parse(input);
    const all = await allProjects();
    const prev = all.find((p) => p.id === d.id);
    const id = prev?.id ?? randomUUID();
    const slug = uniqueSlug(d.slug || slugify(d.title), all.filter((p) => p.id !== id).map((p) => p.slug));
    const { id: _ignored, ...rest } = d;
    await saveContent<ProjectRec>("project", id, { ...rest, slug });
    if (prev) await trashRemovedImages(projectImages(prev), projectImages(d));
    refresh();
    return { ok: true, id };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteProject(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    const prev = await getContent<ProjectRec>("project", id);
    await deleteContent(id);
    if (prev) await trashRemovedImages(projectImages(prev), []);
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/* ---------- List controls ---------- */
const kinds = z.enum(["category", "product", "project"]);

export async function reorder(kind: Kind, orderedIds: string[]): Promise<ActionResult> {
  await requireAdmin();
  try {
    kinds.parse(kind);
    await reorderContent(kind, z.array(z.string()).max(500).parse(orderedIds));
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function toggleFlag(kind: Kind, id: string, flag: "visible" | "featured"): Promise<ActionResult> {
  await requireAdmin();
  try {
    kinds.parse(kind);
    if (flag === "featured" && kind === "category") return { ok: false, error: "Categories cannot be featured." };
    const row = await getContent<Record<string, unknown>>(kind, id);
    if (!row) return { ok: false, error: "Item not found." };
    await saveContent(kind, id, { ...row, [flag]: !row[flag] });
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function disconnectGoogleDrive() {
  await requireAdmin();
  await disconnectDrive();
  redirect("/admin?drive=disconnected");
}

/* ---------- Enquiries ---------- */
const enquiryStatuses = z.enum(["new", "contacted", "quoted", "won", "lost"]);

export async function setEnquiryStatus(id: string, status: EnquiryStatus): Promise<ActionResult> {
  await requireAdmin();
  try {
    await updateEnquiryStatus(z.string().min(1).parse(id), enquiryStatuses.parse(status));
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteEnquiryAction(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    const removed = await deleteEnquiry(z.string().min(1).parse(id));
    if (removed) {
      const { promises: fs } = await import("fs");
      const path = await import("path");
      for (const f of removed.files) {
        const m = f.url.match(/^\/api\/admin\/enquiry-file\/(enq-[a-f0-9-]{36}\.(?:jpg|png|webp|pdf))$/);
        if (m) await fs.unlink(path.join(process.cwd(), ".data", "uploads", m[1])).catch(() => {});
      }
    }
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}
