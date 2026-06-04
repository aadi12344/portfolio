import { projects } from "@/app/data";
import Heading from "./Heading";
import Reveal from "./Reveal";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <Heading num="03" title="Selected Work" />
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((p, idx) => {
          const external = p.link.startsWith("http");
          return (
            <Reveal key={p.title} delay={(idx % 2) * 100}>
              <a
                href={p.link}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="card group flex h-full flex-col rounded-2xl p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="mono text-xs uppercase tracking-wider text-indigo-300/70">
                    {p.category}
                  </span>
                  {external && (
                    <span className="text-gray-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-300">
                      ↗
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-xl font-semibold text-gray-100 transition group-hover:text-white">
                  {p.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-500">
                  {p.description}
                </p>
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
