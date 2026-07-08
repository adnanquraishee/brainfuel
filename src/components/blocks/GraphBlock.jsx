import BlockFrame from "./BlockFrame";

export default function GraphBlock({ block }) {
  return (
    <BlockFrame>
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4FF00]">{block.title || "Graph"}</p>
      <div className="flex h-40 items-end gap-2 border-b border-l border-white/15 px-3">
        {(block.series || []).map((point, index) => (
          <span key={index} className="w-8 bg-[#D4FF00]" style={{ height: `${Math.max(8, Math.min(100, point.value || 0))}%` }} title={point.label} />
        ))}
      </div>
    </BlockFrame>
  );
}
