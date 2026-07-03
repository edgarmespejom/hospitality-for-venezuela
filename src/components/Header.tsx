"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const nav = [
  { href: "/restaurants", label: "Restaurants" },
  { href: "/faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-teal shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image src="/logo-icon.png" alt="Hospitality for Venezuela" width={627} height={264} className="h-10 w-auto brightness-0 invert" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {nav.map((n, i) => (
            <span key={n.href} className="flex items-center gap-6">
              {i > 0 && <span className="w-px h-4 bg-cream/30" />}
              <Link href={n.href} className="text-cream hover:text-mango font-semibold text-sm transition-colors">
                {n.label}
              </Link>
            </span>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button className="md:hidden text-cream" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-teal border-t border-teal/60 px-4 pb-4 flex flex-col gap-3">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-cream hover:text-mango font-semibold text-sm" onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href="/join" className="bg-coral text-cream font-bold text-sm px-5 py-2 rounded-full text-center hover:bg-red-400 transition-colors" onClick={() => setOpen(false)}>
            Get Involved
          </Link>
        </nav>
      )}
    </header>
  );
}
