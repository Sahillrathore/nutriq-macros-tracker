"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flame, ArrowRight, Plus, CheckCircle2, Sparkles, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRouter } from "next/navigation";
import HeroSection from "../components/HeroSection";
import BowlAssemblySection from "../components/BowlAssemblySection";
import MarqueeStatementSection from "../components/MarqueeStatementSection";
import WorkflowHorizontalSection from "../components/WorkflowHorizontalSection";
import Header from "../components/Header";
import FeaturesCtaSection from "../components/FeaturesCtaSection";
import OrbitPhoneSection from "../components/OrbitPhoneSection";
import Footer from "../components/Footer";

gsap.registerPlugin(ScrollTrigger);

const CAROUSEL_ITEMS = [
  { name: "Paneer (100g)", cal: 265, p: "18.3g", c: "1.2g", f: "20.8g", tag: "High Protein" },
  { name: "Whole Wheat Roti", cal: 120, p: "3.6g", c: "22.0g", f: "1.8g", tag: "Complex Carb" },
  { name: "Chicken Breast (100g)", cal: 165, p: "31.0g", c: "0.0g", f: "3.6g", tag: "Lean Fuel" },
  { name: "Steamed Rice (1 Bowl)", cal: 195, p: "4.0g", c: "42.0g", f: "0.4g", tag: "Clean Energy" },
  { name: "Soya Chunks (50g)", cal: 172, p: "26.0g", c: "16.5g", f: "0.3g", tag: "Plant Power" },
];

export default function LandingPage() {
  const router = useRouter();
  const horizontalRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const [carouselIdx, setCarouselIdx] = useState(0);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Scroll-linked text reveal opacity/scale
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  // GSAP Horizontal Scroll Section
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!horizontalRef.current || !trackRef.current) return;
      const totalWidth = trackRef.current.scrollWidth - window.innerWidth;

      gsap.to(trackRef.current, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: horizontalRef.current,
          pin: true,
          scrub: 1.4, // Smooth lag tied to slow scroll
          end: () => `+=${totalWidth}`,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: authMode, ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-obsidian-950 text-zinc-100 overflow-x-hidden">
      {/* Floating Navbar */}

      <Header
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setAuthOpen(true);
        }}
      />

      {/* HERO SECTION WITH MASKED TEXT REVEAL */}
      <HeroSection
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setAuthOpen(true);
        }}
      />

      {/* DUAL INFINITE TEXT MARQUEE */}
      <MarqueeStatementSection />

      {/* <BowlAssemblySection /> */}


      {/* PINNED HORIZONTAL SCROLL SECTION */}
      <WorkflowHorizontalSection />

      <OrbitPhoneSection
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setAuthOpen(true);
        }}
      />

      <FeaturesCtaSection
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setAuthOpen(true);
        }}
      />

      <Footer onOpenAuth={(mode) => {
        setAuthMode(mode);
        setAuthOpen(true)
      }} />

      {/* AUTH MODAL (Name, Email, Password) */}
      <AnimatePresence>
        {authOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              className="w-full max-w-md rounded-3xl bg-obsidian-900 border border-white/10 p-8 relative shadow-2xl"
            >
              <button
                onClick={() => setAuthOpen(false)}
                className="absolute top-6 right-6 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-ember-500 font-semibold text-sm mb-2">
                <Flame className="w-4 h-4" /> EMBER.OS ACCOUNT
              </div>
              <h3 className="text-2xl font-bold">
                {authMode === "signup" ? "Create Your Tracker" : "Welcome Back"}
              </h3>

              <form onSubmit={handleAuth} className="mt-6 space-y-4">
                {authMode === "signup" && (
                  <div>
                    <label className="text-xs text-zinc-400 uppercase">Full Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Sahil Rathore"
                      className="w-full mt-1.5 px-4 py-3 rounded-xl bg-obsidian-800 border border-white/10 focus:border-ember-500 outline-none text-white"
                    />
                  </div>
                )}

                <div>
                  <label className="text-xs text-zinc-400 uppercase">Email Address</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full mt-1.5 px-4 py-3 rounded-xl bg-obsidian-800 border border-white/10 focus:border-ember-500 outline-none text-white"
                  />
                </div>

                <div>
                  <label className="text-xs text-zinc-400 uppercase">Password</label>
                  <input
                    type="password"
                    required
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full mt-1.5 px-4 py-3 rounded-xl bg-obsidian-800 border border-white/10 focus:border-ember-500 outline-none text-white"
                  />
                </div>

                {error && <p className="text-sm text-red-400">{error}</p>}

                <button
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-ember-500 hover:bg-ember-400 text-white font-semibold transition shadow-[0_0_25px_rgba(255,85,0,0.35)]"
                >
                  {loading ? "Please wait..." : authMode === "signup" ? "Create Account" : "Sign In"}
                </button>
              </form>

              <p className="text-center text-sm text-zinc-400 mt-6">
                {authMode === "signup" ? "Already have an account?" : "New to EMBER.OS?"}{" "}
                <button
                  type="button"
                  onClick={() => setAuthMode(authMode === "signup" ? "login" : "signup")}
                  className="text-ember-400 font-semibold hover:underline"
                >
                  {authMode === "signup" ? "Sign In" : "Sign Up"}
                </button>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}