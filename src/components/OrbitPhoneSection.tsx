"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Flame,
  Dumbbell,
  Wheat,
  Droplet,
  ChevronDown,
  ArrowRight,
  Smartphone,
  MoreVertical,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/context/AuthContext";

interface OrbitPhoneSectionProps {
  onOpenAuth: (mode: "login" | "signup") => void;
}

const ORBIT_CARDS = [
  {
    id: "calories",
    angleOffset: Math.PI * 0.84, // Top-left
    value: "2,184",
    label: "Calories",
    icon: Flame,
    iconColor: "#FF7A2F",
    strokeColor: "#FF8533",
    cardGradient:
      "linear-gradient(145deg, rgba(46, 25, 16, 0.94) 0%, rgba(20, 14, 12, 0.96) 55%, rgba(56, 26, 14, 0.92) 100%)",
    borderColor: "rgba(255, 115, 45, 0.35)",
    glowColor: "rgba(255, 102, 31, 0.32)",
    fillId: "orbit-grad-cal",
    path: "M 2 25 Q 20 18, 36 22 T 68 14 T 94 5",
  },
  {
    id: "protein",
    angleOffset: Math.PI * 0.16, // Top-right
    value: "142g",
    label: "Protein",
    icon: Dumbbell,
    iconColor: "#A855F7",
    strokeColor: "#A855F7",
    cardGradient:
      "linear-gradient(145deg, rgba(36, 22, 24, 0.94) 0%, rgba(19, 14, 13, 0.96) 55%, rgba(48, 23, 18, 0.92) 100%)",
    borderColor: "rgba(255, 105, 40, 0.28)",
    glowColor: "rgba(168, 85, 247, 0.28)",
    fillId: "orbit-grad-pro",
    path: "M 2 22 Q 20 12, 38 19 T 70 11 T 94 14",
  },
  {
    id: "carbs",
    angleOffset: Math.PI * 1.16, // Bottom-left
    value: "236g",
    label: "Carbs",
    icon: Wheat,
    iconColor: "#F59E0B",
    strokeColor: "#F59E0B",
    cardGradient:
      "linear-gradient(145deg, rgba(44, 26, 15, 0.94) 0%, rgba(19, 14, 11, 0.96) 55%, rgba(52, 27, 13, 0.92) 100%)",
    borderColor: "rgba(255, 125, 45, 0.32)",
    glowColor: "rgba(245, 158, 11, 0.28)",
    fillId: "orbit-grad-carb",
    path: "M 2 21 Q 18 25, 36 14 T 68 18 T 94 8",
  },
  {
    id: "fats",
    angleOffset: Math.PI * 1.84, // Bottom-right
    value: "71g",
    label: "Fats",
    icon: Droplet,
    iconColor: "#FF5A1F",
    strokeColor: "#EF4444",
    cardGradient:
      "linear-gradient(145deg, rgba(48, 22, 16, 0.94) 0%, rgba(20, 13, 12, 0.96) 55%, rgba(58, 23, 15, 0.92) 100%)",
    borderColor: "rgba(255, 95, 40, 0.35)",
    glowColor: "rgba(255, 90, 31, 0.32)",
    fillId: "orbit-grad-fat",
    path: "M 2 18 Q 22 10, 42 20 T 72 13 T 94 21",
  },
];

const WEEKLY_BARS = [
  { day: "Mon", height: "32%" },
  { day: "Tue", height: "46%" },
  { day: "Wed", height: "62%" },
  { day: "Thu", height: "86%" },
  { day: "Fri", height: "72%" },
  { day: "Sat", height: "54%" },
  { day: "Sun", height: "58%" },
];

