import type { Metadata } from 'next'
import Link from 'next/link'
import ProjectCard, { type Project } from '@/components/ProjectCard'

export const metadata: Metadata = {
  title: 'Projects | Samarth Mutagekar',
}

const GITHUB_URL = 'https://github.com/samarthmutagekar23work'

const projects: Project[] = [
  {
    num: '01',
    label: 'Go · DevOps',
    title: 'Go Web App — DevOps Deployment',
    description:
      'A simple web application written in Golang using the net/http package, containerized and pushed through a complete DevOps deployment pipeline.',
    tags: ['Go', 'Docker', 'CI/CD', 'Web'],
    github: `${GITHUB_URL}/go-web-app-devops-project`,
  },
  {
    num: '02',
    label: 'AWS · IaC',
    title: 'AWS IAM User Management with Terraform',
    description:
      'Terraform mini-project that automates AWS IAM user provisioning with least-privilege access policies, all managed as version-controlled code.',
    tags: ['AWS', 'IAM', 'Terraform', 'IaC'],
    github: `${GITHUB_URL}/IAM-USER-MANAGEMENT-PROJECT`,
  },
  {
    num: '03',
    label: 'AWS · S3',
    title: 'Static Site Hosting on S3 + CloudFront',
    description:
      'Fully automated static website hosting using AWS S3 and CloudFront, provisioned end-to-end with Terraform for a fast, globally distributed site.',
    tags: ['AWS', 'S3', 'CloudFront', 'Terraform'],
    github: `${GITHUB_URL}/Hosting-website-using-aws-s3-and-cloudfront-using-terraform`,
  },
  {
    num: '04',
    label: 'IaC · Cloud',
    title: 'Terraform Projects',
    description:
      'A growing collection of Infrastructure as Code modules and exercises covering core AWS services with reusable, declarative HCL configurations.',
    tags: ['Terraform', 'IaC', 'AWS'],
    github: `${GITHUB_URL}/terraform_projects`,
  },
  {
    num: '05',
    label: 'Kubernetes',
    title: 'Deploy 2048 Game on Kubernetes',
    description:
      'Containerized the classic 2048 game and deployed it on a Kubernetes cluster, exposing the service for external access via load balancer.',
    tags: ['Kubernetes', 'Docker', 'Deployment'],
    github: `${GITHUB_URL}/deploy-2048-game-using-k8s`,
  },
  {
    num: '06',
    label: 'CI/CD',
    title: 'GitHub Actions CI/CD',
    description:
      'Automated build, test, and deploy workflows with GitHub Actions to keep every push shipped safely and consistently.',
    tags: ['GitHub Actions', 'CI/CD', 'Automation'],
    github: `${GITHUB_URL}/GIthub-Actions-project`,
  },
  {
    num: '07',
    label: 'AI · DevOps',
    title: 'GenAI DevOps Assistant',
    description:
      'An intelligent assistant powered by AI that helps with DevOps, code explanations, and interview prep — right from your terminal.',
    tags: ['GenAI', 'DevOps', 'AI', 'Automation'],
    github: `${GITHUB_URL}/GenAI-Assistant-devops`,
  },
  {
    num: '08',
    label: 'Full-Stack',
    title: 'Zomato Clone with CI/CD',
    description:
      'A full-stack Zomato clone wired up with a complete CI/CD pipeline for automated builds, testing, and deployments.',
    tags: ['TypeScript', 'CI/CD', 'Docker', 'Full-Stack'],
    github: `${GITHUB_URL}/zomato_clone_ci-cd`,
  },
  {
    num: '09',
    label: 'Next.js',
    title: 'Portfolio Website',
    description:
      'This very site — a dark, animated personal portfolio built with Next.js, Tailwind, and Framer Motion.',
    tags: ['Next.js', 'React', 'TypeScript'],
    github: `${GITHUB_URL}/portfolio`,
  },
  {
    num: '10',
    label: 'AWS · EC2',
    title: 'Node.js App on AWS EC2',
    description:
      'Deployed a Node.js application on AWS EC2 with Nginx reverse proxy and process management for a production-ready setup.',
    tags: ['Node.js', 'AWS', 'EC2', 'Deployment'],
    github: `${GITHUB_URL}/Deploying-a-Node-Js-Application-on-AWS-EC2`,
  },
  {
    num: '11',
    label: 'Terraform',
    title: 'Terraform AWS Automation',
    description:
      'Terraform configurations for provisioning and managing AWS infrastructure with clean, repeatable automation.',
    tags: ['Terraform', 'AWS', 'IaC'],
    github: `${GITHUB_URL}/Terraform`,
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="mb-16">
          <div className="section-label mb-4">// projects</div>
          <h1 className="section-title mb-4">Things I&apos;ve built.</h1>
          <p className="section-sub max-w-xl">
            Real-world DevOps, cloud, and automation — built to solve actual problems.
          </p>
          <div className="mt-6">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              My GitHub ↗
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.github} project={p} index={i} />
          ))}
        </div>

        <div className="mt-20 pt-12 border-t border-[var(--border)] text-center">
          <h2 className="section-title mb-4">Want to see more?</h2>
          <p className="section-sub mb-6">
            All projects and experiments live on GitHub.
          </p>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ textDecoration: 'none' }}
          >
            View GitHub Profile ↗
          </a>
        </div>

        <div className="mt-16">
          <Link href="/" className="btn-ghost">← Back home</Link>
        </div>
      </div>
    </div>
  )
}
