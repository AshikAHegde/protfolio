"use client";

import { motion } from "framer-motion";

import { about } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="bg-ink-900 py-24 sm:py-32">
      <div className="section-shell">
        <p className="font-mono text-sm text-accent-green">{about.kicker}</p>
        <h2 className="mt-3 text-[clamp(2.4rem,7vw,5rem)] font-bold leading-none text-text-primary">
          {about.title}
        </h2>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
          <motion.div
            initial={{ opacity: 0, x: -42 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="terminal-border rounded-lg p-6 sm:p-8"
          >
            <p className="text-lg leading-8 text-text-primary">{about.body}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 42 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="terminal-border rounded-lg p-6 sm:p-8"
          >
            <ul className="space-y-5">
              {about.info.map((item) => (
                <li key={item.label} className="grid gap-1">
                  <p className="font-mono text-sm text-text-muted">
                    <span className="text-accent-green">&gt;</span> {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={
                        item.href.startsWith("mailto:")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="break-words text-text-primary transition hover:text-accent-green"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="break-words text-text-primary">{item.value}</p>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
