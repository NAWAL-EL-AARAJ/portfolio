/**
 * ─────────────────────────────────────────────────────────────
 *  ALL PORTFOLIO CONTENT LIVES HERE.
 *  Edit this file to update the site — no component changes needed.
 * ─────────────────────────────────────────────────────────────
 */

// ── Types ───────────────────────────────────────────────────

export type ProjectCategory = 'AI' | 'Data' | 'Full-Stack'

export interface Project {
  id: string
  title: string
  period: string
  categories: ProjectCategory[]
  pitch: string
  bullets: string[]
  tags: string[]
  /** Longer description shown in the detail modal. */
  details: string[]
  codeUrl?: string
  liveUrl?: string
  /** Shown instead of a Code button when there is no public repo. */
  noLinkNote?: string
  badge?: 'Live in production' | 'Hackathon'
  /** Optional context line shown in the modal (team, organization…). */
  context?: string
}

export interface Experience {
  company: string
  /** Square logo in public/logos/. Without one, initials are shown. */
  logo?: string
  /** Short text for the fallback badge (e.g. 'OCP'). */
  initials?: string
  location: string
  period: string
  role: string
  bullets: string[]
  tags: string[]
}

export interface Education {
  degree: string
  school: string
  logo?: string
  period: string
  note?: string
}

export type CertIssuer = 'AWS' | 'Cisco' | 'Other'

export interface Certification {
  name: string
  issuer: string
  issuerGroup: CertIssuer
  /** ISO date (YYYY-MM-DD). Leave empty if unknown. */
  date: string
  slug: string
  /** Credly verification link. Defaults to the Credly profile if empty. */
  verifyUrl?: string
}

// ── CVs (first one is the default) ────────────────────────

export const cvs = [
  { lang: 'en', short: 'EN', label: 'English', url: '/cv/Nawal_El-aaraj_CV_PFE_2027_EN.pdf', fileName: 'Nawal_El-aaraj_CV_PFE_2027_EN.pdf' },
  { lang: 'fr', short: 'FR', label: 'Français', url: '/cv/Nawal_El-aaraj_CV_PFE_2027_FR.pdf', fileName: 'Nawal_El-aaraj_CV_PFE_2027_FR.pdf' },
] as const

export type Cv = (typeof cvs)[number]

// ── Profile ────────────────────────────────────────────────

export const profile = {
  name: 'Nawal El-aaraj',
  initials: 'NE',
  title: 'Big Data & Cloud Computing Engineering Student',
  tagline: 'Building data pipelines, machine learning models and AI assistants that solve real problems.',
  availability: 'Open to a 6-month PFE internship — from February 2027',
  location: 'Casablanca, Morocco',
  mobility: 'Open to relocation',
  photo: '/images/nawal.webp',
  photoFallback: '/images/nawal.jpeg',
  photoAlt: 'Portrait of Nawal El-aaraj',
  email: 'nawalelaaraje@gmail.com',
  links: {
    github: 'https://github.com/NAWAL-EL-AARAJ',
    linkedin: 'https://www.linkedin.com/in/nawal-el-aaraj-n1009200401172003a',
    credly: 'https://www.credly.com/users/nawal-el-aaraj.f24b4611',
  },
}

export const about = {
  paragraphs: [
    'Final-year engineering student in Computer Engineering (Big Data & Cloud Computing) at ENSET Mohammedia. I design full-stack applications (FastAPI, Spring Boot, React, Angular), data pipelines (Kafka, Spark, Airflow), machine learning models and LLM/RAG assistants.',
    'I am looking for a 6-month end-of-studies internship in data science or AI-integrated software development, starting February 1, 2027. Mobile, no geographic constraints.',
  ],
  stats: [
    { value: '2', label: 'Internships' },
    { value: '6+', label: 'Projects' },
    { value: '10+', label: 'Certifications' },
    { value: '4', label: 'Languages' },
  ],
}

// ── Experience ─────────────────────────────────────────────

