"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flame, Sparkles, ShieldCheck, Sliders, Layers } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const WORKFLOW_CARDS = [
  {
    step: "01",
    tag: "PRE-LOADED CATALOG",
    title: "Instant Staple Library",
    desc: "Paneer, Roti, Rice, Dal, Chicken Breast, Eggs, Oats, and Whey are pre-loaded with verified calories, protein, carbs, and fats.",
    metric: "15+ Verified Indian & Fitness Staples",
    icon: Layers,
    // Replace with transparent PNG cutouts in /public/workflow/ for crisp 3D pop-out
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=85",
  },
  {
    step: "02",
    tag: "PRIVATE VAULT",
    title: "Personal Food List",
    desc: "Eating homemade Besan Chilla or a custom shake? Save its macros once—it merges privately into your personal catalog forever.",
    metric: "100% Private Per User Account",
    icon: Sparkles,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=85",
  },
  {
    step: "03",
    tag: "PRECISION SCALING",
    title: "Multiplier Portion Engine",
    desc: "Had 3 Rotis or 1.5 bowls of Rice? Select the item, dial your exact multiplier, and watch your daily macro rings calculate live.",
    metric: "0.25x Granular Portion Control",
    icon: Sliders,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=85",
  },
  {
    step: "04",
    tag: "ISOLATED CLOUD SYNC",
    title: "Multi-User Isolation",
    desc: "Your daily intake history, custom recipes, and macro goals are securely isolated per account in MongoDB with instant retrieval.",
    metric: "Zero-Latency Daily Date Logs",
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=85",
  },
];

export default function WorkflowHorizontalSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 64);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          // 2.6x scroll distance prevents a single swipe from skipping through all cards
          end: () => `+=${Math.abs(getScrollAmount()) * 1.6}`,
          pin: true,
          scrub: 1.8, // Heavy, buttery damping synced with Lenis
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      // Subtle 3D parallax float on each card's pop-out image as it travels horizontally
      gsap.utils.toArray<HTMLElement>(".card-3d-pop").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18, rotate: -6, scale: 0.92 },
          {
            y: -14,
            rotate: 6,
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="nutrition"
      className="relative h-screen w-full bg-[#090706] text-white overflow-hidden flex flex-col justify-center border-y border-white/[0.06] select-none"
    >
      {/* Subtle Vertical Architectural Grid Lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px)",
          backgroundSize: "180px 100%",
        }}
      />

      {/* Ambient Ember Glow */}
      <div className="absolute left-[22%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#FF5A1F]/12 blur-[150px] pointer-events-none" />

      {/* Horizontal Track */}
      <div
        ref={trackRef}
        className="relative z-10 flex items-center gap-8 sm:gap-12 px-6 sm:px-14 lg:px-24 pt-12 will-change-transform"
      >
        {/* INTRO HEADER BLOCK */}
        <div className="w-[86vw] sm:w-[440px] lg:w-[480px] shrink-0 pr-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C130E] border border-[#FF5A1F]/30 text-[#FF7A45] text-xs font-mono uppercase tracking-widest mb-5">
            <Flame className="w-3.5 h-3.5 text-[#FF5A1F] fill-[#FF5A1F]" />
            01 / WORKFLOW
          </div>

          <h3 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.02]">
            BUILT FOR <span className="text-[#FF5A1F]">SPEED</span> &amp; PRECISION.
          </h3>

          <p className="text-zinc-400 mt-5 text-base sm:text-lg leading-relaxed">
            Scroll steadily through the pipeline—from instant staple selection to live daily macro intelligence.
          </p>

          {/* Scroll Progress Bar */}
          <div className="mt-8 max-w-xs">
            <div className="flex justify-between text-[11px] font-mono text-zinc-500 mb-2">
              <span>PIPELINE PROGRESS</span>
              <span className="text-[#FF7A45]">SCROLL →</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                ref={progressBarRef}
                className="w-full h-full bg-gradient-to-r from-[#FF5A1F] to-[#FF9466] origin-left scale-x-0"
              />
            </div>
          </div>
        </div>

        {/* 3D POP-OUT CARDS */}
        {WORKFLOW_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.step}
              className="group relative w-[84vw] sm:w-[390px] lg:w-[420px] h-[440px] sm:h-[470px] shrink-0 pt-12 [perspective:1200px]"
            >
              {/* 3D FLOATING IMAGE BREAKING OUTSIDE TOP-RIGHT BORDER */}
              <div className="card-3d-pop absolute -top-4 right-4 sm:right-6 z-30 w-36 h-36 sm:w-44 sm:h-44 pointer-events-none transition-transform duration-500 ease-out group-hover:-translate-y-4 group-hover:scale-110 group-hover:rotate-3">
                {/* Warm Ember Backlight behind 3D cutout */}
                <div className="absolute inset-4 rounded-full bg-[#FF5A1F]/35 blur-2xl group-hover:bg-[#FF5A1F]/55 transition-colors" />
                <img
                  src={card.image}
                  alt={card.title}
                  className="relative z-10 w-full h-full object-cover rounded-full border-2 border-[#FF5A1F]/40 shadow-[0_25px_45px_rgba(0,0,0,0.85)]"
                />
              </div>

              {/* MAIN GLASS CARD CONTAINER */}
              <div className="relative z-20 w-full h-full rounded-[32px] bg-gradient-to-b from-[#1A1412]/95 to-[#100D0C]/95 backdrop-blur-xl border border-white/[0.08] group-hover:border-[#FF5A1F]/50 p-7 sm:p-9 flex flex-col justify-between shadow-[0_28px_60px_rgba(0,0,0,0.75)] transition-all duration-500 group-hover:-translate-y-1.5 overflow-hidden">
                {/* Subtle Inner Top-Right Radial Glow */}
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#FF5A1F]/15 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none" />

                {/* Top Row: Step Number + Tag */}
                <div>
                  <span className="text-5xl sm:text-6xl font-black tracking-tighter text-white/[0.08] group-hover:text-[#FF5A1F]/30 transition-colors">
                    {card.step}
                  </span>

                  <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] font-bold tracking-widest uppercase text-[#FF8552]">
                    <Icon className="w-3 h-3" />
                    {card.tag}
                  </div>
                </div>

                {/* Bottom Row: Title, Description & Metric Footer */}
                <div>
                  <h4 className="text-2xl sm:text-[26px] font-bold text-white tracking-tight group-hover:text-[#FF8552] transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-zinc-400 text-sm sm:text-[15px] leading-relaxed mt-3">
                    {card.desc}
                  </p>

                  <div className="mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs">
                    <span className="text-zinc-500 font-medium">{card.metric}</span>
                    <span className="w-2 h-2 rounded-full bg-[#FF5A1F] shadow-[0_0_10px_#FF5A1F]" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}