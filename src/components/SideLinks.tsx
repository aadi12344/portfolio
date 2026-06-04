import { profile, gmailComposeUrl } from "@/app/data";

// Fixed vertical social rail on the left (classic dev-portfolio touch).
export default function SideLinks() {
  const items = [
    { label: "GH", href: profile.socials.github },
    { label: "IN", href: profile.socials.linkedin },
    { label: "✉", href: gmailComposeUrl() },
  ];
  return (
    <div className="fixed bottom-0 left-8 z-40 hidden flex-col items-center gap-5 lg:flex">
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          target={it.href.startsWith("http") ? "_blank" : undefined}
          rel={it.href.startsWith("http") ? "noreferrer" : undefined}
          className="mono text-xs text-gray-500 transition hover:-translate-y-0.5 hover:text-indigo-300"
        >
          {it.label}
        </a>
      ))}
      <span className="h-24 w-px bg-white/10" />
    </div>
  );
}
