"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { LogsAnimation } from "@/components/LogsAnimation";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useHireMe } from "@/components/HireMeContext";

const taglines = [
  "Code, build, deploy, repeat",
  "Automation at the core",
  "Resilient systems, scalable solutions",
  "DevOps mindset in action",
  "AWS · Docker · Ansible · Terraform · Jenkins",
];

const skillGroups = [
  {
    label: "Cloud Platforms",
    skills: ["AWS", "Google Cloud Platform"],
  },
  {
    label: "DevOps Tools",
    skills: ["Docker", "Jenkins", "Ansible", "CI/CD"],
  },
  {
    label: "Infrastructure",
    skills: ["Terraform"],
  },
  {
    label: "Scripting",
    skills: ["Python", "Bash"],
  },
  {
    label: "Operating Systems",
    skills: ["Linux (Ubuntu)", "Windows"],
  },
  {
    label: "Version Control",
    skills: ["Git", "GitHub"],
  },
];

const heroWords = [
  { text: "hi i am", size: "small" },
  { text: "samarth", size: "large" },
  { text: "mutagekar", size: "large" },
];

export default function Home() {
  const { scrollY } = useScroll();
  const scrollIndicatorOpacity = useTransform(scrollY, [0, 60], [1, 0]);
  const { openModal } = useHireMe();

  return (
    <div className="min-h-screen relative">
      <div className="grid-overlay" />

      <section className="min-h-screen flex items-center pt-14 relative z-10">
        <div className="max-w-[1100px] mx-auto px-6 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.07, delayChildren: 0.2 },
                  },
                }}
              >
                <motion.div variants={{ 
                  hidden: { opacity: 0, y: 20 }, 
                  visible: { opacity: 1, y: 0 } 
                }} className="hero-tag mb-6">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Available · DevOps & Cloud · 2026
                </motion.div>

                <div className="mb-6">
                  {heroWords.map((word, index) => (
                    <motion.span
                      key={index}
                      variants={{
                        hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
                        visible: { 
                          opacity: 1, 
                          y: 0, 
                          filter: "blur(0px)",
                          transition: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }
                        }
                      }}
                      className={`block h-blue ${word.size === "small" ? "hero-heading hero-heading-small" : "hero-heading hero-heading-large"}`}
                      whileHover={{ color: "#3b82f6", y: -4 }}
                      style={{ cursor: "default" }}
                    >
                      {word.text}
                    </motion.span>
                  ))}
                </div>

                <div style={{ overflow: "hidden", whiteSpace: "nowrap", marginBottom: "32px" }}>
                  <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                    style={{ display: "inline-flex", gap: "3rem" }}
                  >
                    {[...taglines, ...taglines].map((item, index) => (
                      <span
                        key={index}
                        className="font-mono text-[14px] text-muted h-blue"
                        style={{ cursor: "default" }}
                      >
                        {item}
                      </span>
                    ))}
                  </motion.div>
                </div>

                <motion.div
                  className="flex flex-wrap gap-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link href="/projects" className="btn-primary">
                      See my projects →
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link href="/about" className="btn-ghost">
                      About me
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link href="/connect" className="btn-outline">
                      $ connect
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>

            <div className="lg:pt-20">
              <LogsAnimation />
            </div>
          </div>
        </div>

        <motion.div
          className="scroll-indicator"
          style={{ opacity: scrollIndicatorOpacity }}
        >
          <span className="scroll-indicator-bounce">↓</span>
          <span>scroll</span>
        </motion.div>
      </section>

      <section className="py-20 relative z-10">
        <div className="max-w-[1100px] mx-auto px-6">
          <ScrollReveal>
            <div className="section-label mb-4">{"// stack"}</div>
          </ScrollReveal>

          <ScrollReveal>
            <h2 className="section-title mb-8 h-blue" style={{ cursor: "default" }}>
              Tools I work with.
            </h2>
          </ScrollReveal>

          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-6">
              {skillGroups.map((group, index) => (
                <motion.div
                  key={group.label}
                  className="education-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.55, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                  whileHover={{ y: -4, borderColor: "var(--border-hover)" }}
                >
                  <h3 className="font-mono text-[10px] text-muted tracking-[0.15em] uppercase mb-4">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 relative z-10">
        <div className="max-w-[1100px] mx-auto px-6">
          <ScrollReveal>
            <motion.div
              className="large-card text-center"
              whileHover={{ y: -4, borderColor: "var(--blue)" }}
            >
              <h2 className="section-title mb-4 h-blue" style={{ cursor: "default" }}>
                Interested in working together?
              </h2>
              <p className="section-sub mx-auto mb-6">
                I&apos;m open to DevOps, Cloud, and infrastructure roles. Let&apos;s discuss how I can help your team.
              </p>
              <motion.button
                onClick={openModal}
                className="btn-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Get in touch →
              </motion.button>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
