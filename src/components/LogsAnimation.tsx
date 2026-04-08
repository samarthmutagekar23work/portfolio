"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const logLines = [
  { type: "info", text: "ansible-playbook deploy.yml" },
  { type: "info", text: "Gathering facts on 4 EC2 nodes" },
  { type: "task", text: "EC2 i-0x4f2a3b1c health check" },
  { type: "info", text: "CPU: 42% | MEM: 61% | DISK: 38%" },
  { type: "info", text: "git push origin main" },
  { type: "info", text: "GitHub Actions triggered" },
  { type: "task", text: "Docker build samarth/app:v2.1" },
  { type: "info", text: "Docker image pushed to ECR" },
  { type: "info", text: "terraform apply -auto-approve" },
  { type: "info", text: "EC2 instance provisioned" },
  { type: "info", text: "VPC 10.0.0.0/16 configured" },
  { type: "warn", text: "Security group rule updated" },
  { type: "info", text: "chmod 600 ~/.ssh/id_rsa" },
  { type: "info", text: "Jenkins build #142" },
  { type: "info", text: "Pipeline: BUILD → TEST → DEPLOY" },
  { type: "info", text: "Health check /status" },
  { type: "info", text: "Backup job completed" },
  { type: "info", text: "HTML report emailed" },
  { type: "info", text: "cron job: 0 2 * * * backup.sh" },
  { type: "info", text: "Monitoring active on 6 instances" },
];

const typeColors: Record<string, string> = {
  info: "#a1a1aa",
  task: "#a78bfa",
  warn: "#f59e0b",
};

const statuses = [
  { text: "✓ OK", color: "#22c55e" },
  { text: "✓ OK", color: "#22c55e" },
  { text: "RUNNING", color: "#3b82f6" },
  { text: "", color: "#3b82f6" },
  { text: "✓ OK", color: "#22c55e" },
  { text: "✓ OK", color: "#22c55e" },
  { text: "BUILDING", color: "#3b82f6" },
  { text: "✓ OK", color: "#22c55e" },
  { text: "✓ OK", color: "#22c55e" },
  { text: "✓ OK", color: "#22c55e" },
  { text: "✓ OK", color: "#22c55e" },
  { text: "", color: "#f59e0b" },
  { text: "✓ OK", color: "#22c55e" },
  { text: "PASSED", color: "#22c55e" },
  { text: "✓ OK", color: "#22c55e" },
  { text: "200 OK", color: "#22c55e" },
  { text: "✓ OK", color: "#22c55e" },
  { text: "✓ OK", color: "#22c55e" },
  { text: "registered", color: "#22c55e" },
  { text: "", color: "#22c55e" },
];

export function LogsAnimation() {
  const [visibleLogs, setVisibleLogs] = useState<Array<{ text: string; type: string; status: { text: string; color: string } }>>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 800);
    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = {
        text: logLines[currentIndex].text,
        type: logLines[currentIndex].type,
        status: statuses[currentIndex],
      };
      setVisibleLogs((prev) => {
        const updated = [...prev, newLog];
        if (updated.length > 14) {
          return updated.slice(-14);
        }
        return updated;
      });
      setCurrentIndex((prev) => (prev + 1) % logLines.length);
    }, 1100);

    return () => clearInterval(interval);
  }, [currentIndex]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [visibleLogs]);

  return (
    <motion.div
      className="terminal-wrapper"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="terminal-chrome">
        <div className="terminal-dot r" />
        <div className="terminal-dot y" />
        <div className="terminal-dot g" />
        <div className="terminal-title">samarth@devops:~$ logs</div>
      </div>
      <div
        ref={containerRef}
        className="p-4 h-[340px] overflow-hidden font-mono text-xs"
        style={{ background: "#0a0a0a" }}
      >
        <AnimatePresence>
          {visibleLogs.map((log, index) => {
            const isLast = index === visibleLogs.length - 1;
            return (
              <motion.div
                key={`${log.text}-${index}`}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mb-1 flex items-center gap-2"
              >
                <span style={{ color: "#52525b" }}>[</span>
                <span style={{ color: typeColors[log.type] }}>
                  {log.type.toUpperCase()}
                </span>
                <span style={{ color: "#52525b" }}>]</span>
                <span style={{ color: typeColors[log.type] }}>{log.text}</span>
                {log.status.text && (
                  <>
                    <span style={{ color: "#52525b" }}>.......</span>
                    <span style={{ color: log.status.color }}>{log.status.text}</span>
                  </>
                )}
                {isLast && (
                  <motion.span
                    animate={{ opacity: cursorVisible ? 1 : 0 }}
                    transition={{ duration: 0.1 }}
                    style={{ color: "#22c55e" }}
                  >
                    ▋
                  </motion.span>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
