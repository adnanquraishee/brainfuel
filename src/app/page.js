"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Cpu, FileDown, ScanText, Sparkles } from "lucide-react";
import { BrainFuelHeader, Panel } from "@/components/layouts/BrainFuelShell";
import { KineticText, Magnetic, Marquee, Parallax, Reveal } from "@/components/ux/Motion";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0" />,
});

const PIPELINE = [
  ["01", "Ingest", "PDF, image, or raw text. Client-side PDF parsing with Gemini Vision OCR fallback for scans."],
  ["02", "Extract", "Question boundaries, subparts, shared context, and tables detected — original numbering preserved."],
  ["03", "Solve", "Gemini reasons through every question, constrained to typed educational blocks. Subject engines stand by offline."],
  ["04", "Render", "React owns every pixel: formulas in KaTeX, calculations step-by-step, verdicts in final-answer blocks."],
];

const FEATURES = [
  [Sparkles, "AI-Solved, Schema-Locked", "Answers come from Gemini 2.5 Pro but never as free-form markdown — only validated block JSON your renderer controls."],
  [ScanText, "OCR That Fights Back", "Weak selectable text triggers an automatic vision-model OCR pass. Scanned assignments still get solved."],
  [Cpu, "Offline Fallback Engines", "No API key or a failed call? Deterministic subject engines still produce structured exam-format scaffolds."],
  [FileDown, "Real Exports", "One click to Word (.docx), print-ready PDF, or raw JSON of the full solved document."],
];

function HeroSection() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.16], [1, 0.96]);

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      <HeroScene className="absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,transparent_30%,#050505_92%)]" />

      <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-6 font-mono text-[11px] uppercase tracking-[0.4em] text-[#D4FF00]"
        >
          BrainFuel // Assignment OS
        </motion.p>

        <h1 className="bf-display text-[clamp(3.4rem,11vw,11rem)] font-black leading-[0.82] text-white">
          <KineticText text="SOLVE THE" delay={0.25} as="span" />
          <br />
          <KineticText text="SHEET." delay={0.5} as="span" className="bf-outline-text" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-7 max-w-xl text-base leading-7 text-zinc-400 md:text-lg"
        >
          Upload an assignment. BrainFuel extracts every question, solves it with AI reasoning
          locked to typed educational blocks, and hands you an exam-ready document.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <Magnetic>
            <Link
              href="/assignment-solver"
              className="group inline-flex items-center gap-2 border border-[#D4FF00]/35 bg-[#D4FF00] px-7 py-4 text-sm font-black uppercase italic tracking-[0.18em] text-black transition hover:shadow-[0_0_44px_rgba(212,255,0,.35)]"
            >
              Launch Solver <ArrowUpRight size={18} className="transition group-hover:rotate-45" />
            </Link>
          </Magnetic>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
            PDF / Image / Text → Solved .docx
          </span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <ArrowDown size={18} className="bf-pulse-line text-[#D4FF00]" />
      </motion.div>
    </section>
  );
}

function PipelineSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-28 md:px-8">
      <Reveal>
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.35em] text-[#D4FF00]">The Pipeline</p>
        <h2 className="bf-display max-w-3xl text-[clamp(2.4rem,6vw,5rem)] font-black leading-[0.9] text-white">
          Four stages. <span className="bf-outline-text">Zero markdown.</span>
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
        {PIPELINE.map(([number, title, body], index) => (
          <Reveal key={number} delay={index * 0.12} className="bg-[#070707]">
            <div className="group relative h-full overflow-hidden p-7 transition-colors duration-500 hover:bg-[#0c0d05]">
              <span className="bf-display bf-outline-text block text-7xl font-black transition-transform duration-500 group-hover:-translate-y-1">{number}</span>
              <h3 className="mt-6 text-xl font-black uppercase italic text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{body}</p>
              <div className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#D4FF00] transition-transform duration-500 group-hover:scale-x-100" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FeatureSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <div className="lg:sticky lg:top-32">
          <Reveal>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.35em] text-[#D4FF00]">Built Different</p>
            <h2 className="bf-display text-[clamp(2.4rem,6vw,5rem)] font-black leading-[0.9] text-white">
              Answers with <span className="text-[#D4FF00]">structure.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-zinc-400">
              Most AI tools dump markdown at you. BrainFuel constrains reasoning to a typed block schema —
              formulas, working, tables, warnings, final answers — so every solution renders like a model answer sheet.
            </p>
          </Reveal>
        </div>

        <div className="space-y-5">
          {FEATURES.map(([Icon, title, body], index) => (
            <Reveal key={title} delay={index * 0.08}>
              <Panel className="transition-colors duration-500 hover:border-[#D4FF00]/30">
                <div className="flex items-start gap-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center border border-[#D4FF00]/30 bg-[#D4FF00]/10 text-[#D4FF00]">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="text-lg font-black uppercase italic text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{body}</p>
                  </div>
                </div>
              </Panel>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 py-32">
      <Parallax speed={0.12} className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="bf-display bf-outline-text whitespace-nowrap text-[clamp(6rem,22vw,22rem)] font-black opacity-40">
          BRAINFUEL
        </span>
      </Parallax>
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-5 text-center md:px-8">
        <Reveal>
          <h2 className="bf-display text-[clamp(2.6rem,7vw,6rem)] font-black leading-[0.9] text-white">
            Your sheet. <span className="text-[#D4FF00]">Solved.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <Magnetic strength={26}>
            <Link
              href="/assignment-solver"
              className="mt-10 inline-flex items-center gap-2 border border-[#D4FF00]/35 bg-[#D4FF00] px-9 py-5 text-sm font-black uppercase italic tracking-[0.18em] text-black transition hover:shadow-[0_0_60px_rgba(212,255,0,.4)]"
            >
              Start Solving <ArrowUpRight size={18} />
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="bf-noise min-h-screen bg-[#050505] text-white">
      <div className="pointer-events-none fixed inset-0 telemetry-grid opacity-40" />
      <BrainFuelHeader />

      <HeroSection />

      <Marquee items={["AI Reasoning", "Typed Blocks", "KaTeX Formulas", "OCR Fallback", "DOCX Export", "Question Segmentation", "Exam Format"]} />

      <PipelineSection />
      <FeatureSection />
      <CtaSection />

      <footer className="relative z-10 border-t border-white/10 px-5 py-8 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500">BrainFuel — Structured Educational Intelligence</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-600">Assignment Solver v2</span>
        </div>
      </footer>
    </main>
  );
}
