interface TerminalCommandProps {
  command: string;
  className?: string;
}

export function TerminalCommand({ command, className = "" }: TerminalCommandProps) {
  return (
    <div className={`terminal-header ${className}`}>
      <span className="terminal-prompt">$</span>{" "}
      <span className="text-[#E6EDF3]">{command}</span>
    </div>
  );
}
