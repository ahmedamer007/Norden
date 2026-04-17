"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { fadeSlideUpReduced, staggerContainer, viewportOnce } from "@/lib/animations";

export function CTASection() {
  return (
    <section
      id="cta"
      className="scroll-mt-24 pb-20 sm:pb-24 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[32px] border border-[rgb(var(--border))] bg-gradient-to-br from-[rgb(var(--surface-elevated))] via-[rgb(var(--surface))] to-[rgb(var(--surface-elevated))] px-6 py-14 text-center shadow-card sm:px-10 sm:py-16 lg:py-20 dark:from-[rgb(var(--surface))] dark:via-[rgb(var(--surface-elevated))] dark:to-[rgb(var(--surface))]"
        >
          <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[rgb(var(--accent-cyan)/0.15)] blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-[rgb(var(--accent-lime)/0.12)] blur-3xl" />

          <motion.h2
            variants={fadeSlideUpReduced}
            className="relative mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-[rgb(var(--foreground))] sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Ready to build the{" "}
            <span className="text-gradient">future?</span>
          </motion.h2>
          <motion.p
            variants={fadeSlideUpReduced}
            className="relative mx-auto mt-4 max-w-lg text-[rgb(var(--muted))] sm:text-lg"
          >
            Share the mission, the timeline, and the metric that matters. We&apos;ll
            respond with a crisp plan — not a generic deck.
          </motion.p>
          <motion.div variants={fadeSlideUpReduced} className="relative mt-8">
            <Link
              href="mailto:hello@norden.digital"
              className="inline-flex min-h-[52px] min-w-[200px] items-center justify-center rounded-full bg-gradient-to-r from-[rgb(var(--accent-lime))] to-emerald-400 px-8 text-sm font-semibold text-slate-950 shadow-md transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform hover:scale-[1.04] hover:shadow-glow-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--accent-lime))] dark:text-slate-950"
            >
              Get started now
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
