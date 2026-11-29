"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Plus, ArrowRight, Trophy } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/context/AuthContext";

interface FeaturesCtaSectionProps {
    onOpenAuth: (mode: "login" | "signup") => void;
}

export default function FeaturesCtaSection({ onOpenAuth }: FeaturesCtaSectionProps) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const { user } = useAuth();

    // Subtle parallax drift for the dumbbell and shaker bottle
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const leftPropY = useTransform(scrollYProgress, [0, 1], [45, -35]);
    const rightPropY = useTransform(scrollYProgress, [0, 1], [60, -40]);
    const rightPropScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.05, 1.18]);

    return (
        <section
            ref={sectionRef}
            className="relative w-full bg-[#090706] text-white overflow-hidden pt-24 pb-28 sm:pt-32 sm:pb-36 px-6 md:px-14 lg:px-20   select-none"
        >
            {/* =========================================================
          AMBIENT EMBER LIGHT RAYS & SWEEPING CURVES
         ========================================================= */}
            {/* Top-right sweeping warm glow */}
            <div className="absolute -top-24 right-[8%] w-[540px] h-[260px] rounded-full bg-[#FF5A1F]/18 blur-[120px] pointer-events-none" />
            {/* Bottom-left orange arc glow behind dumbbell */}
            <div className="absolute -bottom-24 -left-16 w-[480px] h-[320px] rounded-full bg-[#FF5A1F]/22 blur-[130px] pointer-events-none" />
            {/* Bottom-right orange arc glow behind shaker */}
            <div className="absolute -bottom-20 -right-12 w-[520px] h-[360px] rounded-full bg-[#FF5A1F]/20 blur-[140px] pointer-events-none" />

            {/* Organic Sweeping Ribbon SVG Lines (Matching reference light trails) */}
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
                viewBox="0 0 1440 820"
                fill="none"
                preserveAspectRatio="none"
            >
                {/* Top-Right Orbital Arc */}
                <path
                    d="M 740 -20 C 920 85, 1210 95, 1460 15"
                    stroke="url(#ribbonGrad1)"
                    strokeWidth="2.5"
                />
                {/* Bottom-Left Sweep */}
                <path
                    d="M -60 660 C 160 690, 310 760, 440 840"
                    stroke="url(#ribbonGrad2)"
                    strokeWidth="3"
                />
                {/* Bottom-Right Sweep */}
                <path
                    d="M 960 830 C 1110 700, 1270 590, 1480 480"
                    stroke="url(#ribbonGrad2)"
                    strokeWidth="2.5"
                />
                <defs>
                    <linearGradient id="ribbonGrad1" x1="740" y1="0" x2="1460" y2="60" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0" />
                        <stop offset="50%" stopColor="#FF7A45" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0.1" />
                    </linearGradient>
                    <linearGradient id="ribbonGrad2" x1="0" y1="700" x2="1440" y2="550" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="#FF7A45" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0.85" />
                    </linearGradient>
                </defs>
            </svg>

            {/* =========================================================
          1. TOP 4-CARD FEATURE GRID
         ========================================================= */}
            <div className="relative z-20 max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* CARD 1: Quick Food Entry (Bowl + Plus Badge) */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: 0.05 }}
                    whileHover={{ y: -6 }}
                    className="group rounded-[26px] bg-orange-300/2 backdrop-blur-xl border border-white/[0.08] hover:border-[#FF5A1F]/45 p-7 flex flex-col justify-between shadow-[0_24px_50px_rgba(0,0,0,0.75)] transition-colors"
                >
                    <div className="relative h-28 flex items-center mb-4">
                        {/* Mini Macro Bowl Cutout */}
                        <div className="relative w-32 h-24">
                            <div className="w-full h-full p-1.5 overflow-hidden">
                                <img
                                    src="food.png"
                                    alt="Macro Bowl"
                                    className="w-full h-full object-cover rounded-full scale-110 saturate-125"
                                />
                            </div>
                            {/* Circular Plus Button overlapping bottom-right of bowl */}
                            <span className="absolute -bottom-1 -right-2 w-9 h-9 rounded-full bg-[#1C1410] border border-[#FF5A1F]/45 flex items-center justify-center text-[#FF7A45] shadow-[0_0_20px_rgba(255,90,31,0.3)] group-hover:bg-[#FF5A1F] group-hover:text-white transition-colors">
                                <Plus className="w-4 h-4 stroke-[2.5]" />
                            </span>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-white tracking-tight">
                            Quick Food Entry
                        </h3>
                        <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed mt-2">
                            Add from our extensive food library or create your own items.
                        </p>
                    </div>
                </motion.div>

                {/* CARD 2: Add Custom Foods (Glowing Orange Database + Plus) */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: 0.14 }}
                    whileHover={{ y: -6 }}
                    className="group rounded-[26px] bg-orange-300/2 backdrop-blur-xl border border-white/[0.08] hover:border-[#FF5A1F]/45 p-7 flex flex-col justify-between shadow-[0_24px_50px_rgba(0,0,0,0.75)] transition-colors"
                >
                    <div className="relative h-28 flex items-center mb-4">
                        <div className="w-24 h-24 rounded-2xl bg-[#221712] border border-[#FF5A1F]/20 flex items-center justify-center relative shadow-inner">
                            {/* Ambient icon glow */}
                            <div className="absolute inset-2 rounded-xl bg-[#FF5A1F]/20 blur-xl" />
                            {/* Custom Stacked Database + Plus SVG */}
                            <svg className="relative z-10 w-12 h-12" viewBox="0 0 48 48" fill="none">
                                <ellipse cx="20" cy="13" rx="10" ry="4.5" fill="#FF7A3D" />
                                <path
                                    d="M10 13V21C10 23.5 14.5 25.5 20 25.5C22.2 25.5 24.2 25.2 25.8 24.6"
                                    stroke="#FF661F"
                                    strokeWidth="3.5"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M10 21V29C10 31.5 14.5 33.5 20 33.5C21.5 33.5 22.9 33.3 24.2 33"
                                    stroke="#E85210"
                                    strokeWidth="3.5"
                                    strokeLinecap="round"
                                />
                                <circle cx="32" cy="31" r="8" fill="#FF6B26" />
                                <path
                                    d="M32 27.5V34.5M28.5 31H35.5"
                                    stroke="#18110E"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-white tracking-tight">
                            Add Custom Foods
                        </h3>
                        <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed mt-2">
                            Can&apos;t find your food? Add it with complete nutrition info.
                        </p>
                    </div>
                </motion.div>

                {/* CARD 3: Track Your Progress (Sparkline Wave Tile) */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: 0.23 }}
                    whileHover={{ y: -6 }}
                    className="group rounded-[26px] bg-orange-300/2 backdrop-blur-xl border border-white/[0.08] hover:border-[#FF5A1F]/45 p-7 flex flex-col justify-between shadow-[0_24px_50px_rgba(0,0,0,0.75)] transition-colors"
                >
                    <div className="relative h-28 flex items-center mb-4">
                        <div className="w-28 h-24 rounded-2xl bg-[#221712] border border-white/[0.07] p-3 flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-t from-[#FF5A1F]/15 to-transparent" />
                            <svg className="w-full h-14 overflow-visible" viewBox="0 0 100 50" fill="none">
                                <defs>
                                    <linearGradient id="progressWave" x1="0" y1="0" x2="0" y2="50" gradientUnits="userSpaceOnUse">
                                        <stop offset="0%" stopColor="#FF6B26" stopOpacity="0.35" />
                                        <stop offset="100%" stopColor="#FF6B26" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path
                                    d="M 4 38 Q 18 24, 30 30 T 56 18 T 78 21 L 96 6 L 96 48 L 4 48 Z"
                                    fill="url(#progressWave)"
                                />
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    whileInView={{ pathLength: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: "easeOut" }}
                                    d="M 4 38 Q 18 24, 30 30 T 56 18 T 78 21 L 96 6"
                                    stroke="#FF7A3D"
                                    strokeWidth="2.6"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-white tracking-tight">
                            Track Your Progress
                        </h3>
                        <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed mt-2">
                            Visualize your journey with detailed charts &amp; insights.
                        </p>
                    </div>
                </motion.div>

                {/* CARD 4: Achieve Your Goals (Glowing 3D Orange Trophy) */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: 0.32 }}
                    whileHover={{ y: -6 }}
                    className="group rounded-[26px] bg-orange-300/2 backdrop-blur-xl border border-white/[0.08] hover:border-[#FF5A1F]/45 p-7 flex flex-col justify-between shadow-[0_24px_50px_rgba(0,0,0,0.75)] transition-colors"
                >
                    <div className="relative h-28 flex items-center mb-4">
                        <div className="w-24 h-24 rounded-2xl bg-[#221712] border border-[#FF5A1F]/20 flex items-center justify-center relative">
                            <div className="absolute inset-3 rounded-full bg-[#FF6B26]/30 blur-xl group-hover:bg-[#FF6B26]/45 transition-colors" />
                            <Trophy className="relative z-10 w-11 h-11 text-[#FF7A3D] fill-[#FF661F] drop-shadow-[0_6px_16px_rgba(255,102,31,0.55)]" />
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-white tracking-tight">
                            Achieve Your Goals
                        </h3>
                        <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed mt-2">
                            Stay consistent and reach your fitness goals.
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* =========================================================
          2. BOTTOM CTA BLOCK: "Take Control of Your Nutrition Today"
         ========================================================= */}
            <div className="relative z-20 max-w-4xl mx-auto text-center mt-24 sm:mt-32">
                {/* Pill Badge: "• Ready to Transform?" */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1B130F] border border-[#FF5A1F]/30 text-xs font-medium text-zinc-300 mb-6 shadow-[0_0_25px_rgba(255,90,31,0.16)]"
                >
                    <span className="w-2 h-2 rounded-full bg-[#FF5A1F] shadow-[0_0_8px_#FF5A1F]" />
                    Ready to Transform?
                </motion.div>

                {/* Main Display Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="text-3xl sm:text-5xl md:text-[54px] font-bold tracking-tight leading-[1.1] text-[#F4F4F6]"
                >
                    Take Control of Your Nutrition{" "}
                    <span className="text-[#FF6224]">Today</span>
                </motion.h2>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-4 text-sm sm:text-lg text-zinc-400"
                >
                    Start tracking your meals and see the difference.
                </motion.p>

                {/* Vibrant Orange Pill CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-9 flex justify-center"
                >
                    <button
                        onClick={() => (user ? router.push("/dashboard") : onOpenAuth("signup"))}
                        className="group px-8 py-4 rounded-full bg-gradient-to-r from-[#FF6A28] to-[#EB4D0E] hover:from-[#FF7B3D] hover:to-[#FF5814] text-white font-semibold text-sm sm:text-base shadow-[0_12px_36px_rgba(255,90,31,0.45)] flex items-center gap-2.5 transition transform hover:scale-[1.03]"
                    >
                        {user ? "Go to My Dashboard" : "Get Started Free"}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>
            </div>

            {/* =========================================================
          3. FLOATING 3D PARALLAX FITNESS PROPS (Dumbbell & Shaker)
         ========================================================= */}
            {/* Bottom-Left Matte Black Dumbbell */}
            <motion.div
                style={{ y: leftPropY }}
                className="absolute -bottom-15 -left-8 sm:-left-18 z-10 w-32 sm:w-64 lg:w-72 pointer-events-none select-none opacity-90"
            >
                <img
                    src="dumbell.png"
                    alt="Dumbbell"
                    className="w-full h-auto object-contain rounded-3xl rotate-[-6deg]"
                />
            </motion.div>

            {/* Bottom-Right Matte Black Protein Shaker Bottle */}
            <motion.div
                style={{ y: rightPropY, scale: rightPropScale }}
                className=" absolute -bottom-8 -right-6 z-10 w-48 sm:w-56 lg:w-64 pointer-events-none select-none opacity-90 origin-bottom-right"
            >
                <img
                    src="bottle.png"
                    alt="Protein Shaker"
                    className="w-full h-auto object-contain rounded-3xl rotate-[14deg]"
                />
            </motion.div>
        </section>
    );
}