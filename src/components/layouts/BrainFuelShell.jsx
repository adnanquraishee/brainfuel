import Link from "next/link";

export function BrainFuelHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center border border-[#D4FF00]/35 bg-[#D4FF00] text-sm font-black text-black shadow-[0_0_24px_rgba(212,255,0,.18)]">BF</span>
          <span>
            <span className="block text-sm font-black uppercase italic tracking-[0.22em] text-white">BrainFuel</span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4FF00]/70">Assignment OS</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          <Link href="/assignment-solver" className="border border-[#D4FF00]/30 bg-[#D4FF00]/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4FF00] transition hover:bg-[#D4FF00] hover:text-black">Assignment Solver</Link>
          <span className="border border-white/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">Tutor Phase 2</span>
        </nav>
      </div>
    </header>
  );
}

export default function BrainFuelShell({ children, eyebrow = "BRAINFUEL", title, subtitle, action }) {
  return (
    <main className="bf-noise min-h-screen bg-[#050505] text-white">
      <div className="pointer-events-none fixed inset-0 telemetry-grid opacity-50" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(212,255,0,.09),transparent_28rem),linear-gradient(180deg,rgba(255,255,255,.035),transparent_18rem)]" />

      <BrainFuelHeader />

      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-28 md:px-8 md:pb-12 md:pt-32">
        <div className="mb-9 grid gap-6 border-b border-white/10 pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.35em] text-[#D4FF00]">{eyebrow}</p>
            <h1 className="bf-display max-w-5xl text-[clamp(3rem,8vw,8rem)] font-black leading-[0.82] text-white">{title}</h1>
            {subtitle ? <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-400 md:text-lg">{subtitle}</p> : null}
          </div>
          {action}
        </div>
        {children}
      </section>
    </main>
  );
}

export function Panel({ children, className = "" }) {
  return (
    <section className={`relative overflow-hidden border border-white/10 bg-black/60 p-5 shadow-[0_24px_80px_rgba(0,0,0,.42)] backdrop-blur-xl md:p-6 ${className}`}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4FF00]/60 to-transparent" />
      {children}
    </section>
  );
}

export function MetaPill({ children, tone = "muted" }) {
  const toneClass = tone === "hot" ? "border-[#D4FF00]/25 bg-[#D4FF00]/10 text-[#D4FF00]" : "border-white/10 bg-white/[0.04] text-zinc-300";
  return <span className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] ${toneClass}`}>{children}</span>;
}
