"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ExternalLink } from "lucide-react";

const GitHubIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const projects = [
  {
    badge: "01 · CI/CD",
    status: undefined,
    title: "Automated CI/CD Pipeline on AWS — Jenkins & Docker",
    icons: ["github", "docker", "aws", "jenkins"],
    description: "Designed and implemented a full CI/CD pipeline using Jenkins on AWS EC2. GitHub webhooks trigger automated builds on every code push. Applications are containerized via Docker for consistent, reproducible deployments across environments. Build status notifications configured through Mailtrap. Built to demonstrate automation pipelines, DevOps workflows, and modern deployment.",
    tags: ["Jenkins", "Docker", "AWS EC2", "GitHub Webhooks", "CI/CD", "Mailtrap"],
  },
  {
    badge: "02 · Cloud",
    status: undefined,
    title: "AWS Cloud Infrastructure Deployment",
    icons: ["aws"],
    description: "Deployed and managed production-grade applications on AWS cloud. Launched and configured EC2 instances, implemented IAM roles with least-privilege access, configured security groups, and used S3 for scalable storage and resource management. Focus on security, availability, and clean architecture.",
    tags: ["AWS", "EC2", "IAM", "S3", "Security Groups", "Cloud Architecture"],
  },
  {
    badge: "03 · IaC",
    status: undefined,
    title: "Terraform-Based AWS Infrastructure Automation",
    icons: ["terraform", "aws"],
    description: "Automated provisioning of AWS infrastructure using Terraform — Infrastructure as Code at its core. Defined and managed EC2 instances, VPC, subnets, and security groups through declarative HCL config files. Enables consistent, version-controlled, and fully reproducible infrastructure deployments.",
    tags: ["Terraform", "AWS", "EC2", "VPC", "IaC", "HCL", "Automation"],
  },
  {
    badge: "04 · Monitoring",
    status: "active",
    title: "Automated VM Health Monitoring System — Ansible",
    icons: ["ansible", "aws", "linux"],
    description: "Fully automated infrastructure monitoring across multiple AWS EC2 instances with zero manual intervention. Ansible Dynamic Inventory auto-discovers running instances via SSH. Collects CPU, memory, and disk metrics, generates structured HTML reports, and sends email alerts. Includes automated SSH key setup and instance tagging for a fully scalable, zero-touch monitoring pipeline.",
    tags: ["Ansible", "AWS EC2", "Linux", "Shell Scripting", "Dynamic Inventory", "SSH"],
  },
];

const iconMap: Record<string, string> = {
  github: "github",
  docker: "docker",
  aws: "amazonwebservices",
  jenkins: "jenkins",
  terraform: "terraform",
  linux: "linux",
  ansible: "ansible",
};

export default function Projects() {
  return (
    <div className="min-h-screen pt-14">
      <section className="py-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <ScrollReveal>
            <div className="section-label mb-4">{"// projects"}</div>
            <h1 className="section-title h-blue mb-4" style={{ cursor: "default" }}>Things I&apos;ve built.</h1>
            <p className="section-sub">Real-world DevOps, cloud, and automation — built to solve actual problems.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-10">
        <div className="max-w-[1100px] mx-auto px-6">
          <ScrollReveal>
            <motion.a
              href="https://github.com/samarthmutagekar23work"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex gap-2 items-center"
              whileHover={{ scale: 1.02, borderColor: "var(--blue)" }}
            >
              <GitHubIcon />
              See all my projects on GitHub ↗
            </motion.a>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="space-y-6">
            {projects.map((project, index) => (
              <ScrollReveal key={index} delay={index * 0.12}>
                <motion.div
                  className="project-card"
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
                  whileHover={{ 
                    y: -8, 
                    boxShadow: "0 24px 48px rgba(59,130,246,0.08)",
                    borderColor: "rgba(59,130,246,0.4)"
                  }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                      <span className="project-badge font-mono">{project.badge}</span>
                      {project.status === "active" && (
                        <span className="active-badge">
                          <span className="active-dot" />
                          Active
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {project.icons.map((icon) => (
                        <span key={icon} className="skill-pill text-xs py-1 px-3">
                          <img
                            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${iconMap[icon]}/${iconMap[icon]}-original.svg`}
                            alt={icon}
                            className="w-3 h-3"
                          />
                          {icon.charAt(0).toUpperCase() + icon.slice(1)}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-[22px] font-semibold mb-4 h-blue" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                    {project.title}
                  </h3>

                  <p className="text-[15px] text-muted-foreground leading-relaxed mb-6" style={{ lineHeight: 1.75 }}>
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="concept-badge">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="https://github.com/samarthmutagekar23work"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-mono text-muted hover:text-blue-500 transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    View on GitHub
                  </a>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <motion.div
            className="large-card text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="section-title mb-4 h-blue" style={{ cursor: "default" }}>Want to see more?</h2>
            <p className="section-sub mx-auto mb-6">All projects and experiments live on GitHub.</p>
            <motion.a
              href="https://github.com/samarthmutagekar23work"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
            >
              <GitHubIcon />
              View GitHub Profile ↗
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
