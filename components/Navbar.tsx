"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#pricing", label: "Pricing" },
];

export function Navbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  const backdropOpacity = useTransform(scrollY, [0, 80], [0.55, 0.92]);
  const borderOpacity = useTransform(scrollY, [0, 60], [0.06, 0.14]);
  const blurPx = useTransform(scrollY, [0, 100], [8, 18]);

  const background = useMotionTemplate`rgb(var(--surface) / ${backdropOpacity})`;
  const borderColor = useMotionTemplate`rgb(var(--border) / ${borderOpacity})`;
  const backdropFilter = useMotionTemplate`blur(${blurPx}px)`;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        style={{ backgroundColor: background, borderColor }}
        className="fixed inset-x-0 top-0 z-50 border-b will-change-[background-color]"
      >
        <motion.div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backdropFilter,
            WebkitBackdropFilter: backdropFilter,
          }}
          aria-hidden
        />
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.25rem] sm:px-6 lg:px-8">
          <Link
            href="/"
            className="font-semibold tracking-tight text-[rgb(var(--foreground))] transition-opacity hover:opacity-80"
          >
            Norden
          </Link>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm font-medium text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--foreground))]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--surface-elevated)/0.5)] text-[rgb(var(--foreground))] md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden
              >
                {open ? (
                  <path
                    strokeLinecap="round"
                    d="M6 6l12 12M18 6L6 18"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    d="M5 8h14M5 12h14M5 16h14"
                  />
                )}
              </svg>
            </button>

            {mounted && (
              <button
                type="button"
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--surface-elevated)/0.5)] text-xs font-mono text-[rgb(var(--muted))] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-105 hover:text-[rgb(var(--foreground))] hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--accent-cyan))]"
                aria-label="Toggle color theme"
              >
                {resolvedTheme === "dark" ? "☾" : "☀"}
              </button>
            )}

            <Link
              href="#cta"
              className="relative hidden h-10 items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 text-sm font-semibold text-white shadow-md transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform hover:scale-[1.03] hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:inline-flex sm:px-5"
            >
              <span className="relative z-10">Get your website</span>
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/15 to-white/0 opacity-0 transition-opacity duration-300 hover:opacity-100" />
            </Link>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-40 bg-[rgb(var(--background)/0.85)] backdrop-blur-md md:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 8, filter: "blur(6px)" }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="flex h-full flex-col items-center justify-center gap-8 px-6 pt-20"
            >
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.05 + i * 0.06,
                    duration: 0.35,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                >
                  <Link
                    href={l.href}
                    className="text-2xl font-semibold tracking-tight text-[rgb(var(--foreground))]"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.25,
                  duration: 0.35,
                  ease: [0.4, 0, 0.2, 1],
                }}
              >
                <Link
                  href="#cta"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 text-sm font-semibold text-white shadow-md"
                  onClick={() => setOpen(false)}
                >
                  Get your website
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
