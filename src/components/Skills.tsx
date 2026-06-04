import { skills } from "@/app/data";
import Heading from "./Heading";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <Heading num="02" title="Tech Stack" />
      </Reveal>
      <Reveal delay={80}>
        <div className="flex flex-wrap gap-3">
          {skills.map((s) => (
            <span
              key={s}
              className="mono rounded-lg border border-white/8 bg-white/[0.02] px-4 py-2 text-sm text-gray-300 transition hover:border-indigo-400/40 hover:text-white"
            >
              {s}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
