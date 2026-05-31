"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

import { navBrand, navItems } from "@/data/content";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState(navItems[0]?.id ?? "about");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 16);
  });

  useEffect(() => {
    const updateActive = () => {
      const current = navItems.reduce((match, item) => {
        const section = document.getElementById(item.id);

        if (!section) {
          return match;
        }

        const top = section.getBoundingClientRect().top;
        return top <= 140 ? item.id : match;
      }, navItems[0]?.id ?? "about");

      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });

    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        isScrolled
          ? "border-grid/80 bg-ink-950/80 shadow-blue"
          : "border-transparent bg-ink-950/20"
      }`}
    >
      <nav className="section-shell flex h-20 items-center justify-between">
        <a
          href={navBrand.href}
          className="font-mono text-2xl font-bold text-accent-green transition hover:text-text-primary"
          onClick={() => setIsOpen(false)}
        >
          {navBrand.label}
        </a>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`rounded-full px-4 py-2 font-mono text-sm transition ${
                active === item.id
                  ? "bg-accent-green/10 text-accent-green"
                  : "text-text-muted hover:bg-white/5 hover:text-text-primary"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          className="grid h-11 w-11 place-items-center rounded-full border border-grid bg-ink-850/70 text-text-primary md:hidden"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-0.5 rounded-full bg-current transition ${
                isOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 rounded-full bg-current transition ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 rounded-full bg-current transition ${
                isOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="border-t border-grid bg-ink-950/95 px-4 py-4 md:hidden"
        >
          <div className="mx-auto flex max-w-sm flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`rounded-lg px-4 py-3 font-mono text-sm transition ${
                  active === item.id
                    ? "border border-accent-green/40 bg-accent-green/10 text-accent-green"
                    : "border border-transparent text-text-muted hover:border-grid hover:text-text-primary"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}
