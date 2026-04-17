"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { fadeSlideUpReduced, staggerContainer, viewportOnce } from "@/lib/animations";

import { ProjectCard, type Project } from "./ProjectCard";

const projects: Project[] = [
  {
    title: "Apex Treasury",
    tags: "Fintech · Dashboard · Real-time",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    alt: "Abstract analytics dashboard visualization",
  },
  {
    title: "Lumina Atelier",
    tags: "Creative · Portfolio · Motion",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    alt: "Minimal 3D shapes and lighting",
  },
  {
    title: "Vector Clinic",
    tags: "Health · Booking · A11y",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    alt: "Clean medical interface concept",
  },
  {
    title: "Nebula Markets",
    tags: "Web3 · Data viz · Dark UI",
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1200&q=80",
    alt: "Futuristic digital network",
  },
];

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="scroll-mt-24 border-t border-[rgb(var(--border))] bg-[rgb(var(--surface)/0.25)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mb-12 flex flex-col justify-between gap-6 sm:mb-14 sm:flex-row sm:items-end lg:mb-16"
        >
          <div>
            <motion.p
              variants={fadeSlideUpReduced}
              className="font-mono text-xs uppercase tracking-[0.2em] text-[rgb(var(--muted))]"
            >
              Case files
            </motion.p>
            <motion.h2
              variants={fadeSlideUpReduced}
              className="mt-2 text-3xl font-semibold tracking-tight text-[rgb(var(--foreground))] sm:text-4xl"
            >
              Selected works
            </motion.h2>
          </div>
          <motion.div variants={fadeSlideUpReduced}>
            <Link
              href="#cta"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[rgb(var(--accent-cyan))] transition-[gap,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:gap-3 hover:opacity-90"
            >
              Start a project
              <span aria-hidden>→</span>
            </Link>
          </motion.div>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
