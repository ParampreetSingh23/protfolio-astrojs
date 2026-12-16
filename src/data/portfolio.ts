export const person = {
  name: 'Parampreet Singh',
  role: 'Software Developer',
  location: 'Doraha, Punjab, India',
  email: 'parampreetsinghlall@gmail.com',
  github: 'https://github.com/ParampreetSingh23',
  githubUser: 'ParampreetSingh23',
  linkedin: 'https://www.linkedin.com/in/parampreetsingh23',
  site: 'https://portfolio.parampreetsingh.dev',
  summary: 'Final-year Computer Science undergraduate (CGPA 9.44) with a strong foundation in data structures, algorithms (350+ problems), and system design. Full-stack software developer skilled in Java, Python, and TypeScript, building scalable web applications, REST and real-time APIs, and cloud-deployed systems on AWS.',
};

/** Bump when content changes; drives sitemap lastmod and page dates. */
export const updated = '2026-12-16';

export const education = { degree: 'B.Tech, Computer Science', school: 'Chitkara University, Rajpura, Punjab', cgpa: '9.44', year: 'Final year' };

export const experience = { role: 'Software Developer Intern', company: 'Rabbitt AI', period: 'April 2026 — Present' };

export interface Project { slug: string; name: string; private?: boolean; team?: boolean; type: string; context: string; description: string; stack: string[]; points: string[]; flow: string[]; live?: string; repo?: string; }
export const projects: Project[] = [
  { slug: 'ledger', private: true, flow: ['Invoice APIs · bank · Excel', 'Ingest + normalise', 'Reconcile 1:1', 'Exception review', 'ERP XML vouchers', 'Batch post · 13k'], name: 'Project Ledger', type: 'ACCOUNTING AUTOMATION', context: 'RABBITT AI / PRIVATE CLIENT PROJECT', description: 'Reconciliation and ERP voucher-posting platform delivered end to end for 45+ accounting users.', stack: ['Next.js', 'React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Docker', 'Nginx', 'AWS EC2'], points: [
    'Owned it end to end: requirements, client calls, demos, technical design, delivery.',
    'Next.js frontend, Node.js REST backend, separate BullMQ worker; Redis + PostgreSQL on RDS, Docker Compose behind Nginx on EC2.',
    'Ingestion from seven invoice APIs, payment-gateway/bank reports and email/Excel imports with configurable mappings and dedup.',
    'Strict one-to-one reconciliation engine with an exception-review workflow.',
    'Fault-tolerant batch posting of up to 13,000 ERP vouchers: idempotency keys, verify-before-retry, resumable state, audit logs.',
  ] },
  { slug: 'arena', private: true, flow: ['Browser IDE', 'WebSocket proxy', 'Session orchestrator', 'Docker on ECS', 'Grading + AI feedback'], name: 'Project Arena', type: 'CODING ASSESSMENT PLATFORM', context: 'RABBITT AI / PRIVATE PROJECT', description: 'Browser-based IDE sessions in isolated containers with automated grading and AI feedback.', stack: ['Node.js', 'Express', 'Next.js', 'React', 'TypeScript', 'MongoDB', 'WebSockets', 'Docker', 'AWS ECS', 'S3', 'OpenAI API', 'Zustand'], points: [
    'Users launch isolated IDE sessions, run test suites and get automated grading with AI-assisted feedback.',
    'Session orchestration provisioning per-user Docker containers on AWS ECS.',
    'WebSocket proxy routing traffic between the browser and container-hosted code-server.',
    'Express + Mongoose APIs with JWT auth and RBAC; S3 presigned URLs for file delivery.',
  ] },
  { slug: 'beacon', private: true, flow: ['CloudWatch metrics', 'Threshold rules', 'SNS alerts', 'Terraform modules'], name: 'Project Beacon', type: 'CLOUD OBSERVABILITY', context: 'RABBITT AI / PRIVATE PROJECT', description: 'CloudWatch metrics, threshold rules and SNS alerts, provisioned with reusable Terraform modules.', stack: ['Node.js', 'Python', 'AWS CloudWatch', 'SNS', 'IAM', 'Terraform'], points: [
    'Node.js and Python services pull CloudWatch metrics, evaluate thresholds and publish SNS alerts.',
    'Reusable Terraform modules for alarms, SNS topics and IAM roles, shipped through PR reviews.',
  ] },
  { slug: 'tisiops', flow: ['Plan', 'Validate', 'Approve', 'Execute', 'Verify'], name: 'TisiOps', type: 'AI-POWERED DEVOPS', context: 'PERSONAL PROJECT / FOUNDER & DEVELOPER', description: 'AI agents plan provisioning and deployment through a Plan, Validate, Approve, Execute, Verify pipeline.', stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Docker', 'Terraform', 'AWS EC2', 'Clerk', 'OpenTelemetry'], repo: 'https://github.com/ParampreetSingh23/TisiOps', points: [
    'Specialised agents for provisioning, deployment, staging, monitoring and diagnosis; no direct LLM shell access.',
    'Production-to-staging automation: analyse repo + server, plan, provision EC2 with Terraform, deploy with Docker.',
    'Async execution on Redis/BullMQ with retries, idempotency and SSH readiness checks; OpenTelemetry/SigNoz monitoring.',
  ] },
  { slug: 'hims', flow: ['Register', 'Book + check in', 'Consult', 'Admit to a bed', 'Bill + payments', 'Discharge'], name: 'HIMS', type: 'HOSPITAL MANAGEMENT', context: 'PERSONAL PROJECT / FULL STACK', description: 'A hospital demo that follows a patient from check-in to discharge. Staff can book beds, record payments and check open balances.', stack: ['Next.js', 'Prisma', 'PostgreSQL'], live: 'https://hims-parampreet-demo.vercel.app/login', repo: 'https://github.com/ParampreetSingh23/HospitalInformationManagementSystem', points: [
    'One patient journey end to end: register, book, check in, consult, admit to a bed, bill and discharge.',
    'Three roles (admin, reception, doctor) with different access; reception never sees clinical summaries.',
    'Ward and bed board, a ledger of payments and open balances, and discharge blocked until the bill is settled.',
  ] },
  { slug: 'civicpulse', team: true, flow: ['Photo + pin', 'AI category + duplicate match', 'Staff work queue', 'Assignment email (my part)', 'Fixed + confirmed'], name: 'CivicPulse', type: 'CIVIC TECH', context: 'TEAM PROJECT / EMAIL ALERTS', description: 'Residents report street problems with a photo and a pin. I built the email alerts that tell city staff when a job is assigned to them.', stack: ['FastAPI', 'PostGIS', 'Next.js'], repo: 'https://github.com/kunal-arora-1411/civic-pulse', points: [
    'Citizens report potholes, overflowing bins, dark streetlights and blocked drains with a photo and a map pin, in English or Hindi.',
    'Staff triage from a map and a prioritised work queue with per-category SLA timers.',
    'My part: the assignment email alerts that notify city staff when a job is assigned to them.',
  ] },
];

