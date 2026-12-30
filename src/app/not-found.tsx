import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="site-bg flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <LogoMark className="h-14 w-14" />
      <p className="eyebrow mt-6">404</p>
      <h1 className="mt-2 font-serif text-4xl">Page not found</h1>
      <p className="mt-3 text-muted">The page you&apos;re looking for doesn&apos;t exist or was removed.</p>
      <Link href="/" className="btn-primary mt-8">Back to home</Link>
    </main>
  );
}
