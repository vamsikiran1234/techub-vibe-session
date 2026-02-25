export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950">

      {/* Soft background orbs */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-700/30 blur-2xl" />

      {/* Glass card */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur-xl">

        {/* Status badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="text-xs font-medium tracking-wide text-emerald-400">
            Environment Ready
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Live Build Session
        </h1>

        {/* Subtitle */}
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          Stack initialized. Backend and frontend are running.
          <br />
          Ready to build.
        </p>

        {/* Divider */}
        <div className="my-8 h-px bg-white/10" />

        {/* Stack info */}
        <div className="space-y-3">
          {[
            { label: "Frontend", value: "Next.js 16 · Tailwind · TypeScript" },
            { label: "Backend",  value: "Node.js · Express · REST" },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-widest text-slate-500">
                {label}
              </span>
              <span className="text-xs text-slate-300">{value}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
