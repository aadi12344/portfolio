"use client";

import { useEffect, useState } from "react";
import { profile } from "@/app/data";

const LINES = [
  "initializing",
  "loading projects",
  "compiling experience",
  "establishing connection",
  "ready",
];

export default function Loader() {
  const [done, setDone] = useState(false);
  const [fading, setFading] = useState(false);
  const [shown, setShown] = useState<string[]>([]);
  const [typed, setTyped] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // If we've already loaded this session, skip the intro.
    if (sessionStorage.getItem("seen-intro")) {
      setDone(true);
      return;
    }

    let line = 0;
    let char = 0;
    let timer: ReturnType<typeof setTimeout>;

    function step() {
      if (line >= LINES.length) {
        setProgress(100);
        timer = setTimeout(() => {
          setFading(true);
          timer = setTimeout(() => {
            sessionStorage.setItem("seen-intro", "1");
            setDone(true);
          }, 600);
        }, 450);
        return;
      }
      const current = LINES[line];
      if (char <= current.length) {
        setTyped(current.slice(0, char));
        char++;
        timer = setTimeout(step, 28);
      } else {
        setShown((p) => [...p, current]);
        setTyped("");
        line++;
        char = 0;
        setProgress(Math.round((line / LINES.length) * 100));
        timer = setTimeout(step, 130);
      }
    }
    timer = setTimeout(step, 250);
    return () => clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0b0d12] ${
        fading ? "[animation:loader-out_0.6s_ease-in_forwards]" : ""
      }`}
    >
      <div className="w-full max-w-sm px-8">
        {/* name */}
        <p className="mb-8 text-center text-xl font-semibold tracking-tight text-white">
          {profile.name}
        </p>

        {/* typed log */}
        <div className="mono mb-6 h-24 text-left text-xs text-gray-500">
          {shown.map((l, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-indigo-400">✓</span>
              <span>{l}</span>
            </div>
          ))}
          {typed && (
            <div className="flex items-center gap-2 text-gray-400">
              <span className="text-indigo-400/60">›</span>
              <span>{typed}</span>
              <span className="caret text-indigo-400">_</span>
            </div>
          )}
        </div>

        {/* progress bar */}
        <div className="h-px w-full overflow-hidden bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-indigo-400 to-teal-400 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mono mt-3 text-right text-[10px] text-gray-600">
          {progress}%
        </p>
      </div>
    </div>
  );
}
