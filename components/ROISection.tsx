"use client";

import { motion } from "framer-motion";

import { fadeSlideUpReduced, staggerContainer, viewportOnce } from "@/lib/animations";

import { MatrixRain } from "./MatrixRain";

const bullets = [
  {
    title: "Lighthouse-grade speed",
    body: "Predictable LCP, tuned fonts, and image pipelines that stay fast after launch.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Security-minded delivery",
    body: "Sane headers, secret hygiene, and reviewable deploy paths — boring in the best way.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V7l8-4z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "DevOps you can trace",
    body: "Preview environments, automated checks, and observability hooks for real traffic.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 19h16M5 15l4-4 4 4 6-8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function ROISection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgb(var(--background))] via-transparent to-[rgb(var(--background))]" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:gap-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-8"
        >
          <motion.h2
            variants={fadeSlideUpReduced}
            className="text-3xl font-semibold tracking-tight text-[rgb(var(--foreground))] sm:text-4xl lg:text-[2.5rem] lg:leading-tight"
          >
            Engineered for{" "}
            <span className="text-[rgb(var(--accent-lime))]">absolute speed</span>
          </motion.h2>
          <motion.p
            variants={fadeSlideUpReduced}
            className="max-w-md text-[rgb(var(--muted))] sm:text-lg"
          >
            Performance is a conversion layer. We design systems that stay quick
            when content, campaigns, and code churn.
          </motion.p>
          <ul className="space-y-5">
            {bullets.map((b) => (
              <motion.li
                key={b.title}
                variants={fadeSlideUpReduced}
                className="flex gap-4"
              >
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface-elevated)/0.6)] text-[rgb(var(--accent-lime))]">
                  {b.icon}
                </span>
                <div>
                  <p className="font-semibold text-[rgb(var(--foreground))]">
                    {b.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[rgb(var(--muted))]">
                    {b.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={viewportOnce}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#050507] shadow-card will-change-transform"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--accent-lime)/0.12)] via-transparent to-[rgb(var(--accent-cyan)/0.15)]" />
          <MatrixRain />
          <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/5" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/35 px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-[rgb(var(--accent-lime))] backdrop-blur-md sm:text-[11px]">
            <span>live trace</span>
            <span className="text-[rgb(var(--accent-cyan))]">ok · p95 ↓</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
