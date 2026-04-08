import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  label: string;
  variant?: "default" | "secondary" | "outline";
  className?: string;
}

export function SkillBadge({ label, variant = "secondary", className }: SkillBadgeProps) {
  return (
    <Badge variant={variant} className={cn("text-sm px-3 py-1", className)}>
      {label}
    </Badge>
  );
}
