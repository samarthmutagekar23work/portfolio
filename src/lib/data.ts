export const NAV_LINKS = ['Home', 'Projects', 'About']

export const projects = [
  {
    id: 1,
    title: 'Enterprise CI/CD Platform',
    description: 'Designed and deployed a multi-environment CI/CD pipeline for a SaaS platform handling 50+ daily deployments across staging and production.',
    gradient: 'linear-gradient(135deg, #0a1a2e 0%, #0d2d3d 60%, #00d4ff18 100%)',
    label: 'Pipeline Architecture',
    tag: 'Jenkins',
    confidential: true,
    featured: true,
  },
  {
    id: 2,
    title: 'Container Orchestration Cluster',
    description: 'Architected a high-availability Kubernetes cluster on AWS with automated scaling, rolling deployments, and comprehensive monitoring.',
    gradient: 'linear-gradient(135deg, #12082a 0%, #1e0d3d 60%, #7928ca22 100%)',
    label: 'Kubernetes',
    tag: 'Infrastructure',
    confidential: false,
    featured: false,
  },
  {
    id: 3,
    title: 'Cloud-Native Monitoring Stack',
    description: 'Built a real-time infrastructure monitoring solution with Prometheus, Grafana, and custom alerting for distributed systems.',
    gradient: 'linear-gradient(135deg, #0a1a10 0%, #0d2218 60%, #00ff8818 100%)',
    label: 'Monitoring',
    tag: 'Observability',
    confidential: false,
    featured: false,
  },
  {
    id: 4,
    title: 'Serverless Deployment Pipeline',
    description: 'Implemented a fully automated serverless deployment pipeline using AWS SAM, GitHub Actions, and infrastructure-as-code principles.',
    gradient: 'linear-gradient(135deg, #1f0a0a 0%, #2d1010 60%, #ff440018 100%)',
    label: 'Serverless',
    tag: 'AWS',
    confidential: false,
    featured: false,
  },
]

export const experience = [
  {
    initials: 'RT',
    color: '#7c5cff',
    company: 'Rooman Technologies',
    roles: [{ title: 'DevOps Intern', period: 'Feb 2026 – Jul 2026' }],
    bullets: [
      'Developed CI/CD pipelines using GitHub Actions to automate build, test, and deployment workflows.',
      'Containerized applications with Docker and orchestrated deployments on Kubernetes using Deployments, Services, and Ingress.',
      'Provisioned AWS resources (EC2, S3, IAM, CloudFront) using Terraform following Infrastructure as Code (IaC) practices.',
      'Automated Linux administration and deployment tasks using Bash scripting, Git, and GitHub.',
    ],
  },
]

export const testimonials = [
  {
    initials: 'RK',
    color: '#00d4ff',
    name: 'Ravi Kumar',
    role: 'Senior DevOps Engineer at InfoSys',
    quote: "Samarth's understanding of CI/CD architecture and container orchestration is impressive. He designed pipelines that reduced our deployment time by 60%.",
  },
  {
    initials: 'PS',
    color: '#7928ca',
    name: 'Priya Sharma',
    role: 'MCA Project Guide, KLE University',
    quote: 'A dedicated engineer with deep knowledge of distributed systems and cloud infrastructure. Samarth consistently delivers beyond expectations.',
  },
  {
    initials: 'AD',
    color: '#00ff88',
    name: 'Arjun Desai',
    role: 'Tech Lead at CloudMinds',
    quote: 'Samarth set up our entire Kubernetes infrastructure with zero hand-holding. Clean architecture, thorough documentation, and production-ready from day one.',
  },
]
