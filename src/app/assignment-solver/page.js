"use client";

import { useMemo, useState } from "react";
import { Download, FileText, FileType2, Image as ImageIcon, Sparkles, Upload } from "lucide-react";
import AssignmentDocumentRenderer from "@/components/blocks/AssignmentDocumentRenderer";
import BrainFuelShell, { MetaPill, Panel } from "@/components/layouts/BrainFuelShell";
import PrimaryButton from "@/components/ui/PrimaryButton";
import RacingLoader from "@/components/ui/RacingLoader";
import { ACCEPTED_ASSIGNMENT_TYPES, detectInputKind, getInputLabel } from "@/modules/input";
import { useAssignmentStore } from "@/modules/input/assignmentStore";
import { solveAssignmentSmart } from "@/modules/reasoning";
import { downloadTextFile } from "@/modules/formatting";
import { exportDocumentToDocx } from "@/modules/formatting/docxExport";

const SAMPLE = `Q1 Calculate depreciation on an asset costing $60,000 with depreciation rate 33.33% and tax rate 40%.

Q2 Explain Net Present Value.

Q3 Define cash management.`;

async function extractUploadedFile(file) {
  const formData = new FormData();
  formData.append("file", file);
  const response = await fetch("/api/extract-file", {
    method: "POST",
    body: formData,
  });
  const payload = await response.json();
  if (!response.ok || !payload.ok) throw new Error(payload.error || "Extraction failed.");
  return payload;
}

async function extractPdfClientSide(file) {
  const { extractPdfPages, isWeakPdfText } = await import("@/modules/input/pdfParser");
  const pages = await extractPdfPages(file);
  return {
    kind: "pdf",
    pages,
    weak: isWeakPdfText(pages),
  };
}

