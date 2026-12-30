"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ExternalLink, FolderKanban, Inbox, LayoutDashboard, LayoutGrid, LogOut, Menu, Sofa, X } from "lucide-react";
import { LogoMark } from "@/components/Logo";
import { logout } from "../actions";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/categories", label: "Categories", icon: LayoutGrid },
  { href: "/admin/products", label: "Products", icon: Sofa },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
];

export function AdminNav({ newEnquiries = 0 }: { newEnquiries?: number }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));

  return (
    <>
      {/* mobile top bar */}
      <div className="flex items-center justify-between bg-wood-dark px-4 py-3 text-white lg:hidden">
        <span className="flex items-center gap-2 font-serif font-bold"><LogoMark className="h-8 w-8" /> Admin</span>
        <button onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>

      <aside className={`${open ? "block" : "hidden"} bg-wood-dark text-white lg:fixed lg:inset-y-0 lg:block lg:w-64`}>
        <div className="hidden items-center gap-3 px-6 py-6 lg:flex">
          <LogoMark className="h-10 w-10" />
          <div className="leading-tight">
            <p className="font-serif text-lg font-bold">Shree Majisa</p>
            <p className="text-[11px] tracking-[0.3em] text-accent">ADMIN</p>
          </div>
        </div>
        <nav className="space-y-1 px-3 pb-4 lg:pb-0">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${active(href) ? "bg-white/15 text-white" : "text-white/75 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon className="h-5 w-5" />
              <span className="flex-1">{label}</span>
              {href === "/admin/enquiries" && newEnquiries > 0 && (
                <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-white">{newEnquiries}</span>
              )}
            </Link>
          ))}
          <div className="my-3 border-t border-white/10" />
          <a href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-white/75 hover:bg-white/10 hover:text-white">
            <ExternalLink className="h-5 w-5" /> View website
          </a>
          <form action={logout}>
            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-white/75 hover:bg-white/10 hover:text-white">
              <LogOut className="h-5 w-5" /> Sign out
            </button>
          </form>
        </nav>
      </aside>
    </>
  );
}
