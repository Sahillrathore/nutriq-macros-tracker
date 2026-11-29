"use client";

import { useState, useRef, useEffect } from "react";
import {
    motion,
    useMotionValue,
    useSpring,
    useMotionTemplate,
    AnimatePresence,
} from "framer-motion";
import {
    Flame,
    ArrowUp,
    ArrowUpRight,
    Sparkles,
    Check,
    Dumbbell,
    Wheat,
    Droplet,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/context/AuthContext";

interface FooterProps {
    onOpenAuth: (mode: "login" | "signup") => void;
}

const GOAL_PRESETS = [
    {
        id: "cut",
        label: "Fat Loss",
        calories: "1,850",
        protein: "165g",
        carbs: "155g",
        fat: "55g",
    },
    {
        id: "maintain",
        label: "Recomp",
        calories: "2,300",
        protein: "155g",
        carbs: "245g",
        fat: "70g",
    },
    {
        id: "bulk",
        label: "Lean Bulk",
        calories: "2,850",
        protein: "175g",
        carbs: "340g",
        fat: "82g",
    },
];

const FOOTER_LINKS = {
    Platform: [
        { name: "Daily Macro Log", href: "/dashboard", auth: true },
        { name: "Staple Food Library", href: "#staples", auth: false },
        { name: "Custom Food Vault", href: "/dashboard", auth: true },
        { name: "7-Day Analytics", href: "/dashboard", auth: true },
    ],
    Staples: [
        { name: "Paneer (18.3g P)", href: "/dashboard", auth: true },
        { name: "Whole Wheat Roti", href: "/dashboard", auth: true },
        { name: "Chicken Breast (31g P)", href: "/dashboard", auth: true },
        { name: "Soya & Dal Tadka", href: "/dashboard", auth: true },
    ],
};

export default function Footer({ onOpenAuth }: FooterProps) {
    const router = useRouter();
    const { user } = useAuth();
    const footerRef = useRef<HTMLElement>(null);

    const [selectedGoal, setSelectedGoal] = useState(GOAL_PRESETS[1]);
    const [copiedEmail, setCopiedEmail] = useState(false);

    // Interactive Cursor-Following Ember Spotlight
    const mouseX = useMotionValue(500);
    const mouseY = useMotionValue(200);
    const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28 });
    const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28 });
    const [year, setYear] = useState(2026);

    const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(255, 90, 31, 0.13), transparent 75%)`;


    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        const rect = footerRef.current?.getBoundingClientRect();
        if (!rect) return;
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleCopySupport = () => {
        navigator.clipboard.writeText("hello@nutriq.app");
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2200);
    };

    const brandLetters = "NUTRIQ".split("");

    return (
        <footer
            ref={footerRef}
            onMouseMove={handleMouseMove}
            className="relative w-full bg-[#070504] text-white overflow-hidden border-t border-white/[0.07] pt-20 sm:pt-28 pb-8 px-6 md:px-14 lg:px-20 select-none"
        >
            {/* Interactive Mouse-Tracking Ember Spotlight */}
            <motion.div
                style={{ background: spotlightBg }}
                className="absolute inset-0 pointer-events-none z-0"
            />

            {/* Subtle Architectural Grid Lines */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.03]"
                style={{
                    backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px)",
                    backgroundSize: "180px 100%",
                }}
            />

            {/* Top Glowing Ember Horizon Line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[65%] h-[1px] bg-gradient-to-r from-transparent via-[#FF5A1F]/70 to-transparent" />

            <div className="relative z-10 max-w-[1340px] mx-auto">
                {/* =========================================================
            1. TOP ROW: BRAND + INTERACTIVE MACRO PRESET WIDGET
           ========================================================= */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/[0.07]">
                    {/* Left: Brand Identity & Status */}
                    <div className="lg:col-span-5 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-full bg-[#1C1410] border border-[#FF5A1F]/35 flex items-center justify-center shadow-[0_0_25px_rgba(255,90,31,0.25)]">
                                    <Flame className="w-5 h-5 text-[#FF5A1F] fill-[#FF5A1F]" />
                                </div>
                                <span className="font-bold text-xl tracking-tight text-white">
                                    Nutriq
                                </span>
                            </div>

                            <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-sm">
                                Precision daily calorie, protein, and macro engine built for effortless consistency. Pre-loaded with Indian &amp; everyday staples plus your private food vault.
                            </p>
                        </div>

                    </div>

                    {/* Center: Navigation Columns */}
                    <div className="lg:col-span-3 grid grid-cols-2 gap-8">
                        {Object.entries(FOOTER_LINKS).map(([category, links]) => (
                            <div key={category}>
                                <h4 className="text-xs font-mono uppercase tracking-[0.16em] text-[#FF7A45] mb-5">
                                    {category}
                                </h4>
                                <ul className="space-y-3">
                                    {links.map((link) => (
                                        <li key={link.name}>
                                            <button
                                                onClick={() => {
                                                    if (link.auth) {
                                                        user ? router.push(link.href) : onOpenAuth("signup");
                                                    } else {
                                                        scrollToTop();
                                                    }
                                                }}
                                                className="group inline-flex items-start gap-1 text-sm text-zinc-400 hover:text-white transition-colors"
                                            >
                                                <span className="group-hover:translate-x-1 text-start    transition-transform duration-200">
                                                    {link.name}
                                                </span>
                                                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#FF5A1F] transition-all" />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Right: Interactive Goal Target Preview Card */}
                    <div className="lg:col-span-4">
                        <div className="rounded-3xl bg-gradient-to-b from-[#18120F] to-[#100C0A] border border-white/[0.09] p-6 shadow-[0_24px_50px_rgba(0,0,0,0.75)]">
                            <div className="flex items-center justify-between mb-4">
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#FF8552]">
                                    <Sparkles className="w-3.5 h-3.5" /> Interactive Target Preview
                                </span>
                                <span className="text-[11px] text-zinc-500">Tap to switch</span>
                            </div>

                            {/* Interactive Goal Switcher Pills */}
                            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-black/50 border border-white/[0.06]">
                                {GOAL_PRESETS.map((preset) => {
                                    const active = selectedGoal.id === preset.id;
                                    return (
                                        <button
                                            key={preset.id}
                                            onClick={() => setSelectedGoal(preset)}
                                            className={`relative py-2 rounded-full text-xs font-semibold transition-colors ${active ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                                                }`}
                                        >
                                            {active && (
                                                <motion.span
                                                    layoutId="footerGoalPill"
                                                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                                                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF6224] to-[#E6480C] shadow-[0_4px_15px_rgba(255,90,31,0.4)]"
                                                />
                                            )}
                                            <span className="relative z-10">{preset.label}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Animated Macro Output Display */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selectedGoal.id}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.22 }}
                                    className="mt-5"
                                >
                                    <div className="flex items-baseline justify-between">
                                        <div>
                                            <span className="text-3xl font-black tracking-tight text-white">
                                                {selectedGoal.calories}
                                            </span>
                                            <span className="text-xs text-zinc-400 ml-1.5">kcal / day</span>
                                        </div>

                                        <button
                                            onClick={() =>
                                                user ? router.push("/dashboard") : onOpenAuth("signup")
                                            }
                                            className="text-xs font-semibold text-[#FF7A45] hover:text-[#FF9B6A] inline-flex items-center gap-1 transition"
                                        >
                                            Use Target <ArrowUpRight className="w-3.5 h-3.5" />
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-3 gap-2.5 mt-4 pt-4 border-t border-white/[0.07] text-xs">
                                        <div className="flex items-center gap-1.5 text-zinc-300">
                                            <Dumbbell className="w-3.5 h-3.5 text-[#A855F7]" />
                                            <span>
                                                <strong className="text-white">{selectedGoal.protein}</strong> P
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-zinc-300">
                                            <Wheat className="w-3.5 h-3.5 text-[#EAB308]" />
                                            <span>
                                                <strong className="text-white">{selectedGoal.carbs}</strong> C
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-zinc-300">
                                            <Droplet className="w-3.5 h-3.5 text-[#FF5A1F]" />
                                            <span>
                                                <strong className="text-white">{selectedGoal.fat}</strong> F
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* =========================================================
            2. GIANT INTERACTIVE KINETIC WORDMARK ("EMBERTRACK")
           ========================================================= */}
                <div className="py-10 sm:py-14 overflow-hidden flex justify-center">
                    <div className="flex items-center justify-center tracking-[-0.04em] font-black text-[13.5vw] lg:text-[128px] leading-none">
                        {brandLetters.map((char, idx) => (
                            <motion.span
                                key={idx}
                                initial={{ y: "80%", opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{
                                    duration: 0.65,
                                    delay: idx * 0.04,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                whileHover={{
                                    y: -12,
                                    color: "#FF5A1F",
                                    textShadow: "0 0 35px rgba(255, 90, 31, 0.65)",
                                }}
                                className={`inline-block cursor-default transition-colors duration-200 ${idx >= 5 ? "text-white/[0.14]" : "text-white/[0.07]"
                                    }`}
                            >
                                {char}
                            </motion.span>
                        ))}
                    </div>
                </div>

                {/* =========================================================
            3. BOTTOM COPYRIGHT BAR & BACK-TO-TOP THRUSTER
           ========================================================= */}
                <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
                    {/* <p>© {new Date().getFullYear()} Nutriq. Discipline is Power.</p> */}
                    <p>© {year} Nutriq. Discipline is Power.</p>

                    <div className="flex items-center gap-6">
                        <span>Built with ❤️ by <a href="https://github.com/Sahillrathore" target="_blank" className="font-semibold text-zinc-400 text-sm cursor-pointer hover:underline">Sahil Rathore</a></span>

                        <motion.button
                            onClick={scrollToTop}
                            whileHover={{ y: -3, scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            className="group inline-flex items-center gap-2 px-4 sm:py-2 py-4 rounded-full bg-[#17120F] hover:bg-[#FF5A1F] border border-white/10 hover:border-[#FF5A1F] text-zinc-300 hover:text-white font-semibold transition-colors shadow-lg"
                        >
                            <span className="sm:block hidden">Back to Top</span>
                            {/* <span className="sm:hidden block">Top</span> */}
                            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
                        </motion.button>
                    </div>
                </div>
            </div>
        </footer>
    );
}