export const profile = {
  name: 'Siddharth Singh',
  role: 'Junior DevOps Engineer',
  tagline: 'Cloud & CI/CD',
  location: 'Bhopal, Madhya Pradesh',
  phone: '+91 6261653371',
  phoneHref: 'tel:+916261653371',
  email: 'siddharth.ss169ss@gmail.com',
  github: 'https://github.com/Siddharthss123ss',
  githubHandle: 'github.com/Siddharthss123ss',
  linkedin: 'https://www.linkedin.com/in/siddharth-singh-5b343228a',
  linkedinHandle: 'linkedin.com/in/siddharth-singh-5b343228a',
  availability: 'Open to Junior DevOps, Cloud & SRE Roles',
  summary:
    'Aspiring Junior DevOps Engineer with a Master of Computer Applications and 3 months of internship experience as a Software Development Trainee (DevOps) at Hambire Solutions. Hands-on exposure to AWS-based deployment workflows and building a GitHub Actions CI/CD pipeline, along with personal project experience deploying a 3-tier web application. Familiar with Linux, Docker, Kubernetes, Git, and cloud fundamentals; eager to contribute to automation, deployments, and reliable application delivery.',
};

export const heroMetrics = [
  {
    value: '3 Mo',
    label: 'DevOps Internship',
    sublabel: 'Hambire Solutions',
  },
  {
    value: '300+',
    label: 'DSA Problems',
    sublabel: 'LeetCode & Coding Studio',
  },
  {
    value: 'MCA 2025',
    label: 'UIT RGPV Bhopal',
    sublabel: 'Postgraduate in CS',
  },
  {
    value: 'AWS + CI/CD',
    label: 'Cloud & Automation',
    sublabel: 'GitHub Actions & Docker',
  },
];

export const experience = [
  {
    role: 'Software Development Trainee (DevOps)',
    company: 'Hambire Solutions',
    period: 'June 2026 – September 2026',
    duration: '3-Month Internship',
    type: 'Cloud & Release Automation',
    highlights: [
      'Completed a 3-month internship contributing to software development, application testing, debugging, and feature validation.',
      'Worked with the team on an AWS-based application deployment workflow and configured a CI/CD pipeline using GitHub Actions.',
      'Supported automation of application build and deployment steps, helping streamline the release workflow.',
      'Collaborated with developers on backend API integration, database-related functionality, and issue resolution.',
      'Used Git and GitHub for version control and coordinated code changes with the development team.',
    ],
    stack: ['AWS', 'GitHub Actions', 'CI/CD', 'Git & GitHub', 'Backend APIs', 'Testing & Debugging'],
    workflowSteps: [
      { step: '01', title: 'Code & PR', detail: 'Coordinated Git & GitHub branches with developers' },
      { step: '02', title: 'CI Validation', detail: 'Automated build, test & feature validation checks' },
      { step: '03', title: 'CD Pipeline', detail: 'GitHub Actions workflow removing manual steps' },
      { step: '04', title: 'AWS Target', detail: 'Streamlined deployment to AWS environment' },
    ],
  },
];

export const skillCategories = [
  { id: 'all', label: 'All Stack' },
  { id: 'cloud', label: 'Cloud & IaC' },
  { id: 'cicd', label: 'CI/CD & Git' },
  { id: 'containers', label: 'Containers & K8s' },
  { id: 'scripting', label: 'Linux & Scripting' },
  { id: 'development', label: 'Dev & Database' },
];

export const skills = [
  {
    name: 'AWS (EC2, S3, IAM, VPC)',
    category: 'cloud',
    tag: 'Core Cloud',
    detail: 'Compute instances, object storage, access policies, and virtual private networking.',
  },
  {
    name: 'Terraform',
    category: 'cloud',
    tag: 'Fundamentals',
    detail: 'Declarative Infrastructure as Code basics for repeatable cloud provisioning.',
  },
  {
    name: 'GitHub Actions',
    category: 'cicd',
    tag: 'Production Internship',
    detail: 'Built automated repository-driven CI/CD pipelines targeting AWS environments.',
  },
  {
    name: 'Git & GitHub',
    category: 'cicd',
    tag: 'Daily Workflow',
    detail: 'Branching, PR coordination, release tagging, and collaborative version control.',
  },
  {
    name: 'Jenkins',
    category: 'cicd',
    tag: 'Familiarity',
    detail: 'Understanding of pipeline jobs, build agents, and automated release stages.',
  },
  {
    name: 'Docker & Docker Compose',
    category: 'containers',
    tag: 'Containerization',
    detail: 'Packaging apps into portable containers and orchestrating multi-service stacks.',
  },
  {
    name: 'Kubernetes',
    category: 'containers',
    tag: 'Orchestration',
    detail: 'Container scheduling, pods, services, and declarative workload concepts.',
  },
  {
    name: 'Linux (Ubuntu)',
    category: 'scripting',
    tag: 'OS Administration',
    detail: 'Shell navigation, permissions, process inspection, and server environment setup.',
  },
  {
    name: 'Bash Scripting',
    category: 'scripting',
    tag: 'Automation',
    detail: 'Writing shell commands and scripts for build, deployment, and troubleshooting tasks.',
  },
  {
    name: 'Python',
    category: 'scripting',
    tag: 'Basics',
    detail: 'Scripting fundamentals for automation utilities and problem solving.',
  },
  {
    name: 'Node.js & JavaScript',
    category: 'development',
    tag: 'Backend & Runtime',
    detail: 'REST API integration, server-side logic, and full-stack web delivery.',
  },
  {
    name: 'React.js',
    category: 'development',
    tag: 'Frontend',
    detail: 'Component-driven UI development and modern single-page web applications.',
  },
  {
    name: 'MySQL',
    category: 'development',
    tag: 'Relational DB',
    detail: 'Schema design, queries, and backend database connectivity.',
  },
];

