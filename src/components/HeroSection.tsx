"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Play,
  Heart,
  ExternalLink,
  Moon,
  Flame,
  Zap,
  Activity,
} from "lucide-react";

interface HeroSectionProps {
  onOpenAuth: (mode: "login" | "signup") => void;
}

const ATHLETE_SLIDES = [
  {
    id: 1,
    bpm: "112",
    label: "BPM",
    // Replace with transparent PNG cutouts in /public/athletes/ for true border-pop effect
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=85",
    nextImage:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80",
    pulseCardVal: "112",
    pillText: "HRV 54 | Protein 148g",
    orangeCardMain: "7:32",
    orangeCardSub: "Avg",
    whiteCardVal: "2,233",
  },
  {
    id: 2,
    bpm: "128",
    label: "BPM",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=85",
    nextImage:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
    pulseCardVal: "128",
    pillText: "HRV 61 | Protein 165g",
    orangeCardMain: "8:10",
    orangeCardSub: "Avg",
    whiteCardVal: "2,480",
  },
  {
    id: 3,
    bpm: "104",
    label: "BPM",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=85",
    nextImage:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80",
    pulseCardVal: "104",
    pillText: "HRV 58 | Protein 152g",
    orangeCardMain: "7:45",
    orangeCardSub: "Avg",
    whiteCardVal: "2,110",
  },
];

