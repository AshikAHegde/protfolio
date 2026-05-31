"use client";

import { motion } from "framer-motion";

import { contact } from "@/data/content";

export default function Contact() {
  return (
    <section id="contact" className="bg-ink-900 py-24 sm:py-32">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl rounded-lg border border-grid bg-ink-850/80 p-6 text-center shadow-blue sm:p-10"
        >
          <p className="font-mono text-sm text-accent-green">
            {contact.kicker}
          </p>
          <h2 className="mt-3 text-[clamp(2.4rem,7vw,4.5rem)] font-bold leading-none text-text-primary">
            {contact.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-text-muted">
            {contact.body}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {contact.links.map((link) => {
              const isEmail = link.href.startsWith("mailto:");

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  className="rounded-full border border-grid px-5 py-3 font-mono text-sm text-text-primary transition hover:-translate-y-1 hover:border-accent-green hover:text-accent-green"
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
