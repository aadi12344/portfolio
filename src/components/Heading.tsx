// Numbered section heading, e.g. "01. About"
export default function Heading({
  num,
  title,
}: {
  num: string;
  title: string;
}) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <h2 className="flex items-baseline gap-3 text-2xl font-bold text-white sm:text-3xl">
        <span className="mono text-base font-normal text-indigo-400">
          {num}.
        </span>
        {title}
      </h2>
      <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
    </div>
  );
}
