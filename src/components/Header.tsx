"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Bell,
    Flame,
    Zap,
    Menu,
    X,
    ArrowUpRight,
    LayoutDashboard,
    LogOut,
    Home,
    Activity,
    Utensils,
    Settings,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/context/AuthContext";

interface HeaderProps {
    onOpenAuth: (mode: "login" | "signup") => void;
}

const NAV_ITEMS = [
    { label: "Home", icon: Home, requiresAuth: false, id: "home" },
    { label: "Activity", icon: Activity, requiresAuth: false, id: "activity" },
    { label: "Nutrition", icon: Utensils, requiresAuth: true, id: "nutrition" },
    { label: "Orbit", icon: Settings, requiresAuth: true, id: "orbit" },
];

export default function Header({ onOpenAuth }: HeaderProps) {
    const router = useRouter();
    const { user, loading, logout } = useAuth();
    const [activeNav, setActiveNav] = useState("Home");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Lock body scroll when mobile sidebar is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileMenuOpen]);

    const scrollToSection = (item: (typeof NAV_ITEMS)[number]) => {
        const section = document.getElementById(item.id);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
        setActiveNav(item.label);
        setMobileMenuOpen(false);

        if (item.label === "Home") {
            router.push("/");
            return;
        }

        scrollToSection(item);
    };

    return (
        <>
            <header className="relative z-40 bg-transparent w-full mx-auto flex items-center justify-between pt-6 px-6 md:px-16 lg:px-25">
                {/* Brand Logo */}
                <button
                    onClick={() => router.push("/")}
                    className="flex items-center gap-3.5 group focus:outline-none"
                >
                    <div className="w-11 h-11 rounded-full bg-[#1C1715] border border-white/10 group-hover:border-[#FF5719]/50 flex items-center justify-center shadow-inner transition-colors">
                        <Flame className="w-5 h-5 text-[#FF5719] fill-[#FF5719] group-hover:scale-110 transition-transform" />
                    </div>
                    <span className="font-semibold text-lg tracking-tight text-zinc-100">
                        Nutriq<span className="text-[#FF5719]"></span>
                    </span>
                </button>

                {/* Desktop Center Pill Nav */}
                <nav className="hidden md:flex items-center gap-1.5 bg-[#191412] border border-white/[0.06] p-1.5 rounded-full shadow-lg">
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeNav === item.label;
                        return (
                            <button
                                key={item.label}
                                onClick={() => handleNavClick(item)}
                                className={`relative px-6 py-2.5 rounded-full text-xs font-medium transition-colors duration-300 ${isActive
                                        ? "text-white font-semibold"
                                        : "text-zinc-400 hover:text-white"
                                    }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="activeNavPill"
                                        transition={{
                                            type: "spring",
                                            stiffness: 380,
                                            damping: 30,
                                        }}
                                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF5E1E] to-[#E64508] shadow-[0_4px_20px_rgba(255,87,25,0.45)]"
                                    />
                                )}

                                <span className="relative z-10">{item.label}</span>
                            </button>
                        );
                    })}
                </nav>

                {/* Right Utility Controls */}
                <div className="flex items-center gap-2.5 sm:gap-3">
                    {/* Notification Bell (Desktop) */}
                    {/* <button
                        onClick={() => (user ? router.push("/dashboard") : onOpenAuth("login"))}
                        className="hidden sm:flex relative w-11 h-11 rounded-full bg-[#191412] border border-white/[0.06] items-center justify-center text-zinc-300 hover:border-[#FF5719]/40 hover:text-white transition"
                    >
                        <Bell className="w-4 h-4" />
                        <span className="absolute top-2.5 right-3 w-2 h-2 rounded-full bg-[#FF451A] ring-2 ring-[#191412]" />
                    </button> */}

                    {/* Auth-Aware Action Cluster */}
                    {!loading && user ? (
                        <>
                            <button
                                onClick={() => router.push("/dashboard")}
                                className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#FF5E1E] to-[#E64508] text-white text-xs font-semibold shadow-[0_4px_20px_rgba(255,87,25,0.4)] hover:brightness-110 transition"
                            >
                                <LayoutDashboard className="w-3.5 h-3.5" />
                                Dashboard
                            </button>

                            {/* Profile Avatar with Lightning Badge */}
                            <button
                                onClick={() => router.push("/dashboard")}
                                title={user.name}
                                className="relative w-11 h-11 rounded-full p-0.5 bg-gradient-to-tr from-[#FF5719] to-zinc-700 hover:scale-105 transition-transform"
                            >
                                <div className="w-full h-full rounded-full bg-[#1C1715] flex items-center justify-center text-sm font-bold text-white uppercase">
                                    {user.name.charAt(0)}
                                </div>
                                <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#FF5719] border-2 border-[#110D0B] flex items-center justify-center">
                                    <Zap className="w-2.5 h-2.5 text-white fill-white" />
                                </span>
                            </button>
                        </>
                    ) : (
                        // <button
                        //     onClick={() => onOpenAuth("login")}
                        //     className="hidden sm:flex relative w-11 h-11 rounded-full p-0.5 bg-gradient-to-tr from-[#FF5719] to-zinc-700 hover:scale-105 transition-transform"
                        // >
                        //     <img
                        //         src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                        //         alt="Sign In"
                        //         className="w-full h-full object-cover rounded-full grayscale"
                        //     />
                        //     <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#FF5719] border-2 border-[#110D0B] flex items-center justify-center">
                        //         <Zap className="w-2.5 h-2.5 text-white fill-white" />
                        //     </span>
                        // </button>
                        <button
                            onClick={() => onOpenAuth("login")}
                            className="hidden sm:flex text-zinc-200 relative px-4 py-2 rounded-lg p-0.5 border border-[#ff561947] hover:scale-105 transition-transform"
                        >
                           Get Started
                            <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#FF5719] border-2 border-[#110D0B] flex items-center justify-center">
                                <Zap className="w-2.5 h-2.5 text-white fill-white" />
                            </span>
                        </button>
                    )}

                    {/* Mobile Hamburger Trigger (< md) */}
                    <button
                        onClick={() => setMobileMenuOpen(true)}
                        aria-label="Open menu"
                        className="md:hidden w-11 h-11 rounded-full bg-[#191412] border border-white/10 hover:border-[#FF5719]/50 flex items-center justify-center text-zinc-200 transition"
                    >
                        <Menu className="w-5 h-5" />
                    </button>
                </div>
            </header>

            {/* =========================================================
          ANIMATED MOBILE SLIDE-OVER SIDEBAR
         ========================================================= */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        {/* Dark Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={() => setMobileMenuOpen(false)}
                            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md md:hidden"
                        />

                        {/* Right Slide-In Drawer */}
                        <motion.aside
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", stiffness: 320, damping: 32 }}
                            className="fixed top-0 right-0 bottom-0 z-50 w-[82%] max-w-[340px] bg-gradient-to-b from-[#171210] to-[#0B0908] border-l border-white/10 p-6 flex flex-col justify-between shadow-[0_0_60px_rgba(0,0,0,0.9)] md:hidden"
                        >
                            {/* Top Drawer Header */}
                            <div>
                                <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-9 h-9 rounded-full bg-[#FF5719]/15 border border-[#FF5719]/40 flex items-center justify-center">
                                            <Flame className="w-4 h-4 text-[#FF5719] fill-[#FF5719]" />
                                        </div>
                                        <span className="font-semibold text-base text-white">Nutriq</span>
                                    </div>

                                    <button
                                        onClick={() => setMobileMenuOpen(false)}
                                        aria-label="Close menu"
                                        className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-[#FF5719]/20 flex items-center justify-center text-zinc-300 hover:text-white transition"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Staggered Slide-In Navigation Links */}
                                <nav className="mt-8 flex flex-col gap-2.5">
                                    {NAV_ITEMS.map((item, idx) => {
                                        const Icon = item.icon;
                                        const isActive = activeNav === item.label;
                                        return (
                                            <motion.button
                                                key={item.label}
                                                initial={{ opacity: 0, x: 48 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: 32 }}
                                                transition={{
                                                    delay: 0.08 + idx * 0.07,
                                                    type: "spring",
                                                    stiffness: 340,
                                                    damping: 26,
                                                }}
                                                whileHover={{ x: 6 }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={() => handleNavClick(item)}
                                                className={`group relative w-full flex items-center justify-between px-4 py-1 rounded-2xl transition-all duration-300 ${isActive
                                                    ? " text-[#FF5E1E]"
                                                    : "  text-zinc-500 hover:text-white hover:border-[#FF5719]/40 hover:bg-[#FF5719]/10"
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3.5">
                                                    {/* <span
                                                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${isActive
                                                                ? "bg-[#FF5719] text-white shadow-[0_0_15px_rgba(255,87,25,0.5)]"
                                                                : "bg-white/[0.04] text-zinc-400 group-hover:bg-[#FF5719]/20 group-hover:text-[#FF8552]"
                                                            }`}
                                                    >
                                                        <Icon className="w-4 h-4" />
                                                    </span> */}
                                                    <span className="font-black  text-3xl tracking-tight">
                                                        {item.label}
                                                    </span>
                                                </div>

                                                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#FF5719] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                            </motion.button>
                                        );
                                    })}
                                </nav>
                            </div>

                            {/* Bottom Drawer Auth / User Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.36, duration: 0.4 }}
                                className="pt-6 border-t border-white/[0.08]"
                            >
                                {!loading && user ? (
                                    <div className="space-y-3">
                                        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF5E1E] to-[#E64508] flex items-center justify-center font-bold text-white uppercase">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div className="overflow-hidden">
                                                <div className="text-sm font-semibold text-white truncate">
                                                    {user.name}
                                                </div>
                                                <div className="text-xs text-zinc-500 truncate">{user.email}</div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2.5">
                                            <button
                                                onClick={() => {
                                                    setMobileMenuOpen(false);
                                                    router.push("/dashboard");
                                                }}
                                                className="py-3 rounded-xl bg-[#FF5719] text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                                            >
                                                <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setMobileMenuOpen(false);
                                                    logout();
                                                }}
                                                className="py-3 rounded-xl bg-white/[0.05] hover:bg-red-500/20 text-zinc-300 hover:text-red-400 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                                            >
                                                <LogOut className="w-3.5 h-3.5" /> Logout
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-2.5">
                                        <button
                                            onClick={() => {
                                                setMobileMenuOpen(false);
                                                onOpenAuth("signup");
                                            }}
                                            className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#FF5E1E] to-[#E64508] text-white text-sm font-semibold shadow-[0_8px_25px_rgba(255,87,25,0.4)]"
                                        >
                                            Get Started Free
                                        </button>
                                        <button
                                            onClick={() => {
                                                setMobileMenuOpen(false);
                                                onOpenAuth("login");
                                            }}
                                            className="w-full py-3 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 text-sm font-medium hover:text-white transition"
                                        >
                                            Sign In
                                        </button>
                                    </div>
                                )}
                            </motion.div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}