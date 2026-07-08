import BlockFrame from "./BlockFrame";

export default function QuizBlock({ block }) {
  return (
    <BlockFrame>
      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4FF00]">{block.title || "Quiz"}</p>
      <div className="space-y-3">
        {(block.questions || []).map((item, index) => (
          <details key={index} className="border border-white/10 bg-black/35 p-3">
            <summary className="cursor-pointer text-zinc-100">{item.question}</summary>
            <p className="mt-3 text-sm text-zinc-300">{item.answer}</p>
          </details>
        ))}
      </div>
    </BlockFrame>
  );
}
