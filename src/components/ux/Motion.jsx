"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export function Reveal({ children, delay = 0, y = 48, className = "", once = true }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Splits text into words that stagger upward, hero-title style. */
export function KineticText({ text, className = "", delay = 0, as: Tag = "span" }) {
  const reduced = useReducedMotion();
  const words = String(text).split(" ");
  return (
    <Tag className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={reduced ? { opacity: 0 } : { y: "110%" }}
            animate={reduced ? { opacity: 1 } : { y: "0%" }}
            transition={{ duration: 0.85, delay: delay + index * 0.07, ease: EASE }}
          >
            {word}
            {index < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Wraps children in a subtle scroll parallax. speed > 0 moves slower than scroll. */
export function Parallax({ children, speed = 0.18, className = "" }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}%`, `${-speed * 100}%`]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={reduced ? undefined : { y }}>{children}</motion.div>
    </div>
  );
}

/** Magnetic hover effect for buttons/links, Norris-site style. */
export function Magnetic({ children, strength = 18, className = "" }) {
  const ref = useRef(null);

  function handleMove(event) {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * strength;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * strength;
    element.style.transform = `translate(${x}px, ${y}px)`;
  }

  function handleLeave() {
    const element = ref.current;
    if (!element) return;
    element.style.transform = "translate(0px, 0px)";
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export function Marquee({ items = [], className = "" }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`relative flex overflow-hidden border-y border-white/10 bg-[#D4FF00] py-3 ${className}`}>
      <div className="bf-marquee flex shrink-0 items-center gap-8 pr-8">
        {row.map((item, index) => (
          <span key={index} className="flex items-center gap-8 whitespace-nowrap text-sm font-black uppercase italic tracking-[0.22em] text-black">
            {item}
            <span className="inline-block h-2 w-2 rotate-45 bg-black" />
          </span>
        ))}
      </div>
    </div>
  );
}