export default function OrbitPhoneSection({ onOpenAuth }: OrbitPhoneSectionProps) {
  const router = useRouter();
  const { user } = useAuth();

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  useEffect(() => {
    let animationFrameId: number;
    let baseAngle = 0;
    let lastTime = performance.now();

    const animateOrbit = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const angularVelocity = isPausedRef.current ? 0.35 : 0.38;
      baseAngle += angularVelocity * dt;

      const stageWidth = stageRef.current?.offsetWidth || 680;
      const isMobile = stageWidth < 520;

      const radiusX = isMobile ? stageWidth * 0.41 : Math.min(stageWidth * 0.42, 290);
      const radiusY = isMobile ? 92 : 128;

      ORBIT_CARDS.forEach((card, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;

        const theta = baseAngle + card.angleOffset;

        // Inclined 3D orbital coordinates matching the tilted phone axis
        const x = Math.cos(theta) * radiusX;
        const depth = Math.sin(theta); // -1 (behind phone) -> +1 (in front of phone)
        const y = depth * radiusY + Math.cos(theta) * (isMobile ? 20 : 32);

        const scale = 0.78 + ((depth + 1) / 2) * 0.28;
        const opacity = 0.45 + ((depth + 1) / 2) * 0.55;
        const zIndex = depth > 0.05 ? 30 : 10;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = String(zIndex);
      });

      animationFrameId = requestAnimationFrame(animateOrbit);
    };

    animationFrameId = requestAnimationFrame(animateOrbit);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <section id="orbit" className="relative min-h-screen w-full bg-[#080605] text-white overflow-hidden py-24 sm:py-32 px-6 md:px-14 lg:px-20 flex items-center select-none">
      {/* Ambient Stage Backlights */}
      <div className="absolute top-[15%] right-[14%] w-[520px] h-[520px] rounded-full bg-[#FF5A1F]/16 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[1%] right-[8%] lg:right-[15%] w-[560px] h-[200px] rounded-full bg-gradient-to-t from-[#FF5A1F]/40 via-[#FF5A1F]/14 to-transparent blur-2xl pointer-events-none" />

      <div className="max-w-[1340px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center relative z-10">
        {/* =========================================================
            1. LEFT COLUMN: EDITORIAL COPY & CTA
           ========================================================= */}
        <div className="lg:col-span-5 text-center lg:text-left z-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1C130E] border border-[#FF5A1F]/30 text-[#FF7A45] text-xs font-medium mb-6 shadow-[0_0_20px_rgba(255,90,31,0.15)]"
          >
            <Smartphone className="w-3.5 h-3.5 text-[#FF5A1F]" />
            Real-Time Macro Telemetry
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl xl:text-[62px] font-bold tracking-tight leading-[1.05] text-[#F4F4F6]"
          >
            Your Entire Day,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6A28] to-[#FF9B6A]">
              In Orbit.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-md mx-auto lg:mx-0"
          >
            Watch every roti, bowl of rice, and scoop of protein update your daily calorie ring and 7-day consistency streak automatically.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <button
              onClick={() => (user ? router.push("/dashboard") : onOpenAuth("signup"))}
              className="group px-7 py-4 rounded-full bg-gradient-to-r from-[#FF6224] to-[#E6480C] hover:from-[#FF743D] hover:to-[#FF5514] text-white font-semibold text-sm shadow-[0_10px_32px_rgba(255,90,31,0.4)] flex items-center gap-2.5 transition transform hover:scale-[1.03]"
            >
              {user ? "Launch Live Tracker" : "Start Tracking Free"}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* =========================================================
            2. RIGHT COLUMN: REALISTIC 3D PHONE + GRADIENT ORBIT CARDS
           ========================================================= */}
        <div
          ref={stageRef}
          onMouseEnter={() => (isPausedRef.current = true)}
          onMouseLeave={() => {
            isPausedRef.current = false;
            setHoveredCard(null);
          }}
          className="lg:col-span-7 relative h-[580px] sm:h-[670px] flex items-center justify-center [perspective:1400px]"
        >
          {/* Decorative Inclined Orbital Rings & Glowing Stage Pedestal */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-75"
            viewBox="0 0 700 670"
            fill="none"
          >
            <ellipse
              cx="350"
              cy="335"
              rx="295"
              ry="132"
              transform="rotate(7 350 335)"
              stroke="url(#phoneOrbit1)"
              strokeWidth="1.6"
            />
            <ellipse
              cx="350"
              cy="342"
              rx="255"
              ry="108"
              transform="rotate(7 350 342)"
              stroke="url(#phoneOrbit2)"
              strokeWidth="1.1"
              strokeDasharray="6 8"
            />
            {/* Glowing Orange Stage Pedestal Disc */}
            <ellipse cx="345" cy="585" rx="235" ry="52" fill="url(#floorGlow)" />
            <ellipse
              cx="345"
              cy="585"
              rx="185"
              ry="34"
              stroke="url(#pedestalRim)"
              strokeWidth="1.5"
            />
            <defs>
              <linearGradient id="phoneOrbit1" x1="50" y1="390" x2="650" y2="270" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF6B26" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#FF5A1F" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#FF9466" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient id="phoneOrbit2" x1="600" y1="380" x2="100" y2="280" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF7A45" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="pedestalRim" x1="160" y1="585" x2="530" y2="585" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF6B26" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#FF8533" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#FF6B26" stopOpacity="0.1" />
              </linearGradient>
              <radialGradient id="floorGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#FF6B26" stopOpacity="0.55" />
                <stop offset="65%" stopColor="#D9480F" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#080605" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>

          {/* =======================================================
              REALISTIC 3D TITANIUM SMARTPHONE (Exact Angle + Side Depth)
             ======================================================= */}
          <div
            style={{
              transform: "rotateZ(6deg) rotateY(-13deg) rotateX(6deg)",
              transformStyle: "preserve-3d",
            }}
            className="relative z-20 w-[200px] sm:w-[298px] h-[400px] sm:h-[595px]"
          >
            {/* 3D EXTRUDED RIGHT METALLIC SIDE CHASSIS (Gives true physical depth) */}
           

            {/* FRONT BEZEL & BRUSHED TITANIUM FRAME */}
            <div className="relative w-full h-full rounded-[40px] sm:rounded-[48px] p-[9px] bg-gradient-to-tr from-[#231D1A] via-[#4A3E38] to-[#2B2320] shadow-[-18px_35px_75px_rgba(0,0,0,0.95),0_0_45px_rgba(255,90,31,0.16)] border border-white/20">
              {/* Inner Black Bezel */}
              <div className="w-full h-full rounded-[30px] sm:rounded-[40px] bg-[#0B0908] p-[3px] relative overflow-hidden">
                {/* OLED Display Surface */}
                <div className="w-full h-full rounded-[28px] sm:rounded-[37px] bg-gradient-to-b from-[#17120F] via-[#110D0B] to-[#0E0B09] px-5 pt-3.5 pb-5 flex flex-col justify-between relative overflow-hidden">
                  {/* Subtle Diagonal Glass Screen Reflection */}
                  <div
                    style={{
                      background:
                        "linear-gradient(115deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.015) 38%, transparent 42%)",
                    }}
                    className="absolute inset-0 pointer-events-none z-20"
                  />

                  {/* Dynamic Island Notch with Camera Lens */}
                  <div className="w-24 h-5 rounded-full bg-black mx-auto mb-1.5 flex items-center justify-between px-2.5 border border-white/[0.05]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#151A24]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#131C2E] ring-1 ring-white/10" />
                  </div>

                  {/* Top App Bar: Flame + "EmberTrack" & User Portrait */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-[#FF6B26] fill-[#FF6B26]" />
                      <span className="text-sm font-bold tracking-tight text-white">
                        Nutriq
                      </span>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#FF6B26] to-amber-200/40 p-[1.5px] shadow-md">
                      {user ? (
                        <div className="w-full h-full rounded-full bg-[#1E1714] flex items-center justify-center text-xs font-bold text-white uppercase">
                          {user.name.charAt(0)}
                        </div>
                      ) : (
                        <img
                          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                          alt="User"
                          className="w-full h-full object-cover rounded-full"
                        />
                      )}
                    </div>
                  </div>

                  {/* "⋮ Today ⌄" Sub-header */}
                  <div className="flex items-center gap-1 text-[11px] text-zinc-400 mt-0.5">
                    <MoreVertical className="w-3 h-3 text-zinc-500" />
                    <span className="font-medium text-zinc-300">Today</span>
                    <ChevronDown className="w-3 h-3" />
                  </div>

                  {/* Thick Glowing Orange Calorie Ring ("1,842 / 2,400 kcal 77%") */}
                  <div className="relative w-36 h-36 sm:w-40 sm:h-40 mx-auto my-0.5 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle
                        cx="60"
                        cy="60"
                        r="47"
                        stroke="#261E1A"
                        strokeWidth="11"
                        fill="none"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="47"
                        stroke="url(#calorieRingGrad)"
                        strokeWidth="11"
                        strokeDasharray="295.3"
                        strokeDashoffset="68"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <defs>
                        <linearGradient id="calorieRingGrad" x1="0" y1="0" x2="120" y2="120">
                          <stop offset="0%" stopColor="#FF944D" />
                          <stop offset="100%" stopColor="#FF5500" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-2xl sm:text-[27px] font-extrabold tracking-tight text-white leading-none">
                        1,842
                      </span>
                      <span className="text-[10px] text-zinc-400 mt-1">/ 2,400 kcal</span>
                      <span className="text-[10px] font-bold text-[#FF8533] mt-0.5">77%</span>
                    </div>
                  </div>

                  {/* 3 Macro Progress Bars */}
                  <div className="space-y-2.5 bg-[#191411]/90 border border-white/[0.06] rounded-2xl p-3">
                    {[
                      { name: "Protein", val: "118 / 150g", pct: "78%", color: "from-[#FF5500] to-[#FF8533]" },
                      { name: "Carbs", val: "194 / 280g", pct: "69%", color: "from-[#EAB308] to-[#FACC15]" },
                      { name: "Fat", val: "54 / 80g", pct: "67%", color: "from-[#EF4444] to-[#F97316]" },
                    ].map((m) => (
                      <div key={m.name}>
                        <div className="flex justify-between text-[10px] mb-1">
                          <span className="font-medium text-zinc-200">{m.name}</span>
                          <span className="text-zinc-400">{m.val}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-black/70 overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${m.color}`}
                            style={{ width: m.pct }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bottom 7-Day Progress Chart */}
                  <div className="mt-0.5">
                    <div className="flex items-center justify-between text-[10px] text-zinc-400 mb-2">
                      <span className="font-medium text-zinc-300">Your Progress</span>
                      <span className="px-2 py-0.5 rounded-md bg-white/[0.06] text-[9px] text-zinc-300 flex items-center gap-1">
                        7 Days <ChevronDown className="w-2.5 h-2.5" />
                      </span>
                    </div>

                    <div className="h-12 flex items-end justify-between gap-2 px-1">
                      {WEEKLY_BARS.map((bar) => (
                        <div key={bar.day} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                          <div
                            className="w-2 rounded-full bg-gradient-to-t from-[#E6480C] to-[#FF8C42] shadow-[0_0_8px_rgba(255,107,38,0.4)]"
                            style={{ height: bar.height }}
                          />
                          <span className="text-[8px] text-zinc-500">{bar.day}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =======================================================
              4 EMBER-GRADIENT REVOLVING 3D MACRO CARDS
             ======================================================= */}
          {ORBIT_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isHovered = hoveredCard === card.id;
            return (
              <div
                key={card.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background: card.cardGradient,
                  borderColor: isHovered ? "#FF7A3D" : card.borderColor,
                  boxShadow: isHovered
                    ? `0 25px 50px rgba(0,0,0,0.9), 0 0 32px ${card.glowColor}`
                    : `0 22px 48px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,165,110,0.18)`,
                }}
                className="absolute w-[128px] sm:w-[200px] rounded-2xl backdrop-blur-xl border p-3.5 sm:p-4 cursor-pointer will-change-transform transition-colors overflow-hidden"
              >
                {/* Warm Top-Left Ember Corner Highlight */}
                <div className="absolute -top-8 -left-8 w-24 h-24 rounded-full bg-[#FF6B26]/20 blur-xl pointer-events-none" />

                <div className="relative z-10 flex items-center gap-3">
                  <div
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-black/35 border border-white/10 flex items-center justify-center shrink-0 shadow-inner"
                    style={{ color: card.iconColor }}
                  >
                    <Icon className="sm:w-5 sm:h-5 w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-base sm:text-2xl font-extrabold tracking-tight text-white leading-none">
                      {card.value}
                    </div>
                    <div className="text-[11px] text-zinc-300/80 mt-1">{card.label}</div>
                  </div>
                </div>

                {/* Mini Area Wave Chart */}
                <svg
                  className="relative z-10 w-full h-7 mt-2.5 overflow-visible"
                  viewBox="0 0 96 28"
                  fill="none"
                >
                  <defs>
                    <linearGradient
                      id={card.fillId}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="28"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor={card.strokeColor} stopOpacity="0.4" />
                      <stop offset="100%" stopColor={card.strokeColor} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d={`${card.path} L 94 28 L 2 28 Z`}
                    fill={`url(#${card.fillId})`}
                  />
                  <path
                    d={card.path}
                    stroke={card.strokeColor}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}