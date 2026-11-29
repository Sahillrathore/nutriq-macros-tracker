"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flame, Dumbbell, Wheat, Droplet, ArrowRight, Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface BowlAssemblySectionProps {
  onOpenAuth: (mode: "login" | "signup") => void;
}

const MACRO_CARDS = [
  {
    id: "calories",
    value: "2,184",
    label: "Calories",
    trend: "+12%",
    subTrend: "-12%",
    icon: Flame,
    iconColor: "#FF5A1F",
    strokeColor: "#4ADE80",
    fillId: "grad-cal",
    path: "M0 24 Q 18 22, 32 16 T 64 18 T 96 6",
  },
  {
    id: "protein",
    value: "142g",
    label: "Protein",
    trend: "+8%",
    icon: Dumbbell,
    iconColor: "#A855F7",
    strokeColor: "#A855F7",
    fillId: "grad-pro",
    path: "M0 22 Q 20 12, 38 19 T 70 11 T 96 8",
  },
  {
    id: "carbs",
    value: "236g",
    label: "Carbs",
    trend: "+5%",
    icon: Wheat,
    iconColor: "#EAB308",
    strokeColor: "#EAB308",
    fillId: "grad-carb",
    path: "M0 20 Q 16 24, 34 15 T 68 17 T 96 7",
  },
  {
    id: "fats",
    value: "71g",
    label: "Fats",
    trend: "+3%",
    icon: Droplet,
    iconColor: "#38BDF8",
    strokeColor: "#F97316",
    fillId: "grad-fat",
    path: "M0 23 Q 22 20, 40 12 T 72 15 T 96 9",
  },
];