export default function HeroSection({ onOpenAuth }: HeroSectionProps) {
  const [activeNav, setActiveNav] = useState("Home");
  const [slideIdx, setSlideIdx] = useState(0);

  // Auto-advance the athlete slider smoothly
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % ATHLETE_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = ATHLETE_SLIDES[slideIdx];

  return (
    <section id="home" className="relative min-h-screen -top-18 w-full bg-[#110D0B] text-white overflow-hidden select-none flex flex-col justify-between pt-20 lg:pt-6 pb-0 px-6 md:px-14 lg:px-20">
      {/* SUBTLE ORGANIC BACKGROUND CONTOUR LINES & MAP GRID */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.06]"
        viewBox="0 0 1440 900"
        fill="none"
      >
        <path
          d="M-120 540 C 180 420, 320 620, 620 460 C 900 310, 1080 550, 1520 380"
          stroke="#FF6B2B"
          strokeWidth="46"
          strokeLinecap="round"
        />
        <path
          d="M-80 680 C 260 540, 460 760, 780 580 C 1060 420, 1220 640, 1560 510"
          stroke="#FFFFFF"
          strokeWidth="28"
          strokeLinecap="round"
        />
        {/* Subtle bottom-left street map lines */}
        <g stroke="#FFFFFF" strokeWidth="1.5" opacity="0.5">
          <line x1="40" y1="680" x2="460" y2="890" />
          <line x1="120" y1="640" x2="540" y2="860" />
          <line x1="60" y1="840" x2="390" y2="670" />
          <line x1="190" y1="890" x2="490" y2="730" />
        </g>
      </svg>

      {/* Ambient warm radial glow behind right athlete card */}
      <div className="absolute right-[10%] top-[22%] w-[520px] h-[520px] rounded-full bg-[#FF5500]/15 blur-[140px] pointer-events-none" />

      {/* =========================================================
          2. MAIN HERO CONTENT GRID
         ========================================================= */}
      <div className="relative z-20 max-w-[1320px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 sm:gap-8 items-center my-auto pt-8 lg:pt-4">
        {/* LEFT COLUMN (Typography, Social Proof, CTA & Floating Pill) */}
        <div className="lg:col-span-6 relative z-20 sm:pb-16 lg:pb-24">
          {/* Overlapping Avatars + "+18" + "21 people were here" */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3.5 mb-7"
          >
            <div className="flex items-center -space-x-2.5">
              {[
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
                "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&q=80",
                "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=80&q=80",
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Member"
                  className="w-9 h-9 rounded-full object-cover grayscale border-2 border-[#110D0B]"
                />
              ))}
              <div className="w-9 h-9 rounded-full bg-[#FF5719] border-2 border-[#110D0B] flex items-center justify-center text-[11px] font-bold text-white">
                +18
              </div>
            </div>
            <span className="text-sm text-zinc-300 font-medium">
              21 people were here
            </span>
          </motion.div>

          {/* Main Display Title: "Discipline is Power" */}
          <h1 className="text-6xl sm:text-7xl xl:text-[84px] font-semibold tracking-[] leading-[1.02] text-[#F2F2F2]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Discipline
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                is Power
              </motion.span>
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-6 text-lg sm:text-xl text-zinc-400 font-normal leading-snug max-w-[270px]"
          >
            Monitor Your Fuel &amp; Macros through Our App
          </motion.p>

          {/* CTA Row + Floating Tilted White ECG Pill ("119") */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex items-center gap-8 sm:gap-12 relative"
          >
            <button
              onClick={() => onOpenAuth("signup")}
              className="group flex items-center gap-4 focus:outline-none"
            >
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-zinc-200 group-hover:text-white transition">
                GET STARTED
              </span>
              {/* Gradient Orange Ring Play Button */}
              <span className="relative w-16 h-16 rounded-full p-[3px] bg-gradient-to-tr from-[#FF5719] via-[#FF8A5B] to-zinc-800 shadow-[0_0_30px_rgba(255,87,25,0.3)] group-hover:scale-105 transition-transform">
                <span className="w-full h-full rounded-full bg-[#15110F] flex items-center justify-center">
                  <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                </span>
              </span>
            </button>

            {/* Floating Tilted White Pulse Pill ("119") */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ rotate: -14 }}
              className="hidden sm:flex items-center gap-3 bg-[#F5F5F7] text-zinc-900 pl-4 pr-2.5 py-2 rounded-full shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
            >
              <div className="flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-zinc-800 stroke-[2.2]" />
                <span className="font-bold text-base tracking-tight">119</span>
              </div>
              {/* Concentric Orange Target Circle */}
              <div className="w-8 h-8 rounded-full bg-[#FF5719]/25 flex items-center justify-center">
                <div className="w-5 h-5 rounded-full bg-[#FF5719] shadow-[0_0_10px_#FF5719]" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* =========================================================
            3. RIGHT COLUMN: ANIMATED SLIDING ATHLETE CARDS + PEEKING CARD
           ========================================================= */}
        <div className="lg:col-span-6 relative h-[480px] sm:h-[540px] flex items-center">
          <div className="relative w-full h-full flex items-center gap-6">
            {/* PRIMARY ANIMATED ATHLETE CARD */}
            <div
              onClick={() => setSlideIdx((prev) => (prev + 1) % ATHLETE_SLIDES.length)}
              title="Click to cycle athlete card"
              className="relative w-[100%] sm:w-[410px] h-[430px] sm:h-[465px] shrink-0 rounded-[36px] bg-gradient-to-b from-[#2A1D17] to-[#1A1310] border border-white/[0.07] shadow-[0_30px_70px_rgba(0,0,0,0.75)] cursor-pointer overflow-visible"
            >
              {/* Top Bar inside Card: Red Heart + BPM & External Link Icon */}
              <div className="absolute top-6 inset-x-7 z-30 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Heart className="w-7 h-7 text-[#E53935] fill-[#E53935] drop-shadow-[0_0_12px_rgba(229,57,53,0.5)]" />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentSlide.bpm}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="text-3xl font-medium tracking-tight text-white"
                    >
                      {currentSlide.bpm}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>

              {/* Sliding Athlete Visual */}
              <div className="absolute inset-0 rounded-[36px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, x: 75, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -75, scale: 0.96 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full relative"
                  >
                    <img
                      src={currentSlide.image}
                      alt="Athlete"
                      className="w-full h-full object-cover object-top mix-blend-lighten opacity-95 contrast-110"
                    />
                    {/* Subtle bottom vignette so floating cards pop */}
                    <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#120D0B] via-[#120D0B]/60 to-transparent" />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slide Progress Dots */}
              <div className="absolute left-6 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2">
                {ATHLETE_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSlideIdx(idx);
                    }}
                    className={`w-1.5 rounded-full transition-all duration-300 ${
                      idx === slideIdx ? "h-6 bg-[#FF5719]" : "h-1.5 bg-white/25"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* PEEKING SECONDARY CARD ON THE RIGHT EDGE (Just like the cropped card in screenshot) */}
            <div
              onClick={() => setSlideIdx((prev) => (prev + 1) % ATHLETE_SLIDES.length)}
              className="hidden sm:block w-[220px] h-[450px] shrink-0 rounded-[36px] bg-[#2D2724]/80 border border-white/[0.06] overflow-hidden cursor-pointer relative opacity-85 hover:opacity-100 transition"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide.nextImage}
                  src={currentSlide.nextImage}
                  alt="Next Athlete"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 0.75, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full object-cover object-left"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* =========================================================
              4. THREE OVERLAPPING TILTED BOTTOM METRIC CARDS
             ========================================================= */}
          <div className="absolute -bottom-6 left-[-10%] sm:left-[-18%] right-0 z-30 flex items-end justify-center sm:justify-start gap-3 sm:gap-4 pointer-events-none">
            {/* CARD A: Dark Brown Tilted Left ("Pulse Rate 112" + White HRV Pill) */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -11 }}
              animate={{ opacity: 1, y: 0, rotate: -11 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="pointer-events-auto relative w-[210px] sm:w-[235px] rounded-[26px] bg-[#2B1F1B]/95 backdrop-blur-md border border-white/10 p-4 sm:p-5 shadow-[0_25px_50px_rgba(0,0,0,0.8)]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[11px] text-zinc-300 font-medium">Pulse Rate</div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-5 h-5 rounded-full bg-[#FF5719]/20 flex items-center justify-center">
                      <Heart className="w-3 h-3 text-[#FF5719] fill-[#FF5719]" />
                    </span>
                    <span className="text-2xl font-bold text-white">{currentSlide.pulseCardVal}</span>
                  </div>
                </div>

                {/* Top right mini dark circular icons */}
                <div className="flex items-center gap-1.5">
                  <span className="w-7 h-7 rounded-full bg-black/35 flex items-center justify-center">
                    <Flame className="w-3.5 h-3.5 text-zinc-300" />
                  </span>
                  <span className="w-7 h-7 rounded-full bg-black/35 flex items-center justify-center">
                    <Activity className="w-3.5 h-3.5 text-zinc-300" />
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 text-[10px] text-zinc-400">
                <span className="w-2 h-2 rounded-full bg-[#FF5719]" />
                <span>Need to keep</span>
                <div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
                  <div className="w-2/3 h-full bg-[#FF5719]" />
                </div>
              </div>

              {/* Overlapping White Bottom Pill ("HRV 54 | Protein 148g") */}
              <div className="mt-3 bg-[#F5F5F7] text-zinc-900 text-[10px] font-bold px-3 py-1.5 rounded-full shadow-md inline-block">
                {currentSlide.pillText}
              </div>
            </motion.div>

            {/* CARD B: Vibrant Orange Center Card ("Sleep / Recovery 7:32 Avg" + 2x7 Dot Matrix) */}
            <motion.div
              initial={{ opacity: 0, y: 45, rotate: 7 }}
              animate={{ opacity: 1, y: 0, rotate: 7 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="pointer-events-auto w-[150px] sm:w-[165px] rounded-[26px] bg-gradient-to-b from-[#FF6124] to-[#E8480C] p-4 sm:p-5 text-white shadow-[0_25px_50px_rgba(255,87,25,0.35)]"
            >
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-full bg-[#181210] flex items-center justify-center">
                  <Moon className="w-3.5 h-3.5 text-white fill-white" />
                </span>
                <span className="text-xs font-semibold text-white/90">4/7</span>
              </div>

              <div className="mt-4">
                <div className="text-[11px] text-white/85 font-medium">Sleep</div>
                <div className="text-2xl font-bold tracking-tight mt-0.5">
                  {currentSlide.orangeCardMain}{" "}
                  <span className="text-[10px] font-normal text-white/80">
                    {currentSlide.orangeCardSub}
                  </span>
                </div>
              </div>

              {/* 2x7 Dot Progress Matrix */}
              <div className="grid grid-cols-7 gap-1.5 mt-3">
                {[...Array(14)].map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-1.5 h-1.5 rounded-full ${
                      idx < 11 ? "bg-white" : "bg-white/35"
                    }`}
                  />
                ))}
              </div>
            </motion.div>

            {/* CARD C: Crisp White Right Card ("Today's activity / kcal 2,233") */}
            <motion.div
              initial={{ opacity: 0, y: 50, rotate: 13 }}
              animate={{ opacity: 1, y: 0, rotate: 13 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="pointer-events-auto hidden sm:block w-[165px] rounded-[26px] bg-[#F5F5F7] text-zinc-900 p-5 shadow-[0_25px_50px_rgba(0,0,0,0.75)]"
            >
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-full bg-[#181210] text-white flex items-center justify-center font-black text-xs">
                  !!
                </span>
                <span className="text-[11px] font-semibold text-zinc-500">Avg 43%</span>
              </div>

              <div className="mt-5">
                <div className="text-[11px] text-zinc-500 font-medium">
                  Today&apos;s activity
                </div>
                <div className="text-2xl font-extrabold tracking-tight text-zinc-950 mt-0.5">
                  {currentSlide.whiteCardVal}{" "}
                  <span className="text-[10px] font-semibold text-zinc-500">kcal</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}