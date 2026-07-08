import BlockFrame from "./BlockFrame";

export default function GivenBlock({ block }) {
  return (
    <BlockFrame>
      <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[#D4FF00]">{block.title || "Given"}</h4>
      <div className="space-y-2">
        {(block.items || []).map((item, index) => (
          <div key={`${item}-${index}`} className="border border-white/10 bg-black/35 px-3 py-2 text-sm leading-6 text-zinc-100">
            {item}
          </div>
        ))}
      </div>
    </BlockFrame>
  );
}
