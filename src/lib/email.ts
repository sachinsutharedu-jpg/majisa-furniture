import "server-only";
import { Resend } from "resend";
import type { Enquiry } from "./schemas";
import { whatsappToCustomer } from "./whatsapp";
import { site } from "./site";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function rows(e: Enquiry): [string, string][] {
  const common: [string, string][] = [
    ["Name", e.name],
    ["Phone", e.phone],
    ["Email", e.email || "—"],
    ["City", e.city],
  ];
  const specific: [string, string][] =
    e.type === "piece"
      ? [
          ["Furniture", e.furnitureType],
          ["Dimensions", e.dimensions || "—"],
          ["Material", e.material || "—"],
          ["Budget", e.budget || "—"],
        ]
      : [
          ["Property", e.propertyType],
          ["Rooms", e.rooms.join(", ") || "—"],
          ["Budget", e.budget || "—"],
          ["Timeline", e.timeline || "—"],
          ["Possession", e.possession || "—"],
        ];
  return [...common, ...specific, ["Message", e.message || "—"]];
}

/** Sends the owner a notification. Returns false (without throwing) if email isn't configured. */
export async function sendEnquiryEmail(e: Enquiry, files: { name: string; url: string }[], filesSkipped = 0): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!key || !to) return false;

  const kind = e.type === "piece" ? `Custom ${e.furnitureType}` : `Full home – ${e.propertyType}`;
  const reply = whatsappToCustomer(e.phone, `Hello ${e.name}, this is ${site.name} regarding your enquiry.`);
  const table = rows(e)
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#666">${k}</td><td style="padding:6px 12px">${esc(v)}</td></tr>`)
    .join("");

  const html = `
    <h2 style="font-family:sans-serif">New enquiry: ${esc(kind)}</h2>
    <table style="font-family:sans-serif;border-collapse:collapse">${table}</table>
    ${files.length ? `<p style="font-family:sans-serif"><b>Attachments</b> (saved in your Google Drive):<br>${files.map((f) => `<a href="${esc(f.url)}">${esc(f.name)}</a>`).join("<br>")}</p>` : ""}
    ${filesSkipped ? `<p style="font-family:sans-serif;color:#b45309">${filesSkipped} attachment(s) could not be saved — connect Google Drive in the admin portal. Ask the customer to resend them on WhatsApp.</p>` : ""}
    <p style="font-family:sans-serif"><a href="${reply}">Reply on WhatsApp</a></p>`;

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from: process.env.ENQUIRY_FROM_EMAIL ?? "Shree Majisa Furniture <onboarding@resend.dev>",
    to,
    replyTo: e.email || undefined,
    subject: `New enquiry – ${kind} – ${e.name} (${e.city})`,
    html,
  });
  if (error) throw new Error(error.message);
  return true;
}
