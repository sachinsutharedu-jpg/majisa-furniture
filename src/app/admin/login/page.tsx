import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { adminConfigured, isAdmin } from "@/lib/auth";
import { LogoMark } from "@/components/Logo";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Admin login", robots: { index: false, follow: false } };

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-100 p-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-xl">
        <div className="flex flex-col items-center text-center">
          <LogoMark className="h-14 w-14" />
          <h1 className="mt-4 font-serif text-2xl font-bold text-wood-dark">Shree Majisa Admin</h1>
          <p className="mt-1 text-sm text-stone-500">Sign in to manage your website</p>
        </div>
        {adminConfigured() ? (
          <LoginForm />
        ) : (
          <p className="mt-6 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
            Admin login is not set up yet. Add <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code> and <code>ADMIN_SESSION_SECRET</code> to the environment variables.
          </p>
        )}
      </div>
    </main>
  );
}
