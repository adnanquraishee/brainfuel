"use client";

import { BlockMath } from "react-katex";
import { Sigma } from "lucide-react";
import BlockFrame from "./BlockFrame";

export default function FormulaBlock({ block }) {
  return (
    <BlockFrame className="border-[#D4FF00]/25 bg-[#D4FF00]/[0.035]">
      <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4FF00]">
        <Sigma size={15} /> {block.title || "Formula"}
      </div>
      <div className="math-display overflow-x-auto">
        <BlockMath math={block.content || ""} />
      </div>
    </BlockFrame>
  );
}
