import { Lightbulb } from "lucide-react";
import BlockFrame from "./BlockFrame";

export default function TipBlock({ block }) {
  return (
    <BlockFrame className="border-[#D4FF00]/20 bg-[#D4FF00]/[0.035]">
      <div className="flex gap-3">
        <Lightbulb className="mt-1 shrink-0 text-[#D4FF00]" size={18} />
        <p className="leading-7 text-zinc-100">{block.content}</p>
      </div>
    </BlockFrame>
  );
}
