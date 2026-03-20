// ─── Types ────────────────────────────────────────────────────────────────────

export type JobType = "Full-time" | "Remote" | "Hybrid";

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: JobType;
  description: string;
  requirements: string[];
  niceToHave: string[];
  posted: string; // ISO 8601 date string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

export const jobs: Job[] = [
  {
    id: "job-001",
    title: "Senior React Developer",
    department: "Web Engineering",
    location: "Bengaluru, India / Remote",
    type: "Remote",
    description:
      "We are looking for a Senior React Developer to join our web engineering practice and lead the frontend delivery on complex SaaS and enterprise web projects. You will work closely with our UX team and backend engineers to build highly performant, accessible, and maintainable user interfaces used by tens of thousands of users. You will also mentor junior engineers and contribute to our internal component library and engineering standards.",
    requirements: [
      "5+ years of professional frontend development experience with at least 3 years focused on React",
      "Deep knowledge of TypeScript and modern JavaScript (ES2022+), including async patterns and module systems",
      "Proficiency with Next.js (App Router) including SSR, SSG, ISR, and streaming patterns",
      "Strong understanding of CSS architecture — experience with Tailwind CSS, CSS Modules, or styled-components",
      "Experience writing unit and integration tests (Vitest or Jest) and end-to-end tests (Playwright or Cypress)",
      "Familiarity with REST and GraphQL API consumption, including caching strategies (React Query, Apollo Client)",
      "Good communication skills and ability to work asynchronously across time zones",
    ],
    niceToHave: [
      "Experience with animation libraries such as Framer Motion or GSAP",
      "Contributions to open-source projects or a public portfolio demonstrating UI engineering quality",
      "Familiarity with accessibility (WCAG 2.1) and tooling (axe-core, screen reader testing)",
      "Experience with Storybook for component documentation and design system maintenance",
    ],
    posted: "2026-03-01T00:00:00.000Z",
  },
  {
    id: "job-002",
    title: "AI/ML Engineer",
    department: "Agentic AI",
    location: "Bengaluru, India / Remote",
    type: "Remote",
    description:
      "Abstriq's AI practice is growing rapidly and we need an experienced AI/ML Engineer to help design and build production AI systems for our clients. You will work on agentic architectures, RAG pipelines, fine-tuned models, and computer vision systems — moving projects from proof-of-concept to robust production deployment. This is a hands-on engineering role, not a research role; we care deeply about reliability, cost, latency, and measurable quality.",
    requirements: [
      "3+ years of professional ML engineering or applied AI research experience",
      "Strong Python skills and experience with PyTorch or TensorFlow for model development and fine-tuning",
      "Hands-on experience building RAG pipelines using LangChain, LlamaIndex, or equivalent frameworks",
      "Experience working with LLM APIs (OpenAI, Anthropic, Google Gemini) and managing prompt engineering at production scale",
      "Familiarity with vector databases (Pinecone, Weaviate, Qdrant, pgvector) and embedding models",
      "Understanding of MLOps concepts: experiment tracking (MLflow, W&B), model versioning, and deployment pipelines",
    ],
    niceToHave: [
      "Experience fine-tuning open-source LLMs (Llama, Mistral) using LoRA or QLoRA",
      "Computer vision experience using YOLO, Detectron2, or similar frameworks",
      "Publications or public projects demonstrating AI/ML work",
      "Experience with AI evaluation frameworks and building automated quality benchmarks",
    ],
    posted: "2026-03-05T00:00:00.000Z",
  },
  {
    id: "job-003",
    title: "Full-Stack Developer",
    department: "Web Engineering",
    location: "Bengaluru, India",
    type: "Hybrid",
    description:
      "We are hiring a Full-Stack Developer to work across the complete application stack on a variety of client projects spanning web applications, APIs, and backend services. You will collaborate with senior engineers, designers, and project managers, and you will be expected to contribute to architecture discussions, not just task execution. This role suits someone who is deeply curious about technology, takes ownership seriously, and enjoys working on problems that actually matter to real businesses.",
    requirements: [
      "3+ years of professional software development experience in a full-stack capacity",
      "Solid proficiency in React or Next.js for frontend development",
      "Backend experience with Node.js (Express or NestJS) or Python (Django or FastAPI)",
      "Comfortable working with relational databases (PostgreSQL or MySQL) including query optimisation",
      "Experience with RESTful API design, authentication (JWT, OAuth 2.0), and API security best practices",
      "Working knowledge of Docker and basic CI/CD pipeline concepts (GitHub Actions or GitLab CI)",
    ],
    niceToHave: [
      "Experience with MongoDB or other NoSQL databases",
      "Exposure to cloud platforms (AWS, GCP, or Azure) beyond basic deployment",
      "Understanding of software testing strategies and TDD or BDD approaches",
      "Prior experience in a software consultancy or agency environment",
    ],
    posted: "2026-02-20T00:00:00.000Z",
  },
  {
    id: "job-004",
    title: "Industrial Automation Engineer",
    department: "Industrial Automation",
    location: "Pune, India",
    type: "Full-time",
    description:
      "Abstriq's industrial practice is expanding and we are looking for an experienced Automation Engineer to join our team in Pune. You will design, program, and commission PLC/SCADA systems for manufacturing clients across India and abroad, contribute to IIoT solution architecture, and participate in on-site installation and commissioning. This role requires travel to client sites (approximately 30% of time) and comfort working in industrial environments.",
    requirements: [
      "4+ years of hands-on PLC programming experience with Siemens TIA Portal (S7-1200/1500) or Allen-Bradley Studio 5000",
      "Experience designing and configuring SCADA systems (Ignition, WinCC, or FactoryTalk)",
      "Understanding of industrial communication protocols: OPC-UA, Modbus TCP, PROFINET, or EtherNet/IP",
      "Ability to read and interpret electrical schematics, P&ID diagrams, and control system drawings",
      "Experience with control panel design and hardware specification (field devices, VFDs, HMIs)",
      "Strong problem-solving skills and ability to perform fault diagnosis on live production systems",
    ],
    niceToHave: [
      "Siemens TIA Portal Level 2 certification or Rockwell ControlLogix certification",
      "Experience with IIoT platforms and edge-to-cloud architectures (Azure IoT Hub, AWS IoT Core)",
      "Knowledge of functional safety standards (IEC 62061, ISO 13849)",
      "Familiarity with MQTT, Node-RED, or industrial edge computing platforms",
    ],
    posted: "2026-02-15T00:00:00.000Z",
  },
  {
    id: "job-005",
    title: "UI/UX Designer",
    department: "Design",
    location: "Bengaluru, India / Remote",
    type: "Remote",
    description:
      "We are looking for a skilled UI/UX Designer who can bridge user insight and visual craft to produce designs that are both beautiful and genuinely usable. You will work on web apps, mobile applications, and e-commerce storefronts across a range of industries — collaborating closely with engineering, product, and client teams. You should be comfortable owning the full design process from user research through to production-ready Figma deliverables.",
    requirements: [
      "4+ years of professional UI/UX design experience with a portfolio demonstrating shipped digital products",
      "Expert-level Figma skills including component-based design systems, auto-layout, and developer handoff",
      "Experience conducting user research: interviews, usability testing, and translating findings into design decisions",
      "Strong visual design fundamentals: typography, colour theory, spacing, and responsive layout",
      "Ability to produce UX artefacts: user flows, wireframes, journey maps, and interactive prototypes",
      "Comfortable working in an agile environment with engineering teams and giving/receiving design critique",
    ],
    niceToHave: [
      "Experience designing for mobile native apps (iOS HIG and Material Design guidelines)",
      "Familiarity with front-end fundamentals (HTML, CSS, basic JavaScript) to design with engineering constraints in mind",
      "Motion design skills using Figma Smart Animate, Principle, or Framer",
      "Experience with accessibility design and WCAG 2.1 compliance",
    ],
    posted: "2026-03-10T00:00:00.000Z",
  },
  {
    id: "job-006",
    title: "DevOps Engineer",
    department: "Platform Engineering",
    location: "Bengaluru, India / Remote",
    type: "Hybrid",
    description:
      "We are hiring a DevOps Engineer to own and evolve the infrastructure and deployment platform that underpins Abstriq's client projects and internal systems. You will build CI/CD pipelines, manage Kubernetes clusters, implement observability stacks, and drive a culture of infrastructure-as-code across our engineering organisation. This is a high-impact role with significant autonomy and a clear path to a Platform Engineering Lead position.",
    requirements: [
      "4+ years of DevOps or platform engineering experience in a production environment",
      "Strong experience with AWS or GCP — including compute (EC2/EKS or GCE/GKE), networking, IAM, and storage",
      "Proficiency with Kubernetes: cluster management, Helm charts, RBAC, resource policies, and autoscaling",
      "Infrastructure-as-Code experience using Terraform (preferred) or Pulumi",
      "CI/CD pipeline expertise with GitHub Actions, GitLab CI, or CircleCI",
      "Observability experience: implementing and operating Prometheus, Grafana, and centralized log aggregation (ELK or Loki)",
    ],
    niceToHave: [
      "AWS Certified DevOps Engineer – Professional or Google Professional DevOps Engineer certification",
      "Experience with service mesh technologies (Istio or Linkerd)",
      "Security engineering experience: secrets management (Vault), container image scanning, and SAST/DAST integration",
      "Experience with cost optimisation on cloud platforms (FinOps practices)",
    ],
    posted: "2026-03-08T00:00:00.000Z",
  },
];

export default jobs;
