import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Me | Samarth Mutagekar',
}

const skills = [
  { label: 'Cloud Platforms', pills: ['AWS', 'GCP'] },
  { label: 'DevOps Tools', pills: ['Docker', 'Jenkins', 'Ansible', 'CI/CD'] },
  { label: 'Infrastructure as Code', pills: ['Terraform'] },
  { label: 'Scripting', pills: ['Python', 'Bash'] },
  { label: 'Operating Systems', pills: ['Linux (Ubuntu)', 'Windows'] },
  { label: 'Version Control', pills: ['Git', 'GitHub'] },
]

const education = [
  {
    degree: 'BCA — Bachelor of Computer Applications',
    school: 'KLS Gogte College of Commerce · Belgaum · 2021–2024',
    extras: ['CGPA: 7.94'],
    status: 'Completed ✓',
  },
  {
    degree: 'MCA — Master of Computer Applications',
    school: 'KLS Gogte Institute of Technology · Belgaum · 2024–2026',
    extras: ['Coursework: Cloud Computing · Operating Systems · Computer Networks · Software Engineering'],
    status: 'Currently Pursuing',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="max-w-[1100px] mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <div className="section-label mb-4">// about me</div>
          <h1 className="section-title mb-4">Obsessed with automating everything.</h1>
        </div>

        {/* Bio */}
        <div className="max-w-[640px] mb-20">
          <p className="text-[17px] leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
            I got into tech curious about how systems actually run — not just how to use them.
            That curiosity led me deep into Linux internals, shell scripting, and the full DevOps
            ecosystem. I enjoy making processes repeatable, reliable, and fast.
          </p>
          <p className="text-[17px] leading-relaxed mt-4" style={{ color: 'var(--muted-foreground)' }}>
            Currently pursuing MCA at KLS Gogte Institute of Technology, Belgaum, building on a
            BCA foundation (CGPA 7.94). I spend my time with AWS, Ansible, Docker, Terraform,
            Jenkins, and Bash — and I care about work where truly understanding the system is the
            only way to get it right.
          </p>
        </div>

        {/* Tech Stack */}
        <div className="mb-20">
          <div className="section-label mb-4">// tech stack</div>
          <h2 className="section-title mb-2">Everything I work with.</h2>
          <p className="section-sub mb-10">
            Cloud · DevOps · Infra · Scripting · Systems · Version Control
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((s) => (
              <div key={s.label} className="education-card">
                <h3 className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.15em] mb-4">
                  {s.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {s.pills.map((p) => (
                    <span key={p} className="skill-pill">{p}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mb-20">
          <div className="section-label mb-4">// education</div>
          <h2 className="section-title mb-10">Where I&apos;ve learned.</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((e) => (
              <div key={e.degree} className="education-card">
                <h3 className="font-semibold mb-1">{e.degree}</h3>
                <p className="text-sm text-muted-foreground mb-2">{e.school}</p>
                {e.extras.map((ex) => (
                  <p key={ex} className="text-xs text-muted-foreground mb-2">{ex}</p>
                ))}
                <span
                  className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider mt-2 px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: e.status === 'Completed ✓' ? '#22c55e20' : '#3b82f620',
                    color: e.status === 'Completed ✓' ? '#22c55e' : '#60a5fa',
                  }}
                >
                  {e.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership */}
        <div className="mb-20">
          <div className="section-label mb-4">// leadership</div>
          <h2 className="section-title mb-10">Head Coordinator — Designing Events</h2>
          <div className="max-w-[640px] education-card">
            <p className="text-sm text-muted-foreground mb-2">KLS Gogte Institute of Technology</p>
            <p className="text-[15px] leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
              Led and organized national-level technical events &apos;Magnum&apos; and &apos;Evogen&apos;.
              Coordinated cross-functional teams, managed planning and execution.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="skill-pill">DevOps &amp; Cloud Computing</span>
              <span className="skill-pill">Infrastructure · Automation</span>
              <span className="skill-pill">Scalable Systems</span>
              <span className="skill-pill">Cloud Native Architecture</span>
            </div>
          </div>
        </div>

        <div>
          <Link href="/" className="btn-ghost">← Back home</Link>
        </div>
      </div>
    </div>
  )
}