export const experience: Experience[] = [
  {
    company: 'OCP Group',
    initials: 'OCP', // TODO: add public/logos/ocp.webp and set logo: '/logos/ocp.webp'
    location: 'Benguerir, Morocco',
    period: 'Jul 2026 – Sep 2026',
    role: 'Data Science & Software Development Intern — AI Predictive Maintenance',
    bullets: [
      'Designed the application end to end, from requirements analysis to architecture, with a MySQL database and a sensor data pipeline: ingestion with Kafka, cleaning with Spark, storage in MinIO.',
      'Trained a Random Forest model predicting the condition of mining machines, and built a risk & failure dashboard with automatic PDF reports and email alerts.',
      'Developed a FastAPI backend (authentication, role-based access control), a React interface and an AI conversational assistant (Groq LLM) connected to live data.',
    ],
    tags: ['Kafka', 'Spark', 'MinIO', 'MySQL', 'Scikit-learn', 'FastAPI', 'React', 'Groq LLM'],
  },
  {
    company: 'Paylogic',
    logo: '/logos/paylogic.webp',
    location: 'Casablanca, Morocco',
    period: 'Jun 2025 – Jul 2025',
    role: 'Software Development Intern — BI Reporting (PayWay)',
    bullets: [
      'Built BI reports with JasperReports Studio and a Java application generating PDF, Excel and HTML outputs, integrated into PayWay as an open-source alternative to Power BI Publisher.',
      'Managed the project with Trello and a Gantt chart.',
    ],
    tags: ['Java', 'JasperReports', 'BI', 'Trello'],
  },
]

// ── Education ──────────────────────────────────────────────

export const education: Education[] = [
  {
    degree: 'Engineering Degree in Computer Engineering — Big Data & Cloud Computing',
    school: 'ENSET Mohammedia, Hassan II University of Casablanca',
    logo: '/logos/enset.webp',
    period: '2024 – 2027',
    note: 'Expected 2027',
  },
  {
    degree: 'Preparatory Classes (CPGE), PSI track',
    school: 'Groupe Scolaire La Résidence',
    logo: '/logos/la-residence.webp',
    period: '2022 – 2024',
  },
  {
    degree: 'Baccalaureate, Physics-Chemistry',
    school: 'Groupe Scolaire La Résidence',
    logo: '/logos/la-residence.webp',
    period: '2021 – 2022',
  },
]

// ── Projects ───────────────────────────────────────────────

export const projectFilters: Array<'All' | ProjectCategory> = ['All', 'AI', 'Data', 'Full-Stack']

