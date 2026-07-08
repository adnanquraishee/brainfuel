export default function CodeBlock({ block }) {
  return (
    <figure className="border border-white/10 bg-black/60">
      {block.title ? <figcaption className="border-b border-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4FF00]">{block.title}</figcaption> : null}
      <pre className="overflow-x-auto p-4 text-sm text-zinc-100"><code>{block.code}</code></pre>
    </figure>
  );
}
