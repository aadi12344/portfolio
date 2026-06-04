// Subtle, professional background: a faint grid + two slow drifting aurora blobs.
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* faint grid */}
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
        }}
      />
      {/* aurora blobs */}
      <div
        className="aurora h-[40rem] w-[40rem] bg-indigo-600"
        style={{ top: "-10rem", left: "-8rem" }}
      />
      <div
        className="aurora h-[34rem] w-[34rem] bg-teal-500"
        style={{ bottom: "-12rem", right: "-6rem", animationDelay: "6s" }}
      />
    </div>
  );
}
