"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { useRef } from "react";

import { fadeSlideUpReduced, viewportOnce } from "@/lib/animations";

type ServiceCardProps = {
  icon: ReactNode;
  label: string;
  title: string;
  description: string;
  className?: string;
};

export function ServiceCard({
  icon,
  label,
  title,
  description,
  className = "",
}: ServiceCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), {
    stiffness: 260,
    damping: 22,
  });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    mx.set(px);
    my.set(py);
  }

  function handleLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div className={`[perspective:1400px] ${className}`}>
      <motion.article
        ref={ref}
        variants={fadeSlideUpReduced}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
        className="group relative overflow-hidden rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--surface-elevated)/0.55)] p-6 shadow-sm backdrop-blur-md transition-shadow duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:shadow-glow-lime sm:p-7"
      >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgb(var(--accent-lime)/0.55)] to-transparent opacity-80" />
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface)/0.8)] text-[rgb(var(--accent-lime))] shadow-inner">
          {icon}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-[rgb(var(--accent-lime))]">
          {label}
        </span>
      </div>
      <h3 className="text-lg font-semibold tracking-tight text-[rgb(var(--foreground))]">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--muted))]">
        {description}
      </p>
      <div className="pointer-events-none absolute -right-6 bottom-[-20%] h-40 w-40 rounded-full bg-[rgb(var(--accent-cyan)/0.06)] blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
    </motion.article>
    </div>
  );
}
