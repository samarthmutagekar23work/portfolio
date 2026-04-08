"use client";

import { motion } from "framer-motion";

const skillGroups = [
  {
    label: "Cloud Platforms",
    skills: ["AWS", "GCP"],
    icons: ["amazonwebservices", "googlecloud"],
  },
  {
    label: "DevOps Tools",
    skills: ["Docker", "Jenkins", "Ansible", "CI/CD"],
    icons: ["docker", "jenkins", "ansible", ""],
  },
  {
    label: "Infrastructure as Code",
    skills: ["Terraform"],
    icons: ["terraform"],
  },
  {
    label: "Scripting",
    skills: ["Python", "Bash"],
    icons: ["python", "bash"],
  },
  {
    label: "Operating Systems",
    skills: ["Linux (Ubuntu)", "Windows"],
    icons: ["linux", ""],
  },
  {
    label: "Version Control",
    skills: ["Git", "GitHub"],
    icons: ["git", "github"],
  },
];

const iconMap: Record<string, string> = {
  AWS: "amazonwebservices",
  GCP: "googlecloud",
  Docker: "docker",
  Jenkins: "jenkins",
  Ansible: "ansible",
  Terraform: "terraform",
  Python: "python",
  Bash: "bash",
  Linux: "linux",
  Git: "git",
  GitHub: "github",
};

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  show: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } 
  },
};

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="section-label mb-4">{"// about me"}</div>
            <h1 className="section-title h-blue" style={{ cursor: "default" }}>
              Obsessed with automating everything.
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{
              borderColor: "rgba(59,130,246,0.35)",
              boxShadow: "0 0 60px rgba(59,130,246,0.06)",
              transition: { duration: 0.3 },
            }}
            className="tech-stack-card"
          >
            <div className="tech-stack-header mb-8">
              <div className="section-label mb-2">{"// tech stack"}</div>
              <h2 className="text-2xl font-semibold mb-2" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                Everything I work with.
              </h2>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                Cloud · DevOps · Infra · Scripting · Systems · Version Control
              </p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="tech-stack-rows"
            >
              {skillGroups.map((group) => (
                <motion.div
                  key={group.label}
                  variants={rowVariants}
                  className="tech-stack-row"
                >
                  <span className="tech-stack-label">{group.label}</span>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        className="tech-pill"
                        whileHover={{
                          y: -3,
                          borderColor: "rgba(59,130,246,0.5)",
                          color: "#3b82f6",
                          backgroundColor: "rgba(59,130,246,0.06)",
                          transition: { duration: 0.18 },
                        }}
                        whileTap={{ scale: 0.96 }}
                      >
                        {iconMap[skill.split(" ")[0]] && (
                          <img
                            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${iconMap[skill.split(" ")[0]]}/${iconMap[skill.split(" ")[0]]}-original.svg`}
                            alt={skill}
                            className="w-4 h-4"
                          />
                        )}
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: "var(--secondary)" }}>
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="max-w-3xl">
            <motion.p 
              className="text-[17px] leading-relaxed mb-6"
              style={{ color: "var(--muted-foreground)" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              I got into tech curious about how systems actually run — not just how to use them. 
              That curiosity led me deep into Linux internals, shell scripting, and the full 
              DevOps ecosystem. I enjoy making processes repeatable, reliable, and fast.
            </motion.p>

            <motion.p 
              className="text-[17px] leading-relaxed"
              style={{ color: "var(--muted-foreground)" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 }}
            >
              Currently pursuing MCA at KLS Gogte Institute of Technology, Belgaum, building on 
              a BCA foundation (CGPA 7.94). I spend my time with AWS, Ansible, Docker, Terraform, 
              Jenkins, and Bash — and I care about work where truly understanding the system 
              is the only way to get it right.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-label mb-4">{"// education"}</div>
            <h2 className="section-title mb-8">Where I&apos;ve learned.</h2>
          </motion.div>

          <div className="space-y-4 max-w-3xl">
            <motion.div
              className="education-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.01, borderColor: "var(--border-hover)" }}
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h3 
                    className="text-[17px] font-medium mb-1 h-blue" 
                    style={{ cursor: "default", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                  >
                    BCA — Bachelor of Computer Applications
                  </h3>
                  <p className="text-muted text-sm">KLS Gogte College of Commerce · Belgaum · 2021–2024</p>
                  <p className="text-muted text-sm mt-1">CGPA: 7.94</p>
                </div>
                <span className="font-mono text-sm" style={{ color: "#22c55e" }}>Completed ✓</span>
              </div>
            </motion.div>

            <motion.div
              className="education-card"
              style={{ borderColor: "rgba(34, 197, 94, 0.3)" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ scale: 1.01, borderColor: "var(--border-hover)" }}
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h3 
                    className="text-[17px] font-medium mb-1 h-blue" 
                    style={{ cursor: "default", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                  >
                    MCA — Master of Computer Applications
                  </h3>
                  <p className="text-muted text-sm">KLS Gogte Institute of Technology · Belgaum · 2024–2026</p>
                  <p className="text-muted text-xs mt-2">Coursework: Cloud Computing · Operating Systems · Computer Networks · Software Engineering</p>
                </div>
                <span className="active-badge whitespace-nowrap">
                  <span className="active-dot" />
                  Currently Pursuing
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: "var(--secondary)" }}>
        <div className="max-w-[1100px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-label mb-4">{"// leadership"}</div>
          </motion.div>

          <motion.div
            className="large-card max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -4, borderColor: "var(--blue)" }}
          >
            <h3 
              className="text-[17px] font-medium mb-1 h-blue" 
              style={{ cursor: "default", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Head Coordinator — Designing Events
            </h3>
            <p className="text-muted text-sm mb-3">KLS Gogte Institute of Technology</p>
            <p className="text-muted-foreground text-[15px] leading-relaxed">
              Led and organized national-level technical events &apos;Magnum&apos; and &apos;Evogen&apos;. 
              Coordinated cross-functional teams, managed planning and execution.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 pb-32">
        <div className="max-w-[1100px] mx-auto px-6">
          <motion.div
            className="interests-card text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ borderColor: "var(--blue)" }}
          >
            <p className="text-[17px] mb-2 h-blue" style={{ cursor: "default" }}>DevOps & Cloud Computing</p>
            <p className="text-muted text-sm">Infrastructure · Automation · Scalable Systems · Cloud Native Architecture</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
