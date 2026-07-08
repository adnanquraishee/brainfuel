export default function HeadingBlock({ block }) {
  const Tag = block.level <= 2 ? "h2" : "h3";
  const className = block.level <= 2
    ? "border-b border-white/10 pb-3 text-3xl font-black uppercase italic text-white"
    : "border-l-2 border-[#D4FF00] pl-4 text-xl font-black uppercase italic text-white";

  return <Tag className={className}>{block.content}</Tag>;
}
