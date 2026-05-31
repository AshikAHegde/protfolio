"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { codingProfiles } from "@/data/content";

export default function CodingProfiles() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.35 });
  const [leetcodeCount, setLeetcodeCount] = useState(0);
  const countTarget =
    codingProfiles.items.find((profile) => profile.countTo)?.countTo ?? 0;

  useEffect(() => {
    if (!isInView) {
      return undefined;
    }

    let frameId;
    const duration = 1400;
    const start = performance.now();

    const tick = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setLeetcodeCount(Math.round(eased * countTarget));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView]);

  return (
    <section ref={sectionRef} id="profiles" className="bg-ink-950 py-24 sm:py-32">
      <div className="section-shell">
        <p className="font-mono text-sm text-accent-green">
          {codingProfiles.kicker}
        </p>
        <h2 className="mt-3 text-[clamp(2.4rem,7vw,5rem)] font-bold leading-none text-text-primary">
          {codingProfiles.title}
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {codingProfiles.items.map((profile, index) => (
            <motion.a
              key={profile.name}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="terminal-border rounded-lg p-6 transition hover:border-accent-green/75 hover:shadow-glow"
            >
              <p className="font-mono text-sm text-text-muted">{profile.name}</p>
              <p className="mt-5 font-mono text-4xl font-bold text-accent-green">
                {profile.countTo
                  ? `${leetcodeCount}${profile.suffix ?? ""}`
                  : profile.value}
              </p>
              <p className="mt-2 text-sm text-text-muted">{profile.sub}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
