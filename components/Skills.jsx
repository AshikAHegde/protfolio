"use client";

import { skillsSection } from "@/data/content";
import { hotTags, skills } from "@/data/skills";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const gridVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="bg-ink-950 py-24 sm:py-32">
      <div className="section-shell">
        <p className="font-mono text-sm text-accent-green">
          {skillsSection.kicker}
        </p>
        <h2 className="mt-3 text-[clamp(2.4rem,7vw,5rem)] font-bold leading-none text-text-primary">
          {skillsSection.title}
        </h2>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
          className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {skills.map((group) => (
            <motion.article
              key={group.category}
              variants={cardVariants}
              className="terminal-border rounded-lg p-6 transition hover:-translate-y-1 hover:border-accent-green/70 hover:shadow-glow"
            >
              <h3 className="font-mono text-lg font-bold text-text-primary">
                {group.category}
              </h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {group.items.map((skill) => {
                  const isHot = hotTags.includes(skill);

                  return (
                    <span
                      key={skill}
                      className={`rounded-full border px-3 py-1.5 font-mono text-xs ${
                        isHot
                          ? "border-accent-green/60 bg-accent-green/10 text-accent-green"
                          : "border-grid bg-ink-950/60 text-text-muted"
                      }`}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
