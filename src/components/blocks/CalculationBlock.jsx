"use client";

import { BlockMath } from "react-katex";
import BlockFrame from "./BlockFrame";

export default function CalculationBlock({ block }) {
  return (
    <BlockFrame>
      <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#D4FF00]">{block.title || "Working"}</h4>
      <div className="space-y-3">
        {(block.steps || []).map((step, index) => (
          <div key={`${step}-${index}`} className="math-display overflow-x-auto border border-white/10 bg-black/45 px-3 py-2">
            <BlockMath math={step || ""} />
          </div>
        ))}
      </div>
    </BlockFrame>
  );
}
