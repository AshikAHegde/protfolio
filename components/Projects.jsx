"use client";

import { projectsSection } from "@/data/content";
import { projects } from "@/data/projects";
import { motion } from "framer-motion";

const reveal = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const gridReveal = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="bg-ink-900 py-24 sm:py-32">
      <div className="section-shell">
        <p className="font-mono text-sm text-accent-green">
          {projectsSection.kicker}
        </p>
        <h2 className="mt-3 text-[clamp(2.4rem,7vw,5rem)] font-bold leading-none text-text-primary">
          {projectsSection.title}
        </h2>

        <motion.div
          variants={gridReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.16 }}
          className="mt-12 grid gap-5 lg:grid-cols-2"
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              variants={reveal}
              whileHover={{ y: -2, scale: 1.01 }}
              className="group relative overflow-hidden rounded-lg border border-grid bg-ink-850/80 p-6 transition-colors hover:border-accent-green/80"
            >
              <span className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-accent-green transition-transform duration-500 group-hover:scale-x-100" />
              <p className="font-mono text-sm text-text-muted">
                // {String(index + 1).padStart(3, "0")}
              </p>
              <h3 className="mt-5 text-2xl font-bold text-text-primary">
                {project.title}
              </h3>
              <p className="mt-4 min-h-24 text-base leading-7 text-text-muted">
                {project.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-accent-blue/25 bg-accent-blue/10 px-3 py-1.5 font-mono text-xs text-accent-blue"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex font-mono text-sm text-text-primary transition hover:text-accent-green"
              >
                {projectsSection.ctaLabel}
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
