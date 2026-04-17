"use client";

import { motion } from "framer-motion";

import { fadeSlideUpReduced, staggerContainer, viewportOnce } from "@/lib/animations";

import { ServiceCard } from "./ServiceCard";

const services = [
  {
    label: "design",
    title: "Product & web design",
    description:
      "Systems-first UI, motion logic, and brand-native dark/light modes that feel inevitable.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3L4 9v12h16V9l-8-6z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9 21V12h6v9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "engineering",
    title: "Frontend architecture",
    description:
      "Next.js, strict typing, edge-ready builds, and observability hooks from day one.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M8 9l4-4 4 4M12 5v14"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 15h16"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "growth",
    title: "SEO & performance",
    description:
      "Core Web Vitals as a product feature — structured data, content velocity, and clean IA.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 19V5M4 19h16M8 15l3-3 3 2 4-5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "commerce",
    title: "E‑commerce & subscriptions",
    description:
      "High-trust checkout flows, modular catalogues, and analytics that leadership actually reads.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M6 6h15l-1.5 9h-12L6 6z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="20" r="1" fill="currentColor" />
        <circle cx="18" cy="20" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "reliability",
    title: "Design systems & ops",
    description:
      "Tokens, documentation, and release trains so your product team moves fast without breaking glass.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3v4M12 17v4M4.2 7.8l2.9 2.9M16.9 13.3l2.9 2.9M3 12h4M17 12h4M4.2 16.2l2.9-2.9M16.9 10.7l2.9-2.9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 border-t border-[rgb(var(--border))] bg-[rgb(var(--surface)/0.35)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mb-12 max-w-2xl sm:mb-14 lg:mb-16"
        >
          <motion.div
            variants={fadeSlideUpReduced}
            className="mb-4 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-[rgb(var(--accent-lime))]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
              Capabilities
            </span>
          </motion.div>
          <motion.h2
            variants={fadeSlideUpReduced}
            className="text-3xl font-semibold tracking-tight text-[rgb(var(--foreground))] sm:text-4xl"
          >
            Core competencies
          </motion.h2>
          <motion.p
            variants={fadeSlideUpReduced}
            className="mt-4 max-w-xl text-[rgb(var(--muted))] sm:text-lg"
          >
            A focused stack for teams that want velocity without sacrificing
            taste — from zero to launch, and the iterations after.
          </motion.p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
          <motion.a
            href="#cta"
            variants={fadeSlideUpReduced}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="group flex flex-col justify-between rounded-3xl border border-dashed border-[rgb(var(--border))] bg-[rgb(var(--surface-elevated)/0.35)] p-6 backdrop-blur-md transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:border-[rgb(var(--accent-cyan)/0.4)] hover:shadow-glow sm:p-7"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[rgb(var(--accent-cyan))]">
                bespoke
              </p>
              <h3 className="mt-3 text-lg font-semibold text-[rgb(var(--foreground))]">
                Something custom?
              </h3>
              <p className="mt-2 text-sm text-[rgb(var(--muted))]">
                Fractional team, audit, or rescue sprint — tell us the shape of
                the problem.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[rgb(var(--foreground))]">
              Let&apos;s talk
              <span className="transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-1">
                →
              </span>
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
