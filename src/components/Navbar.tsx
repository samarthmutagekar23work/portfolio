"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { useHireMe } from "./HireMeContext";
import { HireMeModal } from "./HireMeModal";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/connect", label: "Connect" },
  { href: "/about", label: "About Me" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { openModal } = useHireMe();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isDark = resolvedTheme === "dark";

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          height: "64px",
          backgroundColor: isDark 
            ? "rgba(10, 10, 10, 0.92)" 
            : "rgba(248, 248, 248, 0.95)",
          backdropFilter: "blur(24px) saturate(200%)",
          borderBottom: "1.5px solid rgba(255, 255, 255, 0.12)",
          boxShadow: "0 1px 40px rgba(0, 0, 0, 0.4)",
        }}
      >
        <div 
          className="max-w-[1100px] mx-auto h-full px-12 flex items-center justify-between"
          style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
        >
          <Link
            href="/"
            className="font-semibold text-lg tracking-tight text-foreground min-w-[80px]"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            SM
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${isActive ? "active" : ""}`}
                  style={{
                    fontFamily: "var(--font-inter), system-ui, sans-serif",
                    fontSize: "14px",
                    fontWeight: 500,
                    letterSpacing: "0.01em",
                  }}
                >
                  <span className="nav-link-text">
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="/api/resume"
              download="Samarth_Mutagekar_Resume.pdf"
              className="resume-btn"
              style={{
                fontFamily: "var(--font-inter), system-ui, sans-serif",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              Resume ↗
            </a>
            <button 
              onClick={openModal} 
              className="hire-btn"
              style={{
                fontFamily: "var(--font-inter), system-ui, sans-serif",
                fontSize: "13px",
                fontWeight: 600,
              }}
            >
              Hire me
            </button>
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="relative w-[52px] h-[26px] rounded-full transition-colors duration-200"
              style={{ 
                backgroundColor: "var(--border)",
              }}
              aria-label="Toggle theme"
            >
              <motion.div
                className="absolute top-[3px] left-[3px] w-[18px] h-[18px] rounded-full flex items-center justify-center"
                animate={{
                  x: isDark ? 24 : 0,
                  backgroundColor: isDark ? "#a3a3a3" : "#737373",
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                {mounted && (
                  <span className="text-[10px]">
                    {isDark ? "🌙" : "☀️"}
                  </span>
                )}
              </motion.div>
            </button>
          </div>

          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full"
            style={{ 
              backgroundColor: "var(--secondary)",
              border: "1px solid var(--border)"
            }}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" style={{ color: "var(--foreground)" }} />
          </button>
        </div>
      </header>

      {isOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.2 }}
            className="absolute top-0 right-0 bottom-0 w-full max-w-[300px]"
            style={{ 
              backgroundColor: "var(--background)",
              borderLeft: "1px solid var(--border)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col h-full p-6">
              <div className="flex items-center justify-between">
                <span 
                  className="font-semibold text-lg" 
                  style={{ 
                    fontFamily: "var(--font-inter), system-ui, sans-serif",
                    color: "var(--foreground)"
                  }}
                >
                  SM
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-full"
                  style={{ 
                    border: "1px solid var(--border)",
                    backgroundColor: "var(--secondary)"
                  }}
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" style={{ color: "var(--foreground)" }} />
                </button>
              </div>

              <nav className="flex flex-col gap-2 mt-8 flex-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="mobile-nav-link"
                    style={{
                      fontFamily: "var(--font-inter), system-ui, sans-serif",
                      fontSize: "24px",
                      fontWeight: 500,
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="flex flex-col gap-3 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
                <a
                  href="/api/resume"
                  download="Samarth_Mutagekar_Resume.pdf"
                  className="resume-btn w-full justify-center"
                  onClick={() => setIsOpen(false)}
                >
                  Resume ↗
                </a>
                <button 
                  onClick={() => { openModal(); setIsOpen(false); }} 
                  className="hire-btn w-full justify-center"
                >
                  Hire me
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      <HireMeModal />
    </>
  );
}
