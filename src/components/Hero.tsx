"use client";

import { useEffect, useState } from "react";
import { profile } from "@/app/data";

const ROLES = [
  "Full-Stack Developer",
  "AI Product Builder",
  "Founding Engineer @ Maya",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const full = ROLES[i];
    let delay = del ? 40 : 75;
    if (!del && text === full) delay = 1800;
    else if (del && text === "") delay = 250;

    const t = setTimeout(() => {
      if (!del && text === full) setDel(true);
      else if (del && text === "") {
        setDel(false);
        setI((p) => (p + 1) % ROLES.length);
      } else {
        setText(full.slice(0, del ? text.length - 1 : text.length + 1));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <section className="relative flex min-h-screen items-center px-6">
      <div className="mx-auto w-full max-w-5xl">
        <p className="mono mb-5 text-sm text-indigo-300/80">
          Hi, my name is
        </p>
        <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
          {profile.name}.
        </h1>
        <h2 className="mt-3 flex h-12 items-center text-3xl font-semibold text-gray-400 sm:text-5xl">
          <span className="accent-text">{text}</span>
          <span className="caret ml-1 font-light text-indigo-400">|</span>
        </h2>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-gray-400">
          {profile.tagline}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="rounded-lg bg-indigo-500 px-6 py-3 font-medium text-white transition hover:bg-indigo-400"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-white/10 px-6 py-3 font-medium text-gray-200 transition hover:border-indigo-400/50 hover:text-white"
          >
            Get in touch
          </a>
        </div>

        <div className="mono mt-14 flex flex-wrap gap-x-8 gap-y-2 text-sm text-gray-500">
          <span>📍 {profile.location}</span>
          <span>🎓 DTU · B.Tech IT (2026)</span>
          <span>✦ {profile.availability}</span>
        </div>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-gray-600">
        <span className="mono">scroll ↓</span>
      </div>
    </section>
  );
}