export const projects: Project[] = [
  {
    id: 'ocp-maintenance',
    title: 'AI Predictive Maintenance Platform — OCP',
    period: '2026',
    categories: ['AI', 'Data', 'Full-Stack'],
    pitch: 'Predicts the condition of phosphate-mining machines from sensor data and lets engineers query the fleet in plain language.',
    bullets: [
      'Sensor pipeline: Kafka ingestion, Spark cleaning and analytics, MinIO storage, MySQL.',
      'Random Forest classifier with a custom decision threshold tuned for recall on critical failures.',
      'FastAPI + React app with role-based access, PDF reports, email alerts and a Groq-powered assistant.',
    ],
    tags: ['Kafka', 'Spark', 'MinIO', 'MySQL', 'Scikit-learn', 'FastAPI', 'React', 'Groq LLM', 'Docker'],
    details: [
      'Built during my internship at OCP Group (Benguerir) for extraction machines such as draglines, bulldozers and loaders. I designed the application end to end, from requirements analysis to architecture.',
      'Data: sensor telemetry (temperature, vibration, pressure, operating hours, engine speed) is ingested with Kafka, processed with Spark (batch analytics and streaming predictions) and stored in MinIO, with application data in MySQL.',
      'Machine learning: a scikit-learn Random Forest classifies each machine’s condition. The "Critical" decision threshold is lowered to 0.30 to favor recall — a false alarm is cheaper than a missed failure. Evaluation covers confusion matrix, ROC and precision-recall curves, and feature importance.',
      'Application: FastAPI backend with JWT authentication and role-based access control (admins and maintenance agents), React + Tailwind interface with a risk & failure dashboard, automatic PDF reports (ReportLab) and email alerts.',
      'AI assistant: a chat widget backed by a Groq LLM with streamed answers. It only answers through audited, role-aware tools that query the live application data (fleet summary, machine status, sensor history, alerts, what-if simulation…) plus a BM25 document search with citations — no invented data and no free-form text-to-SQL.',
      'The whole stack runs with Docker Compose (database, backend, frontend).',
    ],
    codeUrl: 'https://github.com/NAWAL-EL-AARAJ/OCP_maintenance',
    context: 'Internship project · OCP Group, Benguerir',
  },
  {
    id: 'merhas',
    title: 'MERHAS — E-commerce Website',
    period: 'Jun 2026',
    categories: ['Full-Stack'],
    pitch: 'Production e-commerce site for a scarf brand: product catalog, cart, guest checkout and admin dashboard.',
    bullets: [
      'Public catalog and persistent cart; checkout without creating an account.',
      'Secure admin space to manage products, photo uploads and order statuses.',
      'Supabase database, auth and storage with Row Level Security; deployed on Vercel.',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
    details: [
      'An e-commerce website built for MERHAS, a scarf brand, and live in production.',
      'Customer side: catalog with photos, prices and descriptions; a cart saved in the browser (add, update quantities, remove); favorites; and guest checkout with a simple name / phone / address form.',
      'Admin side: secure email/password login, create / edit / delete products, upload photos directly from the computer, and track incoming orders with status changes (pending, confirmed, delivered, cancelled).',
      'Stack: Next.js (App Router) with TypeScript and Tailwind CSS, Supabase for the database, authentication and image storage, and Row Level Security (public read on the catalog, write access restricted to the admin). Hosted on Vercel.',
    ],
    codeUrl: 'https://github.com/NAWAL-EL-AARAJ/E-commerceAPP',
    liveUrl: 'https://merhas.com',
    badge: 'Live in production',
  },
  {
    id: 'ebank',
    title: 'Digital Banking — Microservices App with AI Agent',
    period: 'Feb 2026 – May 2026',
    categories: ['Full-Stack', 'AI'],
    pitch: 'A banking application split into Spring Boot microservices, with an AI agent that answers questions on Telegram using live data.',
    bullets: [
      'Customer and account microservices behind Eureka discovery and a Spring Cloud Gateway.',
      'OpenFeign calls protected by a Resilience4j circuit breaker with graceful fallback.',
      'Spring AI agent using MCP tools, available over REST and Telegram, with an Angular interface.',
    ],
    tags: ['Spring Boot', 'Spring Cloud', 'Microservices', 'Spring AI', 'MCP', 'Angular', 'Telegram Bot'],
    details: [
      'Architecture: independent customer and account microservices, each with its own database, registered in a Eureka discovery service and exposed through a single Spring Cloud Gateway (automatic routing, CORS).',
      'Resilience: the account service calls the customer service through OpenFeign with a Resilience4j circuit breaker, so it keeps answering with a fallback when the customer service is down.',
      'AI agent: both services expose their data as MCP (Model Context Protocol) tools. A Spring AI chatbot service connects to them as an MCP client and answers natural-language questions, using only these tools — it never invents a customer, account or balance. It keeps per-conversation memory and runs either locally with Ollama or online with Groq.',
      'Channels: REST endpoint and a Telegram bot.',
      'Frontend: Angular 22 (standalone components, signals, reactive forms, HTTP interceptor) with a dashboard, customer and account management, and a chat page rendering the agent’s answers in Markdown.',
    ],
    codeUrl: 'https://github.com/NAWAL-EL-AARAJ/PROJET_EBANK_MICRO-SERVICE_APPLICATION',
  },
  {
    id: 'mindsync',
    title: 'MindSync — AI Well-being Agent',
    period: 'Hackathon',
    categories: ['AI'],
    pitch: 'An AI agent that analyzes a user’s emotional state and turns it into concrete, personalized actions for students and professionals.',
    bullets: [
      'Emotion and stress analysis with a short summary of the user’s state.',
      'Generates study sessions with breaks, a daily routine and screen eye-care advice.',
      'Tracks emotional history over time.',
    ],
    tags: ['React', 'FastAPI', 'OpenAI API', 'SQLite'],
    details: [
      'Built in a team of two (with Khaoula Baadi) for the BDCC2 AI hackathon. I worked on development and the AI part.',
      'The agent follows an understand → reason → decide → act loop: it analyzes the user’s message, reasons with the OpenAI API, and proposes concrete actions.',
      'Features: emotion and stress detection, an empathetic chat companion, a study coach generating work/break sessions, a personalized daily routine based on energy level, eye-care alerts for screen fatigue, and a history of emotional states.',
      'Stack: React frontend, FastAPI backend, OpenAI API, SQLite.',
    ],
    // Code link hidden until the backend is pushed to the repo:
    // codeUrl: 'https://github.com/NAWAL-EL-AARAJ/AGENT-IA---MindSync-HACKATHON-',
    noLinkNote: 'Code available on request',
    badge: 'Hackathon',
    context: 'BDCC2 AI Hackathon · team of 2',
  },
  {
    id: 'bigdata-academic',
    title: 'Big Data Platform for Academic Data',
    period: 'Jun 2026',
    categories: ['Data'],
    pitch: 'A Medallion-architecture data platform turning raw academic data into dashboards, deployed on Oracle Cloud.',
    bullets: [
      'Bronze, Silver and Gold layers built with Spark and Delta Lake on MinIO.',
      'Pipeline orchestrated by Apache Airflow.',
      'Visualized in Apache Superset; deployed with Docker on an Oracle Cloud VM.',
    ],
    tags: ['Spark', 'Delta Lake', 'MinIO', 'Airflow', 'Superset', 'Docker', 'Oracle Cloud'],
    details: [
      'A data pipeline following the Medallion architecture: raw data lands in the Bronze layer, is cleaned and conformed in Silver, and aggregated into analysis-ready Gold tables.',
      'Processing with Apache Spark and Delta Lake, with object storage on MinIO; orchestration with Apache Airflow.',
      'Dashboards in Apache Superset. The whole platform runs in Docker containers on an Oracle Cloud virtual machine.',
    ],
    noLinkNote: 'Code available on request',
  },
  {
    id: 'smartedu',
    title: 'SmartEdu — School Management System',
    period: 'Feb 2025 – Jun 2025',
    categories: ['Full-Stack'],
    pitch: 'A school management web app for attendance, grades and courses, built in a team of 4.',
    bullets: [
      'Attendance tracking, grade management and course management.',
      'Role-based access for the different school users.',
      'React frontend, Node.js backend and MySQL database.',
    ],
    tags: ['React', 'Node.js', 'MySQL'],
    details: [
      'A web application to manage attendance, grades and courses, with role-based access for the different users of the school.',
      'Built in a team of 4 with a React frontend, a Node.js backend and a MySQL database.',
    ],
    noLinkNote: 'Code available on request',
    context: 'Academic project · team of 4',
  },
]

// ── Skills ─────────────────────────────────────────────────

export type SkillKey = 'languages' | 'backend' | 'frontend' | 'databases' | 'data-ai' | 'devops' | 'methods' | 'soft'

export const skills: Array<{ key: SkillKey; group: string; items: string[] }> = [
  { key: 'languages', group: 'Languages', items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'C'] },
  {
    key: 'backend',
    group: 'Backend',
    items: ['Spring Boot', 'Spring Security', 'FastAPI', 'Node.js', 'REST APIs', 'JWT', 'Swagger (OpenAPI)', 'JasperReports'],
  },
  { key: 'frontend', group: 'Frontend', items: ['React', 'Next.js', 'Angular', 'Tailwind CSS', 'Chart.js'] },
  { key: 'databases', group: 'Databases', items: ['MySQL', 'MongoDB', 'Supabase', 'Firebase'] },
  {
    key: 'data-ai',
    group: 'Data & AI',
    items: ['Kafka', 'Spark', 'Delta Lake', 'MinIO', 'Superset', 'Pandas', 'Scikit-learn', 'Machine Learning', 'LLM', 'RAG'],
  },
  {
    key: 'devops',
    group: 'DevOps & Cloud',
    items: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'Oracle Cloud', 'AWS (Academy)', 'Vercel', 'Apache Airflow'],
  },
  { key: 'methods', group: 'Methodologies & Tools', items: ['Agile', 'Scrum', 'Jira', 'Trello'] },
  { key: 'soft', group: 'Soft skills', items: ['Teamwork', 'Communication', 'Critical thinking', 'Autonomy', 'Rigor'] },
]

