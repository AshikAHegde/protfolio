"use client";

import { motion } from "framer-motion";

import { hero } from "@/data/content";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-ink-950 pt-28"
    >
      <div aria-hidden className="dot-grid absolute inset-0 opacity-80" />
      <div
        aria-hidden
        className="absolute right-[-18rem] top-[-16rem] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.24),transparent_64%)] blur-2xl"
      />
      <div
        aria-hidden
        className="absolute bottom-[-20rem] left-[-18rem] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(0,170,255,0.20),transparent_66%)] blur-2xl"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="section-shell relative z-10 py-20"
      >
        <motion.p
          variants={fadeUp}
          className="mb-6 font-mono text-sm text-accent-green sm:text-base"
        >
          {hero.kicker}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="max-w-5xl font-syne text-[clamp(3.8rem,13vw,9.2rem)] font-bold leading-[0.9] text-accent-green"
        >
          <span className="block">{hero.nameLines[0]}</span>
          <span className="block">{hero.nameLines[1]}</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-8 max-w-2xl text-[clamp(1.15rem,3vw,2rem)] leading-tight text-text-primary"
        >
          {hero.headline}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          {hero.ctas.map((cta) => {
            const classNameMap = {
              primary:
                "rounded-full border border-accent-green bg-accent-green px-6 py-3 font-mono text-sm font-bold text-ink-950 transition hover:-translate-y-1 hover:shadow-glow",
              secondary:
                "rounded-full border border-grid px-6 py-3 font-mono text-sm text-text-primary transition hover:-translate-y-1 hover:border-accent-green hover:text-accent-green",
              ghost:
                "rounded-full border border-grid px-6 py-3 font-mono text-sm text-text-primary transition hover:-translate-y-1 hover:border-accent-blue hover:text-accent-blue",
            };

            return (
              <a
                key={cta.label}
                href={cta.href}
                target={cta.external ? "_blank" : undefined}
                rel={cta.external ? "noopener noreferrer" : undefined}
                className={classNameMap[cta.variant]}
              >
                {cta.label}
              </a>
            );
          })}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-14 border-t border-grid pt-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="terminal-border rounded-lg p-5">
                <p className="font-mono text-2xl font-bold text-accent-green">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
