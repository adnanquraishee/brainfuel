import BlockFrame from "./BlockFrame";

export default function DefinitionBlock({ block }) {
  return (
    <BlockFrame className="border-[#D4FF00]/20">
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4FF00]">Definition // {block.term}</p>
      <p className="leading-7 text-zinc-100">{block.content}</p>
    </BlockFrame>
  );
}
