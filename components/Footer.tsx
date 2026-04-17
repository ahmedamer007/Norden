"use client";

import Link from "next/link";

const social = [
  { href: "mailto:hello@norden.digital", label: "Contact" },
  { href: "https://twitter.com", label: "Twitter" },
  { href: "https://github.com", label: "GitHub" },
  { href: "https://linkedin.com", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="border-t border-[rgb(var(--border))] bg-[rgb(var(--surface)/0.4)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-14 lg:px-8">
        <div>
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-[rgb(var(--foreground))]"
          >
            Norden
          </Link>
          <p className="mt-2 max-w-xs text-sm text-[rgb(var(--muted))]">
            Digital architecture for teams that care how the web feels under
            load.
          </p>
        </div>
        <nav aria-label="Social">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {social.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="text-sm text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--foreground))]"
                  rel="noopener noreferrer"
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-[rgb(var(--border))]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-[rgb(var(--muted))] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Norden Digital. All rights reserved.</p>
          <p className="font-mono text-[10px] uppercase tracking-wider">
            Built for performance
          </p>
        </div>
      </div>
    </footer>
  );
}
