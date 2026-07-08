import BlockFrame from "./BlockFrame";

export default function DiagramBlock({ block }) {
  return (
    <BlockFrame>
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4FF00]">{block.title || "Diagram"}</p>
      <div className="flex flex-wrap items-center gap-3">
        {(block.nodes || []).map((node) => (
          <span key={node.id} className="border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-zinc-100">{node.label}</span>
        ))}
      </div>
      {(block.edges || []).length ? <p className="mt-3 text-xs text-zinc-500">{block.edges.map((edge) => `${edge.from} -> ${edge.to}`).join(" / ")}</p> : null}
    </BlockFrame>
  );
}
