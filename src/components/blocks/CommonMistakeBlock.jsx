import { CircleAlert } from "lucide-react";
import BlockFrame from "./BlockFrame";

export default function CommonMistakeBlock({ block }) {
  return (
    <BlockFrame className="border-red-300/25 bg-red-300/[0.035]">
      <div className="flex gap-3">
        <CircleAlert className="mt-1 shrink-0 text-red-200" size={18} />
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-red-200">Common Mistake</p>
          <p className="mt-2 leading-7 text-zinc-100">{block.content}</p>
        </div>
      </div>
    </BlockFrame>
  );
}
