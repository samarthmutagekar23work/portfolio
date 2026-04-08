interface CodeBlockProps {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
  filename?: string;
}

export function CodeBlock({ 
  code, 
  language = "bash", 
  showLineNumbers = true,
  filename 
}: CodeBlockProps) {
  const lines = code.split("\n");

  const highlightLine = (line: string): React.ReactNode => {
    if (language === "bash" || language === "shell") {
      let highlighted = line;
      
      highlighted = highlighted.replace(
        /^(.+?)(\s*)(→.*)$/,
        '<span class="text-[#8B9DB5]">$1</span><span class="text-[#1A8C6E]">$2$3</span>'
      );
      
      highlighted = highlighted.replace(
        /\$(.*?)(\s)/g,
        '<span class="text-[#00D4FF]">$$</span><span class="text-[#8B9DB5]">$1</span><span class="text-[#E6EDF3]">$2</span>'
      );
      
      highlighted = highlighted.replace(
        /(https?:\/\/[^\s]+)/g,
        '<span class="text-[#1A8C6E] underline underline-offset-2">$1</span>'
      );
      
      highlighted = highlighted.replace(
        /\b(deploy|run|apply|destroy|create|get|describe|list|delete)\b/gi,
        '<span class="text-[#00D4FF]">$1</span>'
      );
      
      highlighted = highlighted.replace(
        /--([\w-]+)/g,
        '<span class="text-[#D4A017]">--$1</span>'
      );
      
      highlighted = highlighted.replace(
        /\b([\w-]+)=([\w-]+)/g,
        '<span class="text-[#8B9DB5]">$1</span><span class="text-[#E6EDF3]">=</span><span class="text-[#D4A017]">$2</span>'
      );
      
      return <span dangerouslySetInnerHTML={{ __html: highlighted || "&nbsp;" }} />;
    }
    
    return line || "&nbsp;";
  };

  return (
    <div className="rounded-lg overflow-hidden bg-[#050810] border border-[#1E2A3A]">
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#1E2A3A]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#E25252]" />
            <div className="w-3 h-3 rounded-full bg-[#D4A017]" />
            <div className="w-3 h-3 rounded-full bg-[#1A8C6E]" />
          </div>
          {filename && (
            <span className="ml-2 text-[10px] font-mono text-[#8B9DB5]">
              {filename}
            </span>
          )}
        </div>
        <span className="text-[10px] font-mono text-[#4A5568] uppercase">
          {language}
        </span>
      </div>
      
      <div className="p-4 overflow-x-auto">
        <pre className="font-mono text-[13px] leading-6">
          {lines.map((line, index) => (
            <div key={index} className="flex">
              {showLineNumbers && (
                <span className="select-none pr-4 text-right w-8 text-[#2A3A50] shrink-0">
                  {index + 1}
                </span>
              )}
              <span className="text-[#E6EDF3]">
                {highlightLine(line)}
              </span>
            </div>
          ))}
          <div className="flex">
            {showLineNumbers && <span className="select-none pr-4 text-right w-8 text-[#2A3A50] shrink-0">&nbsp;</span>}
            <span className="inline-block w-2 h-4 bg-[#00D4FF] terminal-cursor ml-0.5" />
          </div>
        </pre>
      </div>
    </div>
  );
}
