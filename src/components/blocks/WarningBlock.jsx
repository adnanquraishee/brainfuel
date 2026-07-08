import { AlertTriangle } from "lucide-react";
import BlockFrame from "./BlockFrame";

export default function WarningBlock({ block }) {
  return (
    <BlockFrame className="border-yellow-300/30 bg-yellow-300/[0.04]">
      <div className="flex gap-3 text-yellow-100">
        <AlertTriangle className="mt-1 shrink-0" size={18} />
        <p className="leading-7">{block.content}</p>
      </div>
    </BlockFrame>
  );
}
