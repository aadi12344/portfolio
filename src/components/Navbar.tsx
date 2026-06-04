"use client";

import { useEffect, useState } from "react";
import { profile } from "@/app/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        className={`group relative mx-auto flex max-w-3xl items-center justify-between overflow-hidden rounded-full px-5 py-3 transition-all duration-300 ${
          scrolled
            ? "bg-white/[0.06] shadow-xl shadow-black/40 backdrop-blur-2xl backdrop-saturate-150"
            : "bg-white/[0.03] backdrop-blur-xl backdrop-saturate-150"
        }`}
        style={{
          // glossy "mirror" sheen: a soft light highlight along the top edge
          backgroundImage:
            "linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0) 45%)",
        }}
      >
        {/* top highlight line for the glass/mirror effect */}
        <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        {/* faint diagonal glare */}
        <span className="pointer-events-none absolute -inset-y-4 left-[-20%] w-1/3 -rotate-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <a href="#" className="font-semibold tracking-tight">
          {profile.name.split(" ")[0]}
          <span className="accent-text"> {profile.name.split(" ")[1]?.[0]}.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-gray-400 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/Aaditya_Mathur_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-white/10 px-4 py-1.5 text-sm text-gray-100 transition hover:bg-indigo-500/30 hover:text-white"
          >
            Résumé
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            <span className="block h-px w-6 bg-gray-300" />
            <span className="block h-px w-6 bg-gray-300" />
            <span className="block h-px w-4 bg-gray-300" />
          </div>
        </button>
      </nav>

      {open && (
        <div
          className="mx-auto mt-2 max-w-3xl rounded-2xl bg-white/[0.06] px-5 py-2 shadow-xl shadow-black/40 backdrop-blur-2xl backdrop-saturate-150 md:hidden"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0) 50%)",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm text-gray-300 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/Aaditya_Mathur_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="block py-2.5 text-sm text-indigo-300 transition hover:text-white"
          >
            Résumé
          </a>
        </div>
      )}
    </header>
  );
}
