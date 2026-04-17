"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { fadeSlideUpReduced, staggerContainer, viewportOnce } from "@/lib/animations";

const tiers = [
  {
    name: "Starter",
    price: "$4,800",
    blurb: "Launch a credible marketing site with room to grow.",
    features: [
      "1–3 tailored templates",
      "CMS wiring & handoff",
      "Performance pass & basic SEO",
    ],
    cta: "Book starter",
    featured: false,
  },
  {
    name: "Growth",
    price: "$12,500",
    blurb: "For teams shipping campaigns, content, and experiments weekly.",
    features: [
      "Productized design system",
      "Next.js app router architecture",
      "Analytics + event schema",
      "30-day refinement window",
    ],
    cta: "Choose growth",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    blurb: "Embedded squad, compliance constraints, multi-brand scale.",
    features: [
      "Roadmap & stakeholder rhythm",
      "Security review alignment",
      "SLA-backed iterations",
    ],
    cta: "Request scope",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="scroll-mt-24 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-14 lg:mb-16"
        >
          <motion.p
            variants={fadeSlideUpReduced}
            className="font-mono text-xs uppercase tracking-[0.2em] text-[rgb(var(--muted))]"
          >
            Transparent tiers
          </motion.p>
          <motion.h2
            variants={fadeSlideUpReduced}
            className="mt-3 text-3xl font-semibold tracking-tight text-[rgb(var(--foreground))] sm:text-4xl"
          >
            Investment that matches{" "}
            <span className="text-gradient-subtle">your velocity</span>
          </motion.h2>
          <motion.p
            variants={fadeSlideUpReduced}
            className="mt-4 text-[rgb(var(--muted))] sm:text-lg"
          >
            Clear scopes, no ghost invoices — pick a lane and we&apos;ll adapt
            the detail in discovery.
          </motion.p>
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {tiers.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeSlideUpReduced}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className={`relative flex flex-col rounded-3xl border p-6 backdrop-blur-md transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] sm:p-7 ${
                t.featured
                  ? "border-[rgb(var(--accent-lime)/0.45)] bg-[rgb(var(--surface-elevated)/0.75)] shadow-glow-lime lg:-translate-y-1 lg:scale-[1.02]"
                  : "border-[rgb(var(--border))] bg-[rgb(var(--surface-elevated)/0.45)] hover:-translate-y-1 hover:shadow-card"
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-[rgb(var(--accent-lime)/0.4)] bg-[rgb(var(--surface))] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[rgb(var(--accent-lime))] shadow-sm">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-[rgb(var(--foreground))]">
                {t.name}
              </h3>
              <p className="mt-2 text-sm text-[rgb(var(--muted))]">{t.blurb}</p>
              <p className="mt-6 text-3xl font-semibold tracking-tight text-[rgb(var(--foreground))]">
                {t.price}
                {t.price !== "Custom" && (
                  <span className="text-base font-normal text-[rgb(var(--muted))]">
                    {" "}
                    / project
                  </span>
                )}
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm text-[rgb(var(--muted))]">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span
                      className="mt-0.5 text-[rgb(var(--accent-lime))]"
                      aria-hidden
                    >
                      ✓
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="#cta"
                className={`mt-8 inline-flex h-11 items-center justify-center rounded-full text-sm font-semibold transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  t.featured
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md hover:shadow-glow focus-visible:outline-cyan-400"
                    : "border border-[rgb(var(--border))] bg-[rgb(var(--surface)/0.6)] text-[rgb(var(--foreground))] hover:border-[rgb(var(--accent-cyan)/0.35)] focus-visible:outline-[rgb(var(--accent-cyan))]"
                }`}
              >
                {t.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
