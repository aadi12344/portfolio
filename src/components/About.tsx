import { profile, services } from "@/app/data";
import Heading from "./Heading";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <Heading num="01" title="About" />
      </Reveal>

      <div className="grid gap-12 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <div className="space-y-4 text-gray-400">
            <p className="leading-relaxed">
              I&apos;m a full-stack developer and AI product builder, and a
              founding team member of the{" "}
              <span className="text-gray-200">Maya AI platform</span>. I
              specialize in building scalable systems, integrating LLMs, and
              turning complex business requirements into elegant technical
              solutions.
            </p>
            <p className="leading-relaxed">
              Currently pursuing my B.Tech in Information Technology at{" "}
              <span className="text-gray-200">
                Delhi Technological University (DTU)
              </span>
              , graduating 2026. {profile.availability}
            </p>
            <p className="leading-relaxed">
              I care about clean architecture, fast products, and shipping things
              people actually use.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="md:col-span-2">
          <div className="space-y-3">
            {services.map((s) => (
              <div
                key={s.title}
                className="card rounded-xl p-4"
              >
                <h3 className="font-medium text-gray-100">{s.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{s.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
