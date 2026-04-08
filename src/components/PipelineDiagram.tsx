"use client";

import { Badge } from "@/components/ui/badge";

interface PipelineStage {
  name: string;
  status: "running" | "success" | "failed" | "pending";
  duration?: string;
}

interface PipelineDiagramProps {
  stages?: PipelineStage[];
}

const defaultStages: PipelineStage[] = [
  { name: "Build", status: "success", duration: "1m 23s" },
  { name: "Test", status: "running" },
  { name: "Scan", status: "pending" },
  { name: "Deploy", status: "pending" },
];

export function PipelineDiagram({ stages = defaultStages }: PipelineDiagramProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "running": return "#D4A017";
      case "success": return "#1A8C6E";
      case "failed": return "#E25252";
      case "pending": return "#4A5568";
      default: return "#4A5568";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "running": return <Badge variant="pending">RUNNING</Badge>;
      case "success": return <Badge variant="running">PASSED</Badge>;
      case "failed": return <Badge variant="failed">FAILED</Badge>;
      case "pending": return <Badge variant="secondary">PENDING</Badge>;
      default: return null;
    }
  };

  return (
    <div className="relative">
      <svg 
        width="100%" 
        height="120" 
        viewBox="0 0 400 120" 
        className="overflow-visible"
      >
        {stages.map((stage, index) => {
          const x = 60 + index * 100;
          const nextX = x + 70;
          
          return (
            <g key={stage.name}>
              {index < stages.length - 1 && (
                <line
                  x1={x + 25}
                  y1={60}
                  x2={nextX - 25}
                  y2={60}
                  stroke={getStatusColor(stage.status)}
                  strokeWidth="2"
                  className="pipeline-line"
                  style={{
                    strokeDasharray: "8 4",
                    animationDelay: `${index * 0.3}s`
                  }}
                />
              )}
              
              <circle
                cx={x + 25}
                cy={60}
                r="24"
                fill="#0F1520"
                stroke={getStatusColor(stage.status)}
                strokeWidth="2"
              />
              
              <text
                x={x + 25}
                y={65}
                textAnchor="middle"
                fill="#E6EDF3"
                fontSize="11"
                fontFamily="var(--font-mono), monospace"
                fontWeight="600"
              >
                {stage.name.charAt(0)}
              </text>
            </g>
          );
        })}
      </svg>
      
      <div className="flex justify-between mt-2">
        {stages.map((stage) => (
          <div key={stage.name} className="flex flex-col items-center gap-1 min-w-[60px]">
            <span className="text-[10px] font-mono text-[#8B9DB5] uppercase tracking-wider">
              {stage.name}
            </span>
            {getStatusBadge(stage.status)}
          </div>
        ))}
      </div>
    </div>
  );
}
