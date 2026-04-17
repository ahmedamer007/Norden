"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

import { easeInOut, fadeSlideUp, staggerContainer } from "@/lib/animations";

function HeroVisual() {
  return (
    <div className="relative aspect-square w-full max-w-[min(100%,420px)] overflow-hidden rounded-[28px] border border-[rgb(var(--border))] bg-[rgb(var(--surface-elevated))] shadow-card sm:max-w-md lg:max-w-none">
      <div className="pointer-events-none absolute inset-0 bg-mesh-dark opacity-90 dark:opacity-100" />
      <div className="pointer-events-none absolute -left-1/4 top-1/4 h-64 w-64 rounded-full bg-[rgb(var(--accent-lime)/0.2)] blur-3xl dark:bg-[rgb(var(--accent-lime)/0.25)]" />
      <div className="pointer-events-none absolute -right-8 bottom-0 h-56 w-56 rounded-full bg-[rgb(var(--accent-cyan)/0.2)] blur-3xl" />

      <svg
        className="absolute inset-0 h-full w-full opacity-[0.35] dark:opacity-40"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-[rgb(var(--border))]"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <motion.div
        className="absolute inset-[12%] flex items-center justify-center"
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: [0.4, 0, 0.2, 1],
        }}
        style={{ willChange: "transform" }}
      >
        <div className="relative h-48 w-48 sm:h-56 sm:w-56">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-300 via-white to-slate-400 opacity-90 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] ring-1 ring-black/10 dark:from-slate-700 dark:via-slate-900 dark:to-slate-800 dark:ring-white/10" />
          <div className="absolute inset-[18%] rounded-full border border-white/40 bg-gradient-to-tr from-cyan-400/30 to-emerald-400/20 backdrop-blur-sm dark:border-white/10" />
          <div className="absolute -right-2 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-500/40 to-blue-600/30 blur-md" />
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(from 180deg, rgb(var(--accent-cyan) / 0.35), transparent, rgb(var(--accent-lime) / 0.35), transparent)",
            }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.35]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-mesh-light opacity-70 dark:bg-mesh-dark dark:opacity-100" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:gap-14 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16 lg:px-8">
        <motion.div
          style={{ y, opacity }}
          className="will-change-transform"
        >
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="space-y-8"
          >
            <motion.p
              variants={fadeSlideUp}
              transition={easeInOut}
              className="inline-flex items-center rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--surface-elevated)/0.6)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[rgb(var(--accent-lime))] shadow-sm backdrop-blur-md sm:text-xs"
            >
              <span className="text-[rgb(var(--muted))]">[</span>
              <span className="px-1.5">Signal-grade craft</span>
              <span className="text-[rgb(var(--muted))]">]</span>
            </motion.p>

            <motion.h1
              variants={fadeSlideUp}
              transition={easeInOut}
              className="max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight text-[rgb(var(--foreground))] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]"
            >
              Digital architecture for the{" "}
              <span className="text-gradient">modern web</span>.
            </motion.h1>

            <motion.p
              variants={fadeSlideUp}
              transition={easeInOut}
              className="max-w-md text-base leading-relaxed text-[rgb(var(--muted))] sm:text-lg"
            >
              We ship luminous interfaces, ruthless performance budgets, and
              funnels that convert — without the agency bloat.
            </motion.p>

            <motion.div
              variants={fadeSlideUp}
              transition={easeInOut}
              className="flex flex-wrap gap-3 sm:gap-4"
            >
              <Link
                href="#cta"
                className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 text-sm font-semibold text-white shadow-md transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform hover:scale-[1.04] hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                Start your project
              </Link>
              <Link
                href="#portfolio"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--surface-elevated)/0.4)] px-6 text-sm font-semibold text-[rgb(var(--foreground))] backdrop-blur-md transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5 hover:border-[rgb(var(--accent-cyan)/0.35)] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--accent-cyan))]"
              >
                View our work
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: visualY }}
          className="relative flex justify-center lg:justify-end will-change-transform"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