export const skillGroups = [
  { name: 'Languages', items: 'Java / Python / C++ / JavaScript / TypeScript / SQL / Bash / Rust' },
  { name: 'Frontend', items: 'React / Next.js / Tailwind CSS / Zustand / React Query' },
  { name: 'Backend', items: 'Node.js / Express / REST / JWT / OAuth / RBAC / OpenAI API / LLM integration' },
  { name: 'Real-time & async', items: 'WebSockets / WebRTC / Redis / BullMQ / n8n' },
  { name: 'Data', items: 'PostgreSQL / MySQL / MongoDB / Prisma / Drizzle / Mongoose' },
  { name: 'Cloud & DevOps', items: 'AWS (EC2, S3, RDS, ECS, ECR, SNS, CloudWatch) / Docker / Kubernetes / Terraform / Nginx / GitHub Actions' },
  { name: 'CS fundamentals', items: 'DSA (350+ problems) / System design / OOP / OS / DBMS / Networks' },
];

export const certifications = [
  { issuer: 'Johns Hopkins University', name: 'Large-Scale Database Systems Specialization' },
  { issuer: 'Board Infinity', name: 'Java FullStack Developer Specialization' },
  { issuer: 'IBM', name: 'Introduction to Agile Development and Scrum' },
  { issuer: 'IBM', name: 'Introduction to DevOps' },
];