// ── Certifications ─────────────────────────────────────────

export const certFilters: Array<'All' | CertIssuer> = ['All', 'AWS', 'Cisco', 'Other']

export const certifications: Certification[] = [
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', issuerGroup: 'Cisco', date: '2026-10-09', slug: 'intro-cybersecurity' },
  { name: 'Data Analytics Essentials', issuer: 'Cisco Networking Academy', issuerGroup: 'Cisco', date: '2026-05-11', slug: 'data-analytics-essentials' },
  { name: 'AWS Academy Graduate — Data Engineering', issuer: 'Amazon Web Services', issuerGroup: 'AWS', date: '2026-04-22', slug: 'aws-data-engineering' },
  { name: 'English for IT 1', issuer: 'Cisco Networking Academy', issuerGroup: 'Cisco', date: '2026-04-20', slug: 'english-for-it-1' },
  { name: 'Introduction to Data Science', issuer: 'Cisco Networking Academy', issuerGroup: 'Cisco', date: '2026-04-20', slug: 'intro-data-science' },
  { name: 'AWS Academy Graduate — Cloud Foundations', issuer: 'Amazon Web Services', issuerGroup: 'AWS', date: '2026-01-02', slug: 'aws-cloud-foundations' },
  { name: 'Linux Essentials', issuer: 'Cisco Networking Academy', issuerGroup: 'Cisco', date: '2025-06-02', slug: 'linux-essentials' },
  { name: 'Linux Unhatched', issuer: 'Cisco Networking Academy', issuerGroup: 'Cisco', date: '2025-05-24', slug: 'linux-unhatched' },
  { name: 'CCNA: Introduction to Networks', issuer: 'Cisco Networking Academy', issuerGroup: 'Cisco', date: '2025-03-05', slug: 'ccna-itn' },
  { name: 'Python Essentials 2', issuer: 'Cisco Networking Academy', issuerGroup: 'Cisco', date: '2025-02-27', slug: 'python-essentials-2' },
  // TODO: add date
  { name: 'Python Essentials 1', issuer: 'Cisco Networking Academy', issuerGroup: 'Cisco', date: '', slug: 'python-essentials-1' },
  // TODO: add date
  { name: 'Agile and Scrum', issuer: 'Coursera', issuerGroup: 'Other', date: '', slug: 'agile-scrum' },
]

/**
 * Badge images: drop files named `<slug>.png` (or .webp/.svg) into public/badges/
 * and list the slugs here. Slugs not listed get a styled generated badge.
 */
export const badgeImages: Record<string, string> = {
  // 'aws-cloud-foundations': '/badges/aws-cloud-foundations.png',
}

// ── Languages ──────────────────────────────────────────────

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'French', level: 'Fluent' },
  { name: 'English', level: 'Advanced' },
  { name: 'Spanish', level: 'B1 (DELE)' },
]

// ── Navigation ─────────────────────────────────────────────

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

// ── Bundle (used by the language switcher) ────────────────

export const content = {
  profile,
  about,
  experience,
  education,
  projects,
  skills,
  certifications,
  languages,
  navItems,
}

export type Content = typeof content
