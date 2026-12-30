"use client";

import Link from "next/link";
import { useId } from "react";

/** Wooden "SM" monogram badge. */
export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  // unique ids: the logo appears several times per page (some copies hidden on mobile/desktop)
  const uid = useId().replace(/:/g, "");
  const wood = `lm-wood-${uid}`;
  const gold = `lm-gold-${uid}`;
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <defs>
        <linearGradient id={wood} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a8703c" />
          <stop offset="0.55" stopColor="#7a4a22" />
          <stop offset="1" stopColor="#4e2e14" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3d9a4" />
          <stop offset="1" stopColor="#c99a4e" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="13" fill={`url(#${wood})`} />
      {/* subtle grain lines */}
      <g stroke="#fff" strokeOpacity="0.08" strokeWidth="0.8" fill="none">
        <path d="M6 12c10 3 26-2 36 1" /><path d="M5 22c12 2 24-3 38 0" /><path d="M6 33c10 3 26-2 36 1" />
      </g>
      <rect x="4" y="4" width="40" height="40" rx="10" fill="none" stroke={`url(#${gold})`} strokeOpacity="0.55" strokeWidth="1" />
      <text x="24" y="31" textAnchor="middle" fontFamily="var(--font-playfair), Georgia, serif" fontSize="19" fontWeight="700" fill={`url(#${gold})`} letterSpacing="-0.5">
        SM
      </text>
    </svg>
  );
}

/** Full logo: monogram + "Shree Majisa" + "FURNITURE". */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-3 ${className}`} aria-label="Shree Majisa Furniture – home">
      <LogoMark className="h-11 w-11 shrink-0 drop-shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.45rem] font-bold tracking-tight ${light ? "text-white" : "text-wood-dark"}`}>Shree Majisa</span>
        <span className={`mt-1 text-[0.62rem] font-semibold tracking-[0.42em] ${light ? "text-accent" : "text-accent"}`}>FURNITURE</span>
      </span>
    </Link>
  );
}