export default function BowlAssemblySection({ onOpenAuth }: BowlAssemblySectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const arrowPathRef = useRef<SVGPathElement>(null);
  const arrowHeadRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure browser loads video frames into memory for instant seeking
    video.pause();
    video.currentTime = 0;

    const ctx = gsap.context(() => {
      // Prepare SVG arrow stroke dash for self-drawing animation
      if (arrowPathRef.current && arrowHeadRef.current) {
        const len = arrowPathRef.current.getTotalLength();
        const headLen = arrowHeadRef.current.getTotalLength();
        gsap.set(arrowPathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.set(arrowHeadRef.current, { strokeDasharray: headLen, strokeDashoffset: headLen });
      }

      // Proxy object to smoothly scrub video.currentTime
      const playhead = { time: 0 };

      const setupTimeline = () => {
        // In your video, full assembly finishes around 8.2s (out of ~10s)
        const assemblyEndTime = video.duration ? Math.min(video.duration, 8.4) : 8.4;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=260%", // Controls total scroll length for video + reveal
            pin: true,
            scrub: 0.8, // Tight, responsive frame-by-frame feel
          },
        });

        // -------------------------------------------------------
        // PHASE 1: SCRUB VIDEO FRAME-BY-FRAME (0 -> 3.2 units)
        // -------------------------------------------------------
        tl.to(playhead, {
          time: assemblyEndTime,
          duration: 3.2,
          ease: "none",
          onUpdate: () => {
            if (video.readyState >= 2) {
              video.currentTime = playhead.time;
            }
          },
        })
          // Fade in the glowing orange orbital swooshes as ingredients land
          .fromTo(
            ".orbital-ring",
            { scale: 0.85, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.2, ease: "power2.out" },
            1.8
          )
          // Subtle settle scale pulse once bowl is completely assembled
          .to(".bowl-wrapper", {
            scale: 1.03,
            duration: 0.25,
            yoyo: true,
            repeat: 1,
            ease: "power1.inOut",
          });

        // -------------------------------------------------------
        // PHASE 2: TEXT, ARROW & MACRO CARDS APPEAR (3.2 -> 5.0)
        // -------------------------------------------------------
        tl.fromTo(
          ".meal-text-reveal",
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.12, duration: 0.65, ease: "power3.out" },
          "-=0.1"
        );

        if (arrowPathRef.current && arrowHeadRef.current) {
          tl.to(
            arrowPathRef.current,
            { strokeDashoffset: 0, duration: 0.55, ease: "power2.inOut" },
            "-=0.35"
          ).to(
            arrowHeadRef.current,
            { strokeDashoffset: 0, duration: 0.25, ease: "power2.out" },
            "-=0.1"
          );
        }

        tl.fromTo(
          ".macro-stat-card",
          { x: 70, opacity: 0, scale: 0.94 },
          { x: 0, opacity: 1, scale: 1, stagger: 0.12, duration: 0.6, ease: "power3.out" },
          "-=0.45"
        );
      };

      // Wait for video metadata so video.duration is available
      if (video.readyState >= 1) {
        setupTimeline();
      } else {
        video.addEventListener("loadedmetadata", setupTimeline, { once: true });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full bg-[#090706] text-white overflow-hidden flex items-center py-16 px-6 md:px-14 lg:px-20 border-t border-white/[0.06]"
    >
      {/* Subtle Ambient Ember Light Streaks */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full bg-[#FF5500]/12 blur-[150px] pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-[450px] h-[350px] bg-gradient-to-tl from-[#FF5500]/15 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-[1340px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
        {/* =========================================================
            1. LEFT COLUMN: "Every Meal Counts." + Curved Arrow
           ========================================================= */}
        <div className="lg:col-span-4 relative z-20">
          <div className="meal-text-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1C130E] border border-[#FF5A1F]/30 text-[#FF7A45] text-xs font-medium mb-6 shadow-[0_0_20px_rgba(255,90,31,0.15)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
            Track Your Nutrition
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
          </div>

          <h2 className="meal-text-reveal text-5xl sm:text-6xl xl:text-[68px] font-bold tracking-tight leading-[1.03]">
            <span className="block text-[#F4F4F6]">Every Meal</span>
            <span className="block text-[#FF5A1F]">Counts.</span>
          </h2>

          <p className="meal-text-reveal mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-sm">
            Get accurate nutrition info and track your calories, protein, carbs and fats effortlessly.
          </p>

          <div className="meal-text-reveal mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => onOpenAuth("signup")}
              className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#FF6224] to-[#E6480C] hover:from-[#FF743D] hover:to-[#FF5514] text-white font-semibold text-sm shadow-[0_8px_30px_rgba(255,90,31,0.4)] flex items-center gap-2 transition transform hover:scale-[1.02]"
            >
              Start Tracking <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenAuth("login")}
              className="flex items-center gap-3 text-sm font-medium text-zinc-300 hover:text-white transition group"
            >
              <span className="w-11 h-11 rounded-full bg-[#161311] border border-white/15 group-hover:border-[#FF5A1F]/60 flex items-center justify-center transition">
                <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
              </span>
              Watch Demo
            </button>
          </div>

          {/* Curved Hand-Drawn Orange Arrow pointing to the bowl */}
          <svg
            className="hidden xl:block absolute -right-24 top-[48%] w-36 h-24 pointer-events-none"
            viewBox="0 0 150 90"
            fill="none"
          >
            <path
              ref={arrowPathRef}
              d="M 8 68 C 42 22, 95 16, 138 42"
              stroke="#FF5A1F"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              ref={arrowHeadRef}
              d="M 124 28 L 140 43 L 120 48"
              stroke="#FF5A1F"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* =========================================================
            2. CENTER COLUMN: SCROLL-SCRUBBED BOWL ASSEMBLY VIDEO
           ========================================================= */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          <div className="bowl-wrapper relative w-[360px] h-[360px] sm:w-[490px] sm:h-[490px] flex items-center justify-center">
            {/* Glowing Orange Orbital Swooshes */}
            <svg
              className="orbital-ring absolute -inset-6 w-[calc(100%+48px)] h-[calc(100%+48px)] pointer-events-none z-20"
              viewBox="0 0 500 500"
              fill="none"
            >
              <ellipse
                cx="250"
                cy="275"
                rx="225"
                ry="145"
                transform="rotate(-24 250 275)"
                stroke="url(#orbitGrad1)"
                strokeWidth="2.5"
              />
              <ellipse
                cx="250"
                cy="270"
                rx="210"
                ry="130"
                transform="rotate(18 250 270)"
                stroke="url(#orbitGrad2)"
                strokeWidth="1.5"
              />
              <defs>
                <linearGradient id="orbitGrad1" x1="20" y1="350" x2="480" y2="150" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#FF5A1F" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#FF8A5B" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="orbitGrad2" x1="450" y1="380" x2="50" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            {/* Scroll-Controlled Video (mix-blend-screen knocks out the pure black background) */}
            <video
              ref={videoRef}
              src="/bowl/bowl-assembly.webm"
              muted
              playsInline
              preload="auto"
              className="relative z-10 w-full h-full object-contain mix-blend-screen pointer-events-none select-none scale-110"
            />
          </div>
        </div>

        {/* =========================================================
            3. RIGHT COLUMN: 4 MACRO INFOGRAPHIC SPARKLINE CARDS
           ========================================================= */}
        <div className="lg:col-span-3 flex flex-col gap-3.5 relative z-20">
          {MACRO_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="macro-stat-card rounded-2xl bg-[#161210]/90 backdrop-blur-xl border border-white/[0.08] hover:border-[#FF5A1F]/40 px-5 py-4 flex items-center justify-between shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/[0.04]"
                    style={{ color: card.iconColor }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold tracking-tight text-white leading-none">
                      {card.value}
                    </div>
                    <div className="text-xs text-zinc-400 mt-1">{card.label}</div>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                    {card.subTrend && (
                      <span className="text-zinc-500">↑ {card.subTrend}</span>
                    )}
                    <span className="text-emerald-400">↑ {card.trend}</span>
                  </div>

                  <svg className="w-24 h-8 mt-1 overflow-visible" viewBox="0 0 96 30" fill="none">
                    <defs>
                      <linearGradient id={card.fillId} x1="0" y1="0" x2="0" y2="30" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor={card.strokeColor} stopOpacity="0.35" />
                        <stop offset="100%" stopColor={card.strokeColor} stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d={`${card.path} L 96 30 L 0 30 Z`}
                      fill={`url(#${card.fillId})`}
                    />
                    <path
                      d={card.path}
                      stroke={card.strokeColor}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}