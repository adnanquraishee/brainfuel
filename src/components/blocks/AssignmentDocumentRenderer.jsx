import { formatConfidenceLabel } from "@/modules/formatting";
import EducationBlockRenderer from "./EducationBlockRenderer";

export default function AssignmentDocumentRenderer({ document }) {
  if (!document) return null;

  return (
    <article className="space-y-6">
      <header className="border-b border-white/10 pb-5">
        <div className="mb-3 flex flex-wrap gap-2">
          <span className="border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300">
            Questions: {document.questions?.length || 0}
          </span>
          <span className="border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300">
            Renderer: Typed Blocks
          </span>
          <span className="border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300">
            Source: {document.source}
          </span>
        </div>
        <h2 className="bf-display text-4xl font-black leading-none text-white">{document.title}</h2>
      </header>

      {(document.questions || []).map((question) => (
        <section key={question.questionId} className="break-inside-avoid space-y-5 border border-white/10 bg-black/30 p-5 md:p-6">
          <div className="border-b border-white/10 pb-4">
            <div className="flex flex-wrap gap-2">
              <span className="border border-[#D4FF00]/25 bg-[#D4FF00]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4FF00]">{question.originalNumber}</span>
              {question.page ? <span className="border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">Page {question.page}</span> : null}
              <span className="border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">{question.subject}</span>
              {question.chapter ? <span className="border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">{question.chapter}</span> : null}
              <span className="border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">{question.questionType}</span>
              <span className="border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">{question.marks} marks</span>
              <span className="border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">{question.difficulty}</span>
              <span className="border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">Confidence {formatConfidenceLabel(question.confidence)}</span>
            </div>
            {question.answerDepth?.guidance ? (
              <p className="mt-3 border-l-2 border-[#D4FF00] pl-3 text-xs leading-5 text-zinc-400">
                {question.answerDepth.guidance}
              </p>
            ) : null}
            {question.sharedContext ? (
              <div className="mt-4 border border-white/10 bg-white/[0.03] p-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4FF00]">Shared Context</p>
                <p className="mt-2 whitespace-pre-wrap text-xs leading-5 text-zinc-400">{question.sharedContext}</p>
              </div>
            ) : null}
            <p className="mt-4 text-sm leading-6 text-zinc-300">{question.prompt}</p>
          </div>
          {(question.blocks || []).map((item, index) => <EducationBlockRenderer key={`${question.questionId}-${index}`} block={item} />)}
        </section>
      ))}
    </article>
  );
}
