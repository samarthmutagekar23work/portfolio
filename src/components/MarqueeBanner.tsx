export default function MarqueeBanner() {
  const text = 'Open to opportunities'
  const items = Array(20).fill(text)

  return (
    <div className="w-full bg-accent overflow-hidden mt-16 h-9">
      <div className="flex items-center h-full animate-marquee-banner whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="font-mono text-background text-xs uppercase tracking-[0.2em] flex-shrink-0 px-4">
            {t}
            <span className="mx-3 opacity-40">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
