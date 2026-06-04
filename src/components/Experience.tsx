import { experience } from "@/app/data";
import Heading from "./Heading";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <Heading num="04" title="Experience" />
      </Reveal>

      <div className="space-y-5">
        {experience.map((job, idx) => (
          <Reveal key={job.company} delay={idx * 100}>
            <div className="card rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold text-gray-100">
                  {job.role}
                  <span className="accent-text"> · {job.company}</span>
                </h3>
              </div>
              <p className="mono mt-1 text-xs text-gray-500">{job.period}</p>
              <ul className="mt-5 space-y-3">
                {job.points.map((pt, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm leading-relaxed text-gray-400"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo-400/70" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
