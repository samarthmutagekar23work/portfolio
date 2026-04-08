"use client";

interface ClusterStatusProps {
  nodes?: Array<{
    id: string;
    name: string;
    status: "healthy" | "warning" | "critical";
  }>;
}

export function ClusterStatus({ 
  nodes = [
    { id: "1", name: "node-01", status: "healthy" },
    { id: "2", name: "node-02", status: "healthy" },
    { id: "3", name: "node-03", status: "healthy" },
  ]
}: ClusterStatusProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "#1A8C6E";
      case "warning": return "#D4A017";
      case "critical": return "#E25252";
      default: return "#1A8C6E";
    }
  };

  const healthyCount = nodes.filter(n => n.status === "healthy").length;
  const totalNodes = nodes.length;

  return (
    <div className="font-mono text-xs">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-[#8B9DB5]">CLUSTER</span>
        <span className="text-[#1A8C6E]">●</span>
        <span className="text-[#E6EDF3]">{healthyCount}/{totalNodes} nodes online</span>
      </div>
      
      <div className="flex gap-4">
        {nodes.map((node, index) => (
          <div 
            key={node.id} 
            className="flex items-center gap-2"
          >
            <div 
              className="w-2 h-2 rounded-full node-pulse"
              style={{ 
                backgroundColor: getStatusColor(node.status),
                animationDelay: `${index * 200}ms`
              }}
            />
            <span className="text-[#8B9DB5]">{node.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
