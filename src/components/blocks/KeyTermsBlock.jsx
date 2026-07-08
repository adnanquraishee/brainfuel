export default function KeyTermsBlock({ block }) {
  return (
    <div className="flex flex-wrap gap-2">
      {(block.items || []).map((item, index) => (
        <span key={`${item}-${index}`} className="border border-[#D4FF00]/25 bg-[#D4FF00]/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4FF00]">
          {item}
        </span>
      ))}
    </div>
  );
}
