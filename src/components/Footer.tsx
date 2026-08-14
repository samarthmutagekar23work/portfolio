export default function Footer() {
  return (
    <footer className="py-8 border-t" style={{ borderColor: 'var(--border)', position: 'relative', zIndex: 1 }}>
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[11px] text-muted tracking-[0.1em]">
            Samarth Mutagekar
          </p>
          <p className="font-mono text-[11px] text-muted tracking-[0.1em]">
            © 2026 · v1.0.0
          </p>
        </div>
      </div>
    </footer>
  )
}
