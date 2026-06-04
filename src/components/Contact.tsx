import { profile, gmailComposeUrl } from "@/app/data";
import Heading from "./Heading";
import Reveal from "./Reveal";

export default function Contact() {
  const gmail = gmailComposeUrl();

  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <Heading num="05" title="Get In Touch" />
      </Reveal>
      <Reveal delay={80}>
        <div className="mx-auto max-w-xl text-center">
          <p className="text-lg leading-relaxed text-gray-400">
            I&apos;m currently {profile.availability.toLowerCase()} Whether you
            have a role, a project, or just want to connect — my inbox is open.
          </p>
          <a
            href={gmail}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block rounded-lg border border-indigo-400/40 px-8 py-3.5 font-medium text-indigo-200 transition hover:bg-indigo-500/10 hover:text-white"
          >
            Say hello
          </a>
          <div className="mono mt-8 flex flex-col items-center gap-2 text-sm text-gray-500">
            <a
              href={gmail}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-gray-300"
            >
              {profile.email}
            </a>
            <span>{profile.phone}</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
