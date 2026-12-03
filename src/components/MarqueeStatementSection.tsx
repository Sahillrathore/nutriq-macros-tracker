"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Zap } from "lucide-react";

const MARQUEE_ITEMS = [
  { name: "PANEER", badge: "18.3G PROTEIN" },
  { name: "WHOLE WHEAT ROTI", badge: "120 KCAL" },
  { name: "DAL TADKA", badge: "9.2G PROTEIN" },
  { name: "GREEK YOGURT", badge: "15G PROTEIN" },
  { name: "CHICKEN BREAST", badge: "31G PROTEIN" },
  { name: "STEAMED RICE", badge: "42G CARBS" },
  { name: "SOYA CHUNKS", badge: "26G PROTEIN" },
];

const STATEMENT_WORDS =
  "Stop typing the same meals every day. Select from verified staples, or save your homemade recipes once and reuse them forever.".split(
    " "
  );

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.24, 1]);

  return (
    <span className="relative inline-block mr-[0.26em]">
      <motion.span style={{ opacity }} className="text-[#F5F5F7]">
        {word}
      </motion.span>
    </span>
  );
}

export default function MarqueeStatementSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Tracks scroll progress across this section to illuminate words one by one
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.78", "end 0.42"],
  });

  return (
    <section
      ref={containerRef}
      id="activity"
      className="relative w-full bg-[#090706] text-white overflow-hidden select-none border-y border-white/[0.06]"
    >
      {/* Subtle Vertical Grid Lines (Matching reference texture) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px)",
          backgroundSize: "180px 100%",
        }}
      />

      {/* Rich Ember Ambient Radial Glow (Replaces Green Gradient) */}
      <div className="absolute top-[52%] left-[56%] -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[#FF5A1F]/16 blur-[145px] pointer-events-none" />

      {/* =========================================================
          1. INFINITE FOOD & MACRO MARQUEE STRIP
         ========================================================= */}
      <div
        className="relative z-10 py-5 border-b border-white/[0.06] bg-[#0D0A09]/90 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...Array(2)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-7 pr-7">
              {MARQUEE_ITEMS.map((item, idx) => (
                <div key={`${loopIdx}-${idx}`} className="flex items-center gap-7">
                  <div className="flex items-center gap-3">
                    <span className="text-sm sm:text-base font-bold tracking-wider uppercase text-zinc-200">
                      {item.name}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#FF5A1F]/15 border border-[#FF5A1F]/40 text-[#FF8552] shadow-[0_0_15px_rgba(255,90,31,0.18)]">
                      {item.badge}
                    </span>
                  </div>
                  <span className="text-zinc-500 text-xs">✦</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================
          2. WORD-BY-WORD SCROLL REVEAL STATEMENT
         ========================================================= */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-12 py-28 sm:py-36">
        {/* Centered Pill Badge ("• ⚡ EFFORTLESS TRACKING") */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#171210]/90 border border-white/10 shadow-[0_8px_25px_rgba(0,0,0,0.6)]">
            <span className="w-2 h-2 rounded-full bg-[#FF5A1F] shadow-[0_0_8px_#FF5A1F]" />
            <Zap className="w-3.5 h-3.5 text-[#FF8552] fill-[#FF8552]" />
            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-zinc-300">
              EFFORTLESS TRACKING
            </span>
          </div>
        </div>

        {/* Word-by-Word Scroll-Highlighted Paragraph */}
        <div className="relative">
          <h2 className="text-3xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.025em] leading-[1.16] text-left">
            {STATEMENT_WORDS.map((word, idx) => {
              const start = idx / STATEMENT_WORDS.length;
              const end = start + 1 / STATEMENT_WORDS.length;
              return (
                <ScrollWord
                  key={idx}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </h2>

          {/* Bottom-Right Decorative 4-Point Diamond Sparkle */}
          <motion.span
            style={{
              opacity: useTransform(scrollYProgress, [0.85, 1], [0.25, 0.85]),
            }}
            className="hidden sm:inline-block absolute right-2 bottom-2 text-2xl text-[#FF7A45] pointer-events-none"
          >
            ✦
          </motion.span>
        </div>
      </div>
    </section>
  );
}