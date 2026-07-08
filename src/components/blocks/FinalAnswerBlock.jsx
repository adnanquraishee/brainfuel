import { CheckCircle2 } from "lucide-react";
import BlockFrame from "./BlockFrame";

export default function FinalAnswerBlock({ block }) {
  return (
    <BlockFrame className="border-[#D4FF00]/40 bg-[#D4FF00]/[0.07]">
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#D4FF00]">
        <CheckCircle2 size={16} /> Final Answer
      </div>
      <p className="mt-3 text-2xl font-black text-white">{block.content}</p>
      {block.unit ? <p className="mt-1 text-sm text-zinc-400">{block.unit}</p> : null}
    </BlockFrame>
  );
}
