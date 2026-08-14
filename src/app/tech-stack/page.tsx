import type { Metadata } from 'next'
import Link from 'next/link'
import TiltCard from '@/components/TiltCard'

export const metadata: Metadata = {
  title: 'Tech Stack | Samarth Mutagekar',
}

const skills = [
  {
    label: 'Cloud & Infrastructure',
    pills: ['AWS EC2', 'S3', 'IAM', 'VPC', 'RDS', 'ELB', 'EKS', 'CloudWatch'],
  },
  {
    label: 'Containerization & Orchestration',
    pills: ['Docker', 'Kubernetes'],
  },
  {
    label: 'CI/CD & Automation',
    pills: ['Jenkins', 'GitHub Actions', 'Ansible', 'Shell Scripting'],
  },
  {
    label: 'Infrastructure as Code (IaC)',
    pills: ['Terraform', 'AWS CloudFormation'],
  },
  {
    label: 'Monitoring & Logging',
    pills: ['Prometheus', 'Grafana', 'AWS CloudWatch'],
  },
  {
    label: 'Programming & Scripting',
    pills: ['Bash', 'Python'],
  },
]

const ICONS: Record<string, { slug: string; color: string }> = {
  'AWS EC2': { slug: 'amazonaws', color: 'FF9900' },
  S3: { slug: 'amazonaws', color: 'FF9900' },
  IAM: { slug: 'amazonaws', color: 'FF9900' },
  VPC: { slug: 'amazonaws', color: 'FF9900' },
  RDS: { slug: 'amazonaws', color: 'FF9900' },
  ELB: { slug: 'amazonaws', color: 'FF9900' },
  EKS: { slug: 'amazonaws', color: 'FF9900' },
  CloudWatch: { slug: 'amazonaws', color: 'FF9900' },
  Docker: { slug: 'docker', color: '2496ED' },
  Kubernetes: { slug: 'kubernetes', color: '326CE5' },
  Jenkins: { slug: 'jenkins', color: 'D24939' },
  'GitHub Actions': { slug: 'githubactions', color: '2088FF' },
  Ansible: { slug: 'ansible', color: 'EE0000' },
  'Shell Scripting': { slug: 'gnubash', color: '4EAA25' },
  Terraform: { slug: 'terraform', color: '844FBA' },
  'AWS CloudFormation': { slug: 'amazoncloudformation', color: 'FF9900' },
  Prometheus: { slug: 'prometheus', color: 'E6522C' },
  Grafana: { slug: 'grafana', color: 'F46800' },
  Bash: { slug: 'gnubash', color: '4EAA25' },
  Python: { slug: 'python', color: '3776AB' },
}

function TechPill({ name }: { name: string }) {
  const icon = ICONS[name]
  return (
    <span className="skill-pill">
      {icon && (
        <img
          src={`https://cdn.simpleicons.org/${icon.slug}/${icon.color}`}
          alt=""
          width={12}
          height={12}
          className="inline-block"
          loading="lazy"
        />
      )}
      {name}
    </span>
  )
}

export default function TechStackPage() {
  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="mb-16">
          <div className="section-label mb-4">// tech stack</div>
          <h1 className="section-title mb-4">Everything I work with.</h1>
          <p className="section-sub max-w-xl">
            Cloud · DevOps · Infra · Scripting · Systems · Version Control
          </p>
        </div>

        <div className="animate-float-slow">
          <TiltCard className="glass-card" max={8} glow>
            <div className="grid md:grid-cols-2 gap-8">
              {skills.map((s) => (
                <div key={s.label}>
                  <h3 className="font-mono text-[10px] text-muted uppercase tracking-[0.15em] mb-3">
                    {s.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {s.pills.map((p) => (
                      <TechPill key={p} name={p} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TiltCard>
        </div>

        <div className="mt-20">
          <Link href="/about" className="btn-ghost">← More about me</Link>
        </div>
      </div>
    </div>
  )
}
