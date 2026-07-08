export default function RacingLoader({ label = "Running structured solver" }) {
  const bars = [38, 62, 84, 48, 72, 96, 58, 76, 44, 88, 66, 52];

  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
      <div className="relative w-full max-w-md border border-white/10 bg-black/55 p-6 shadow-[0_0_40px_rgba(212,255,0,.08)]">
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4FF00]">SYS//ACTIVE</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">BLOCK_LOAD</span>
        </div>
        <div className="flex h-28 items-end justify-center gap-2 border-b border-white/10 pb-3">
          {bars.map((height, index) => (
            <span key={index} className="racing-load-bar block w-4 bg-[#D4FF00]" style={{ height: `${height}%`, animationDelay: `${index * 0.07}s` }} />
          ))}
        </div>
        <div className="mt-5 h-1 overflow-hidden bg-white/10">
          <div className="racing-progress h-full w-1/2 bg-[#D4FF00]" />
        </div>
        <p className="mt-5 font-mono text-xs uppercase tracking-[0.24em] text-zinc-400">{label}...</p>
      </div>
    </div>
  );
}
