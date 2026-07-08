"use client";

import { BlockMath } from "react-katex";

export default function EquationBlock({ block }) {
  return (
    <div className="border-l-2 border-[#D4FF00] bg-white/[0.025] px-4 py-3">
      {block.label ? <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">{block.label}</p> : null}
      <div className="math-display overflow-x-auto">
        <BlockMath math={block.content || ""} />
      </div>
    </div>
  );
}