export default function AssignmentSolverPage() {
  const {
    input,
    file,
    status,
    warning,
    document,
    loading,
    setInput,
    setFile,
    setStatus,
    setWarning,
    setDocument,
    setLoading,
    resetOutput,
  } = useAssignmentStore();

  const [progress, setProgress] = useState(null);
  const [exporting, setExporting] = useState(false);

  const inputKind = useMemo(() => detectInputKind(file), [file]);
  const canSolve = input.trim().length > 0 || Boolean(file);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canSolve) return;

    setLoading(true);
    setStatus("EXTRACTING");
    setProgress(null);
    resetOutput();

    try {
      let sourceInput = input;
      let source = "text";

      if (file) {
        if (inputKind === "pdf") {
          try {
            const pdfExtraction = await extractPdfClientSide(file);
            source = "pdf";
            sourceInput = input.trim()
              ? { pages: [...pdfExtraction.pages, { page: pdfExtraction.pages.length + 1, text: input }] }
              : { pages: pdfExtraction.pages };

            if (pdfExtraction.weak) {
              const ocrExtraction = await extractUploadedFile(file);
              if (ocrExtraction.text) {
                source = ocrExtraction.kind || "pdf-ocr";
                sourceInput = [ocrExtraction.text, input].filter(Boolean).join("\n\n");
                setWarning("Selectable PDF text was weak, so BrainFuel used OCR fallback.");
              } else {
                setWarning(ocrExtraction.warning || "Selectable PDF text was weak. Add visible question text if any item is missing.");
              }
            }
          } catch (pdfError) {
            const ocrExtraction = await extractUploadedFile(file);
            source = ocrExtraction.kind || "pdf-ocr";
            sourceInput = [ocrExtraction.text, input].filter(Boolean).join("\n\n");
            setWarning(ocrExtraction.warning || `PDF.js extraction failed, so BrainFuel used OCR fallback. ${pdfError?.message || ""}`.trim());
          }
        } else if (inputKind === "text-file") {
          const fileText = await file.text();
          source = "text-file";
          sourceInput = [fileText, input].filter(Boolean).join("\n\n");
        } else {
          const extraction = await extractUploadedFile(file);
          source = extraction.kind || inputKind;
          sourceInput = [extraction.text, input].filter(Boolean).join("\n\n");
          setWarning(extraction.warning || "");
        }
      }

      setStatus("SOLVING");
      const result = await solveAssignmentSmart(sourceInput, source, {
        onProgress: (update) => setProgress(update),
      });
      setDocument(result.document);
      setStatus("ANSWER_READY");
      if (result.aiUnavailable) {
        setWarning("AI solving is unavailable (missing or invalid AI_API_KEY), so answers use offline template engines. Add a valid Gemini key to .env.local for full AI answers.");
      } else if (!result.usedAi && result.aiError) {
        setWarning(`AI solving failed (${result.aiError}), so answers use offline template engines.`);
      }
    } catch (error) {
      setStatus("FAILED");
      setWarning(error?.message || "The structured solver was interrupted.");
    } finally {
      setLoading(false);
      setProgress(null);
    }
  }

  function exportJson() {
    if (!document) return;
    downloadTextFile("brainfuel-solved-assignment.json", JSON.stringify(document, null, 2));
  }

  async function exportDocx() {
    if (!document || exporting) return;
    setExporting(true);
    try {
      await exportDocumentToDocx(document);
    } catch (error) {
      setWarning(`DOCX export failed: ${error?.message || "unknown error"}`);
    } finally {
      setExporting(false);
    }
  }

  function exportPdf() {
    window.print();
  }

  const aiCount = document?.questions?.filter((question) => question.answerEngine === "ai").length || 0;
  const totalCount = document?.questions?.length || 0;

  const loaderLabel = progress
    ? `AI solving question ${Math.min(progress.solved + 1, progress.total)} of ${progress.total}`
    : status === "EXTRACTING"
      ? "Extracting questions"
      : "Building educational blocks";

  return (
    <BrainFuelShell
      eyebrow="PRODUCT A // ASSIGNMENT SOLVER"
      title="Solve The Sheet"
      subtitle="Upload a PDF, image, or assignment text. BrainFuel extracts questions, preserves numbering, solves each one with AI reasoning constrained to typed educational blocks, and falls back to offline subject engines."
      action={<MetaPill tone="hot">{progress ? `SOLVING ${progress.solved}/${progress.total}` : status}</MetaPill>}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Panel className="lg:col-span-5">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <MetaPill>{getInputLabel(inputKind)}</MetaPill>
              <button type="button" onClick={() => setInput(SAMPLE)} className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4FF00] hover:text-white">
                Load Sample
              </button>
            </div>

            <label className="block">
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-400">Assignment Text</span>
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Paste the full assignment or add instructions for the uploaded file..."
                className="min-h-[280px] w-full resize-y border border-white/10 bg-black/50 p-4 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#D4FF00]/40"
              />
            </label>

            <label className="block border border-dashed border-white/15 bg-white/[0.03] p-5 transition hover:border-[#D4FF00]/35">
              <span className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-400">
                {inputKind === "image" ? <ImageIcon size={16} /> : <FileText size={16} />} Upload PDF / Image / Text (max 15 MB)
              </span>
              <input
                type="file"
                accept={ACCEPTED_ASSIGNMENT_TYPES.join(",")}
                onChange={(event) => setFile(event.target.files?.[0] || null)}
                className="block w-full text-xs text-zinc-400 file:mr-4 file:border-0 file:bg-[#D4FF00] file:px-4 file:py-2 file:text-xs file:font-black file:uppercase file:text-black"
              />
              {file ? <p className="mt-3 text-xs text-[#D4FF00]">{file.name}</p> : null}
            </label>

            {warning ? (
              <div className="border border-yellow-300/30 bg-yellow-300/[0.04] p-4 text-sm leading-6 text-yellow-100">
                {warning}
              </div>
            ) : null}

            <div className="grid gap-3 sm:grid-cols-2">
              <PrimaryButton disabled={loading || !canSolve} className="w-full">
                <span className="inline-flex items-center justify-center gap-2"><Upload size={17} /> {loading ? "Solving" : "Solve"}</span>
              </PrimaryButton>
              <button
                type="button"
                disabled={!document || exporting}
                onClick={exportDocx}
                className="border border-white/10 px-5 py-4 text-sm font-black uppercase italic tracking-[0.18em] text-white transition hover:border-[#D4FF00]/40 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <span className="inline-flex items-center justify-center gap-2"><FileType2 size={17} /> {exporting ? "Exporting" : "Export DOCX"}</span>
              </button>
            </div>
          </form>
        </Panel>

        <div className="lg:col-span-7">
          <Panel className="min-h-[660px]">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <MetaPill>OUTPUT // NOTEBOOK</MetaPill>
                <h2 className="mt-3 text-2xl font-black uppercase italic">Solved Answer Sheet</h2>
                {document ? (
                  <p className="mt-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    <Sparkles size={12} className="text-[#D4FF00]" />
                    {aiCount === totalCount
                      ? `All ${totalCount} answers AI-solved`
                      : `${aiCount}/${totalCount} AI-solved, ${totalCount - aiCount} via offline engines`}
                  </p>
                ) : null}
              </div>
              <div className="no-print flex items-center gap-2">
                <button
                  type="button"
                  disabled={!document}
                  onClick={exportPdf}
                  className="border border-white/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300 hover:border-[#D4FF00]/30 hover:text-[#D4FF00] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="inline-flex items-center gap-1.5"><Download size={12} /> PDF</span>
                </button>
                <button
                  type="button"
                  disabled={!document}
                  onClick={exportJson}
                  className="border border-white/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300 hover:border-[#D4FF00]/30 hover:text-[#D4FF00] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  JSON
                </button>
              </div>
            </div>

            {loading ? (
              <div className="space-y-6">
                <RacingLoader label={loaderLabel} />
                {progress ? (
                  <div className="mx-auto max-w-md">
                    <div className="h-1 w-full overflow-hidden bg-white/10">
                      <div
                        className="h-full bg-[#D4FF00] transition-all duration-500"
                        style={{ width: `${Math.round((progress.solved / progress.total) * 100)}%` }}
                      />
                    </div>
                    <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      {progress.solved} of {progress.total} questions solved
                    </p>
                  </div>
                ) : null}
              </div>
            ) : document ? (
              <AssignmentDocumentRenderer document={document} />
            ) : (
              <div className="flex min-h-[430px] items-center justify-center text-center text-zinc-500">
                Paste questions or upload a file, then run the Assignment Solver.
              </div>
            )}
          </Panel>
        </div>
      </div>
    </BrainFuelShell>
  );
}
