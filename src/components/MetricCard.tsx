"use client";

import { useEffect, useState, useRef } from "react";

interface MetricCardProps {
  label: string;
  value: number;
  unit?: string;
  prefix?: string;
  description?: string;
}

export function MetricCard({ label, value, unit = "", prefix = "", description }: MetricCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 1500;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div 
      ref={ref}
      className="p-6 rounded-lg bg-[#0F1520] border border-[#1E2A3A] card-hover"
    >
      <div className="space-y-1">
        <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#8B9DB5]">
          {label}
        </span>
        <div className="flex items-baseline gap-1">
          {prefix && (
            <span className="text-[#8B9DB5] font-mono text-lg">{prefix}</span>
          )}
          <span className="metric-number">
            {displayValue.toLocaleString()}
          </span>
          {unit && (
            <span className="text-[#8B9DB5] font-mono text-sm ml-1">{unit}</span>
          )}
        </div>
        {description && (
          <p className="text-xs text-[#4A5568]">{description}</p>
        )}
      </div>
    </div>
  );
}
