"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { fadeSlideUpReduced, viewportOnce } from "@/lib/animations";

export type Project = {
  title: string;
  tags: string;
  image: string;
  alt: string;
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      variants={fadeSlideUpReduced}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="group relative overflow-hidden rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--surface-elevated)/0.5)] shadow-sm backdrop-blur-md transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform hover:-translate-y-2 hover:shadow-glow"
    >
      <div className="relative aspect-[16/11] overflow-hidden">
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80 dark:from-black/70" />
        <motion.div
          className="absolute inset-0 flex items-end justify-start bg-[rgb(var(--accent-cyan)/0.08)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          initial={false}
        />
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
          <h3 className="text-lg font-semibold text-white drop-shadow-sm sm:text-xl">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75 sm:text-[11px]">
            {project.tags}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
