"use client";

import { motion } from "framer-motion";
import { useHireMe } from "@/components/HireMeContext";
import { Download, ExternalLink } from "lucide-react";

const contacts = [
  { 
    label: "email", 
    value: "samarthmutagekar.dev@gmail.com", 
    href: "mailto:samarthmutagekar.dev@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="M22 7l-10 6L2 7"/>
      </svg>
    ),
  },
  { 
    label: "github", 
    value: "samarthmutagekar23work", 
    href: "https://github.com/samarthmutagekar23work",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
  },
  { 
    label: "linkedin", 
    value: "samarth-mutagekar", 
    href: "https://www.linkedin.com/in/samarth-mutagekar-898890276",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  { 
    label: "phone", 
    value: "+91 8050496719", 
    href: "tel:+918050496719",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
  },
  { 
    label: "location", 
    value: "Belgaum, Karnataka", 
    href: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
];

const resumeCard = {
  label: "resume",
  value: "Download CV",
  href: "/api/resume",
  icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8" style={{ color: "var(--blue)" }}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  ),
};

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export default function Connect() {
  const { openModal } = useHireMe();

  return (
    <div className="min-h-screen pt-20">
      <section className="py-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="section-label mb-4">{"// connect"}</div>
            <h1 className="section-title h-blue mb-4" style={{ cursor: "default" }}>
              Let&apos;s build something.
            </h1>
            <p className="section-sub">
              Open to DevOps, Cloud, and infrastructure roles. Happy to talk automation.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {contacts.map((contact, index) => (
              <motion.div
                key={contact.label}
                variants={cardVariants}
                transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                  borderColor: "rgba(59,130,246,0.6)",
                  boxShadow: "0 20px 60px rgba(59,130,246,0.12)",
                  transition: { duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] },
                }}
                whileTap={{ scale: 0.97 }}
                className="contact-square-card"
              >
                {contact.href ? (
                  <a
                    href={contact.href}
                    target={contact.href.startsWith("http") ? "_blank" : undefined}
                    rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 no-underline"
                  >
                    <motion.div
                      className="contact-icon"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {contact.icon}
                    </motion.div>
                    <span className="contact-label">{contact.label}</span>
                    <span className="contact-value">{contact.value}</span>
                  </a>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6">
                    <motion.div
                      className="contact-icon"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {contact.icon}
                    </motion.div>
                    <span className="contact-label">{contact.label}</span>
                    <span className="contact-value">{contact.value}</span>
                  </div>
                )}
              </motion.div>
            ))}

            <motion.a
              key="resume"
              href="/api/resume"
              download="Samarth_Mutagekar_Resume.pdf"
              variants={cardVariants}
              transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{
                y: -10,
                scale: 1.03,
                borderColor: "rgba(59,130,246,0.8)",
                boxShadow: "0 20px 60px rgba(59,130,246,0.2)",
                transition: { duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] },
              }}
              whileTap={{ scale: 0.97 }}
              className="contact-square-card resume-square-card"
            >
              <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 no-underline">
                <motion.div
                  className="contact-icon"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {resumeCard.icon}
                </motion.div>
                <span className="contact-label">{resumeCard.label}</span>
                <span className="contact-value" style={{ color: "var(--blue)" }}>{resumeCard.value}</span>
              </div>
            </motion.a>
          </motion.div>

          <motion.button
            onClick={openModal}
            className="hire-btn w-full justify-center mt-6"
            style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              padding: "14px 24px",
              borderRadius: "12px",
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            whileHover={{ scale: 1.02, opacity: 0.9 }}
            whileTap={{ scale: 0.97 }}
          >
            Hire me →
          </motion.button>
        </div>
      </section>

      <section className="pb-32">
        <div className="max-w-[1100px] mx-auto px-6">
          <motion.div
            className="resume-wide-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 
                  className="text-xl font-semibold mb-2" 
                  style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                >
                  Samarth Mutagekar
                </h3>
                <p className="text-sm" style={{ color: "var(--muted)" }}>
                  MCA · DevOps & Cloud
                </p>
                <p className="text-sm" style={{ color: "var(--muted)" }}>
                  KLS Gogte Institute of Technology, Belgaum
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="/api/resume"
                  download="Samarth_Mutagekar_Resume.pdf"
                  className="hire-btn"
                  style={{
                    fontFamily: "var(--font-inter), system-ui, sans-serif",
                    fontSize: "13px",
                    fontWeight: 500,
                    padding: "10px 20px",
                  }}
                >
                  <Download className="w-4 h-4" />
                  Download
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-btn"
                  style={{
                    fontFamily: "var(--font-inter), system-ui, sans-serif",
                    fontSize: "13px",
                    fontWeight: 500,
                    padding: "10px 20px",
                  }}
                >
                  <ExternalLink className="w-4 h-4" />
                  View
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