export const projects = [
  {
    id: 'aws-cicd',
    title: 'AWS CI/CD Pipeline',
    subtitle: 'Hambire Solutions • GitHub Actions',
    badge: 'CI/CD Automation',
    summary:
      'Configured a repository-driven GitHub Actions workflow targeting the company AWS environment to automate application build and deployment steps.',
    highlights: [
      'Configured a GitHub Actions workflow for an application deployment process targeting the company AWS environment.',
      'Worked with repository-driven automation to reduce manual steps in the build and deployment workflow.',
      'Integrated validation checks and coordinated release commits via Git and GitHub.',
    ],
    technologies: ['GitHub Actions', 'AWS', 'CI/CD', 'Git', 'YAML Workflows'],
    diagramTitle: 'Automated Release Pipeline',
    diagramNodes: [
      { stage: 'Trigger', label: 'git push / PR', status: 'Event', desc: 'Repository webhook fires on main branch update' },
      { stage: 'Build', label: 'Build & Test', status: 'CI Runner', desc: 'Installs dependencies, validates build & tests' },
      { stage: 'Package', label: 'Config & Env', status: 'Secure Secrets', desc: 'Applies environment vars & deployment bundle' },
      { stage: 'Deploy', label: 'AWS Target', status: 'Live Release', desc: 'Automated rollout to AWS infrastructure' },
    ],
    codeSnippet: `name: Deploy to AWS
on:
  push:
    branches: [ main ]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build & Validate
        run: npm ci && npm run build
      - name: Deploy to AWS Environment
        run: echo "Deploying verified artifact to AWS..."`,
    github: 'https://github.com/Siddharthss123ss',
  },
  {
    id: 'three-tier-app',
    title: '3-Tier Web Application',
    subtitle: 'Personal Project • Deployment & Hosting',
    badge: 'System Architecture',
    summary:
      'Built and deployed a 3-tier web application separating presentation, application, and database layers, hosted on Vercel with structured environment configuration.',
    highlights: [
      'Built a 3-tier web application with separate presentation, application, and database layers.',
      'Deployed the project website on Vercel and worked through the application deployment and hosting workflow.',
      'Practised application architecture, environment configuration, and deployment troubleshooting.',
    ],
    technologies: ['3-Tier Architecture', 'Vercel', 'Env Config', 'Frontend', 'API Layer', 'Database'],
    diagramTitle: '3-Tier Decoupled Architecture',
    diagramNodes: [
      { stage: 'Tier 1', label: 'Presentation Layer', status: 'Vercel Edge', desc: 'Responsive client UI served globally' },
      { stage: 'Tier 2', label: 'Application Layer', status: 'API & Logic', desc: 'Request routing, validation & business rules' },
      { stage: 'Tier 3', label: 'Database Layer', status: 'Data Store', desc: 'Structured persistence separated from UI' },
      { stage: 'Ops', label: 'Env & Troubleshooting', status: 'Config', desc: 'Environment variables, build logs & hosting checks' },
    ],
    codeSnippet: `# 3-Tier Deployment Checklist
TIER_1_UI="Vercel Production Edge"
TIER_2_API="Isolated Application Service"
TIER_3_DB="Dedicated Database Tier"
ENV_VALIDATION="Verified secrets & runtime configs"`,
    github: 'https://github.com/Siddharthss123ss',
  },
  {
    id: 'hajela-hms',
    title: 'Hajela Hospital Management System',
    subtitle: 'Web Application • Node.js & MySQL',
    badge: 'Full-Stack & DB',
    summary:
      'Developed a responsive hospital management web application powered by a Node.js backend and MySQL relational database.',
    highlights: [
      'Developed a hospital management web application using Node.js and MySQL.',
      'Built a clean, responsive frontend interface using HTML, CSS, and JavaScript.',
      'Implemented backend data workflows connecting frontend views with MySQL persistence.',
    ],
    technologies: ['Node.js', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    diagramTitle: 'Application Request Flow',
    diagramNodes: [
      { stage: 'Client', label: 'HTML / CSS / JS', status: 'Responsive UI', desc: 'Hospital staff & patient portal views' },
      { stage: 'Server', label: 'Node.js Runtime', status: 'Backend', desc: 'Handles routing, validation & API endpoints' },
      { stage: 'Storage', label: 'MySQL Database', status: 'Relational', desc: 'Structured records & transactional queries' },
    ],
    codeSnippet: `// Node.js + MySQL Integration Layer
const mysql = require('mysql2/promise');
// Structured endpoints for hospital records,
// responsive UI requests -> Node API -> MySQL`,
    github: 'https://github.com/Siddharthss123ss',
  },
];

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'University Institute of Technology, RGPV, Bhopal',
    year: '2025',
    detail: 'Postgraduate degree focused on software systems, algorithms, databases, and cloud computing.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Makhanlal Chaturvedi University',
    year: 'CGPA: 7.83',
    detail: 'Undergraduate foundation in computer science, programming, and web technologies.',
  },
];

export const additionalHighlights = [
  {
    title: '300+ DSA Problems Solved',
    platform: 'Coding Studio & LeetCode',
    description:
      'Consistent algorithmic problem solving strengthening debugging speed, complexity analysis, and backend logic.',
  },
  {
    title: 'Captain, UIT RGPV Cricket Team',
    platform: 'University Leadership',
    description:
      'Led team strategy, coordination, and high-pressure match decisions — habits that translate directly into incident response and collaborative engineering.',
  },
];
