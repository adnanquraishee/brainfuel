import { BadgeCheck } from "lucide-react";
import BlockFrame from "./BlockFrame";

export default function ExamTipBlock({ block }) {
  return (
    <BlockFrame className="border-[#D4FF00]/30 bg-[#D4FF00]/[0.045]">
      <div className="flex gap-3">
        <BadgeCheck className="mt-1 shrink-0 text-[#D4FF00]" size={18} />
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4FF00]">Pro Tip</p>
          <p className="mt-2 leading-7 text-zinc-100">{block.content}</p>
        </div>
      </div>
    </BlockFrame>
  );
}
