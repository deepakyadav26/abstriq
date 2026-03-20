// ─── Types ────────────────────────────────────────────────────────────────────

export interface TechGroup {
  category: string;
  items: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  detail: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ServiceStat {
  label: string;
  value: string;
  description: string;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  icon: string;
  shortDescription: string;
  longDescription: string;
  features: string[];
  techStack: TechGroup[];
  process: ProcessStep[];
  faqs: FAQ[];
  caseStudyIds: string[];
  stats: ServiceStat[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

export const services: Service[] = [
  {
    id: "svc-001",
    name: "Web Development",
    slug: "web-development",
    icon: "Globe",
    shortDescription:
      "We architect and build high-performance websites and web applications — from polished marketing sites and SaaS dashboards to enterprise portals and headless commerce storefronts. Every project is built for speed, accessibility, and long-term maintainability.",
    longDescription: `In today's digital-first world, your website is the front door to your business. Abstriq's web development practice combines engineering rigour with design craft to deliver web experiences that convert visitors, retain users, and scale without drama. Whether you need a conversion-optimised landing page live in two weeks or a multi-tenant SaaS platform architected for a million concurrent users, our cross-functional teams handle every layer of the stack.

We are framework-agnostic but opinionated about quality. Our default stack of choice — Next.js, TypeScript, Tailwind CSS, and PostgreSQL or MongoDB — reflects years of production experience and an obsession with Developer Experience (DX) that translates directly into faster iteration and lower maintenance cost for you. For content-heavy properties, we lean on headless CMS platforms like Contentful, Sanity, or Strapi so that non-technical teams can ship content without waiting for a developer.

Performance is not an afterthought. Every project ships with Lighthouse audits baked into the CI pipeline, Core Web Vitals monitoring, and an image and asset optimisation strategy that keeps Time-to-Interactive under two seconds on 4G. We also implement structured data, semantic HTML, and server-side rendering where appropriate — giving you an SEO foundation that compounds over time.

Security and compliance are addressed from day one. Our engineers follow OWASP guidelines, implement robust authentication flows (OAuth 2.0, magic links, MFA), and conduct dependency audits before every release. For clients in regulated industries we can provide SOC 2-aligned development workflows, GDPR-compliant data handling, and HIPAA-ready architectures on request.`,
    features: [
      "Corporate & marketing websites with CMS integration",
      "SaaS platforms with multi-tenancy and role-based access control",
      "Progressive Web Apps (PWA) with offline capability",
      "High-conversion landing pages with A/B testing hooks",
      "Customer & partner portals with real-time dashboards",
      "RESTful and GraphQL API development",
      "Full website redesign and performance audits",
      "JAMstack and headless CMS architectures",
      "Micro-frontend architectures for large enterprise teams",
      "Web accessibility (WCAG 2.1 AA) compliance",
    ],
    techStack: [
      {
        category: "Frontend Frameworks",
        items: ["Next.js 14", "React 18", "Vue 3", "Nuxt 3", "SvelteKit"],
      },
      {
        category: "Styling & UI",
        items: [
          "Tailwind CSS",
          "Shadcn UI",
          "Radix UI",
          "Framer Motion",
          "GSAP",
        ],
      },
      {
        category: "Backend & API",
        items: [
          "Node.js",
          "Express",
          "NestJS",
          "Django",
          "Laravel",
          "Ruby on Rails",
        ],
      },
      {
        category: "Databases",
        items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Supabase"],
      },
      {
        category: "CMS & Headless",
        items: ["Contentful", "Sanity", "Strapi", "WordPress (headless)", "DatoCMS"],
      },
      {
        category: "Hosting & DevOps",
        items: ["Vercel", "AWS", "GCP", "Docker", "Kubernetes", "GitHub Actions"],
      },
    ],
    process: [
      {
        step: 1,
        title: "Discovery & Strategy",
        description: "Deep-dive into your business goals, users, and competitive landscape.",
        detail:
          "We run stakeholder workshops, review analytics, audit existing systems, and document functional and non-functional requirements. The output is a detailed Project Brief and a prioritised feature backlog so every subsequent decision is anchored to measurable business outcomes.",
      },
      {
        step: 2,
        title: "Architecture & Technical Design",
        description: "Select the right stack and design a scalable system blueprint.",
        detail:
          "Our architects produce an Application Architecture Document covering infrastructure, data models, API contracts, authentication strategy, and deployment pipeline. We identify third-party integrations and create proof-of-concept prototypes for any high-risk technical unknowns before a single production line is written.",
      },
      {
        step: 3,
        title: "UX Design & Prototyping",
        description: "Translate requirements into validated, interactive prototypes.",
        detail:
          "Our UX designers produce wireframes and high-fidelity Figma prototypes aligned to your brand system. We conduct usability testing with real users or internal reviewers to validate information architecture and key user flows before development begins, reducing costly rework.",
      },
      {
        step: 4,
        title: "Agile Development",
        description: "Two-week sprints with continuous integration and live preview URLs.",
        detail:
          "Development runs in two-week sprints. Every sprint closes with a demo, retrospective, and a staging deployment accessible via a shareable URL. We use GitHub for version control, Jira or Linear for issue tracking, and Slack for async communication, with a dedicated project manager keeping you informed without overwhelming your inbox.",
      },
      {
        step: 5,
        title: "QA & Performance Testing",
        description: "Automated and manual testing across devices, browsers, and load scenarios.",
        detail:
          "Our QA engineers run end-to-end tests (Playwright), unit and integration tests (Vitest/Jest), cross-browser testing (BrowserStack), load testing (k6), and manual exploratory testing. Lighthouse and Core Web Vitals are checked on every pull request. No feature ships without a passing test suite.",
      },
      {
        step: 6,
        title: "Launch & Growth Support",
        description: "Zero-downtime deployment and post-launch monitoring.",
        detail:
          "We handle DNS cut-over, CDN configuration, and real-user monitoring setup (Sentry, Datadog). Post-launch, we offer retainer-based support covering bug fixes, dependency updates, performance tuning, and iterative feature development so your site keeps getting better over time.",
      },
    ],
    faqs: [
      {
        question: "How long does a typical web development project take?",
        answer:
          "Timelines vary by scope. A marketing website typically takes 4–6 weeks; a mid-complexity SaaS platform 3–5 months; a large enterprise application 6–12 months. After discovery, we provide a detailed project plan with clear milestones so you always know what's happening.",
      },
      {
        question: "Do you work with startups or only enterprise clients?",
        answer:
          "Both. Roughly 40% of our web clients are early-stage startups who need an MVP built fast and cheaply; the other 60% are mid-market and enterprise companies doing platform upgrades or new product builds. Our process scales accordingly.",
      },
      {
        question: "Can you redesign our existing website without disrupting business?",
        answer:
          "Yes. We follow a 'strangler fig' approach — building the new site in parallel on a subdomain and running both in tandem during QA. Traffic is only cut over once the new site passes all acceptance criteria, ensuring zero downtime and no SEO disruption.",
      },
      {
        question: "Will the website be optimised for search engines?",
        answer:
          "Absolutely. Technical SEO is built in by default: semantic HTML, server-side rendering for dynamic content, canonical tags, structured data (JSON-LD), XML sitemaps, and fast Core Web Vitals. We don't do ongoing SEO campaigns (that's a separate discipline) but we hand you a site that Google can crawl and rank.",
      },
      {
        question: "What if I need changes after the project is delivered?",
        answer:
          "We offer flexible post-launch support packages starting at 10 hours/month. For clients who prefer predictability, we have monthly retainer plans with defined response SLAs ranging from 4 hours (critical) to 2 business days (non-critical).",
      },
      {
        question: "Do you provide hosting services?",
        answer:
          "We don't resell hosting but we set everything up for you. Most of our web projects deploy to Vercel (for Next.js) or AWS/GCP for more complex infrastructure. We configure CI/CD, monitoring, alerting, and hand over full credentials to you at project close.",
      },
      {
        question: "How do you handle IP and code ownership?",
        answer:
          "All code we write for you is 100% yours. We transfer full IP rights on final payment. We use open-source libraries under permissive licences (MIT, Apache 2) and we document any exceptions in the project brief before starting.",
      },
      {
        question: "What is your pricing model?",
        answer:
          "We primarily work on fixed-price contracts for well-defined projects and time-and-materials for evolving scopes. After discovery, you receive a detailed quote with a project timeline, deliverables list, and payment milestones. There are no hidden fees.",
      },
    ],
    caseStudyIds: ["cs-001", "cs-005"],
    stats: [
      {
        label: "Websites Delivered",
        value: "200+",
        description: "Across 18 countries and 12 verticals",
      },
      {
        label: "Average Lighthouse Score",
        value: "96",
        description: "Performance, Accessibility, Best Practices, SEO",
      },
      {
        label: "Client Retention",
        value: "91%",
        description: "Clients who return for a second project within 18 months",
      },
      {
        label: "Uptime SLA",
        value: "99.9%",
        description: "Across all managed web properties",
      },
    ],
  },

  {
    id: "svc-002",
    name: "App Development",
    slug: "app-development",
    icon: "Smartphone",
    shortDescription:
      "From consumer apps to enterprise mobile platforms, we design and build iOS, Android, and cross-platform applications that users love and businesses rely on. Our mobile team covers the full lifecycle — strategy, design, engineering, and store submission.",
    longDescription: `Mobile is no longer a second screen — for most users it is the only screen. Abstriq's mobile practice builds applications that are fast, intuitive, and resilient in the real world: unreliable networks, interruptions, and every device configuration imaginable. We work across the full native and cross-platform spectrum so we can recommend and deliver the right approach for your use case rather than defaulting to a one-size-fits-all answer.

For pure performance and platform-native UX — think camera-intensive apps, AR features, or applications that need deep OS-level integrations — we build in Swift (iOS) and Kotlin (Android). For product teams who need to ship to both platforms simultaneously and maintain a single codebase, React Native and Flutter are exceptional choices that we have used in production for hundreds of thousands of users without compromise.

Enterprise mobile is a different beast. We have deep experience integrating with backend systems like SAP, Salesforce, and custom ERP/CRM through secure API gateways; implementing enterprise MDM policies (Intune, Jamf); and building offline-first architectures that keep field workers productive even without a signal. Our mobile QA process covers device fragmentation (1,000+ real devices via BrowserStack Device Farm), OS version coverage, memory leak detection, and battery usage profiling.

Post-launch, our team monitors crash rates (Sentry, Firebase Crashlytics), push notification deliverability, and app store ratings. We manage the full update and release cycle, including phased rollouts and feature flags so you can ship incrementally and roll back instantly if something unexpected surfaces.`,
    features: [
      "Native iOS development (Swift, SwiftUI)",
      "Native Android development (Kotlin, Jetpack Compose)",
      "Cross-platform apps with React Native or Flutter",
      "Enterprise mobile with MDM and SSO integration",
      "App modernisation and legacy code migration",
      "Wearable and IoT companion apps (watchOS, WearOS, BLE)",
      "Mobile UI/UX design and interactive prototyping",
      "App Store and Google Play submission and optimisation",
      "Offline-first architecture for field workforce apps",
      "Push notification and in-app messaging systems",
    ],
    techStack: [
      {
        category: "iOS",
        items: ["Swift", "SwiftUI", "UIKit", "Core Data", "ARKit", "HealthKit"],
      },
      {
        category: "Android",
        items: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "CameraX"],
      },
      {
        category: "Cross-Platform",
        items: ["React Native", "Flutter", "Expo", "Dart"],
      },
      {
        category: "Backend & APIs",
        items: ["Firebase", "Supabase", "GraphQL", "REST", "WebSockets", "gRPC"],
      },
      {
        category: "Testing & QA",
        items: ["XCTest", "Espresso", "Detox", "Maestro", "BrowserStack"],
      },
      {
        category: "Analytics & Monitoring",
        items: ["Firebase Analytics", "Mixpanel", "Sentry", "Crashlytics", "Amplitude"],
      },
    ],
    process: [
      {
        step: 1,
        title: "Product Discovery",
        description: "Define the app's purpose, audience, and success metrics.",
        detail:
          "We run a structured discovery sprint: user persona mapping, Jobs-to-Be-Done analysis, competitive teardown, and technical feasibility assessment. The output is a Product Requirements Document and a prioritised MVP feature set so development starts on solid ground.",
      },
      {
        step: 2,
        title: "Platform & Architecture Decision",
        description: "Choose between native, cross-platform, or hybrid with clear reasoning.",
        detail:
          "We present a Platform Recommendation Memo that weighs performance requirements, team capabilities, budget, timeline, and planned feature set. We document the trade-offs honestly — sometimes native is the only right answer; often cross-platform delivers 95% of the UX at 60% of the cost.",
      },
      {
        step: 3,
        title: "UX/UI Design",
        description: "Platform-native design that feels at home on iOS and Android.",
        detail:
          "Our mobile designers work in Figma following Apple HIG and Google Material 3 guidelines. We produce user flows, wireframes, and pixel-perfect hi-fi prototypes. Interactive prototypes are shared via Figma for stakeholder review before a single line of code is written.",
      },
      {
        step: 4,
        title: "Iterative Development",
        description: "Sprint-based development with TestFlight/Play Console betas.",
        detail:
          "We use two-week sprints with continuous delivery to internal and external beta channels. Stakeholders can install each sprint's build on their own devices, making feedback fast and concrete. Feature flags allow us to ship code continuously without exposing unfinished features.",
      },
      {
        step: 5,
        title: "Device & Performance QA",
        description: "Testing across hundreds of real devices and OS versions.",
        detail:
          "Our QA matrix covers the top 50 device-OS combinations on both platforms. We test for memory leaks (Instruments, Android Profiler), battery drain, startup time, and network edge cases. Automated UI tests run on every PR; manual exploratory testing runs before every beta and release.",
      },
      {
        step: 6,
        title: "Launch & App Store Optimisation",
        description: "Smooth store submission and post-launch growth support.",
        detail:
          "We handle App Store and Play Store submission, including metadata, screenshots, and app preview videos. Post-launch, we monitor ratings, respond to crash reports, and manage the update lifecycle. ASO (keyword optimisation, A/B testing screenshots) is available as an add-on to drive organic installs.",
      },
    ],
    faqs: [
      {
        question: "Should we build native or cross-platform?",
        answer:
          "It depends on your specific requirements. If you need deep OS integrations (ARKit, HealthKit, NFC writing), platform-specific animations, or maximum raw performance, native is the right choice. For most business applications, React Native or Flutter deliver a native-quality experience at significantly lower cost and faster time-to-market, with a single shared codebase.",
      },
      {
        question: "How much does it cost to build a mobile app?",
        answer:
          "A simple MVP with core features typically ranges from $25,000–$60,000 USD. A mid-complexity app with custom integrations and polished UX runs $60,000–$150,000. Enterprise applications with complex workflows and security requirements are scoped individually. We provide detailed fixed-price quotes after a discovery engagement.",
      },
      {
        question: "How long does it take to get an app on the App Store?",
        answer:
          "Apple's review process currently takes 1–3 business days for initial submissions and most updates. We factor this into the project timeline. We also maintain good standing with both app stores, which reduces rejection risk substantially.",
      },
      {
        question: "Can you integrate the app with our existing backend systems?",
        answer:
          "Yes. We have integrated mobile apps with SAP, Salesforce, Oracle, custom REST and GraphQL APIs, SOAP services, and legacy ERP systems. If your backend doesn't have a mobile-friendly API, we can build a lightweight API gateway or Backend-for-Frontend (BFF) layer.",
      },
      {
        question: "Do you offer app maintenance after launch?",
        answer:
          "Yes. We offer monthly maintenance retainers that cover OS update compatibility testing, dependency upgrades, bug fixes, performance tuning, and minor feature additions. We recommend budgeting roughly 15–20% of the initial build cost per year for ongoing maintenance.",
      },
      {
        question: "Can you take over an app that was built by another team?",
        answer:
          "Absolutely. We conduct a thorough code audit first to assess quality, test coverage, security posture, and technical debt. We then produce an honest report with our findings and a recommended remediation plan before taking on responsibility for the codebase.",
      },
      {
        question: "How do you handle app security?",
        answer:
          "Security is applied at every layer: certificate pinning, biometric authentication, encrypted local storage (Keychain/Keystore), obfuscated builds, and regular dependency audits. For apps handling sensitive data (healthcare, fintech), we follow OWASP Mobile Top 10 guidelines and can engage a third-party penetration tester.",
      },
      {
        question: "Can you build an app with offline functionality?",
        answer:
          "Yes. Offline-first design is a speciality of ours — particularly for field service, logistics, and healthcare use cases. We use SQLite, Realm, or platform-native storage with a synchronisation layer that reconciles local changes with the server when connectivity is restored, including conflict resolution strategies.",
      },
    ],
    caseStudyIds: ["cs-004"],
    stats: [
      {
        label: "Apps Shipped",
        value: "120+",
        description: "Live on App Store and Google Play",
      },
      {
        label: "Average App Store Rating",
        value: "4.7★",
        description: "Across all Abstriq-built applications",
      },
      {
        label: "Crash-Free Sessions",
        value: "99.4%",
        description: "Measured across production apps in the last 12 months",
      },
      {
        label: "Faster Time-to-Market",
        value: "40%",
        description: "Compared to in-house teams building from scratch",
      },
    ],
  },

  {
    id: "svc-003",
    name: "Agentic AI Solutions",
    slug: "agentic-ai-solutions",
    icon: "Brain",
    shortDescription:
      "We design and deploy autonomous AI agents that reason, plan, and execute multi-step tasks — going far beyond simple chatbots. Our AI practice covers LLM integration, RAG pipelines, workflow automation, computer vision, and bespoke AI consulting for businesses ready to move beyond the hype.",
    longDescription: `The AI landscape has shifted decisively from narrow, rule-based automation to systems that can perceive, reason, and act across complex environments with minimal human oversight. Abstriq's Agentic AI practice sits at the forefront of this shift — we build systems that don't just answer questions but actually complete work: browsing the web, writing and executing code, interfacing with external APIs, and coordinating with other agents to accomplish goals that would otherwise require hours of human effort.

Our work is grounded in the production realities that most AI projects ignore. Language model outputs are probabilistic; agent architectures must be designed for failure, equipped with human-in-the-loop checkpoints, and instrumented for observability. We instrument every agent with structured logging, latency tracing, and quality evaluation frameworks (LangSmith, Braintrust, custom evals) so you can measure and improve AI quality with the same rigour you apply to traditional software.

For clients with sensitive data, we build private, on-premise or VPC-hosted AI stacks — fine-tuned open-source models (Llama 3, Mistral, Qwen), vector databases running on your own infrastructure, and retrieval-augmented generation pipelines that never expose your proprietary data to public APIs. For clients who want to move fast, we integrate with OpenAI, Anthropic, and Google's flagship models with the appropriate data processing agreements in place.

We are technology-neutral: the right tool is the one that solves your problem reliably at an acceptable cost. That means we'll tell you when a simpler rule-based system beats a $0.01/call LLM invocation, and we'll tell you when the economics of a fine-tuned model outweigh a general-purpose API. That honesty is what turns AI projects into AI products.`,
    features: [
      "Autonomous AI agent development (ReAct, Plan-and-Execute, multi-agent)",
      "LLM integration and API orchestration (OpenAI, Anthropic, Gemini, open-source)",
      "Retrieval-Augmented Generation (RAG) pipelines and vector search",
      "Conversational AI and domain-specific chatbots",
      "Intelligent workflow automation and robotic process automation (RPA)",
      "Computer vision models for inspection, detection, and classification",
      "Natural language processing: sentiment analysis, entity extraction, summarisation",
      "AI consulting, architecture review, and proof-of-concept development",
      "Fine-tuning and training custom models on proprietary data",
      "AI observability, evaluation frameworks, and guardrail implementation",
    ],
    techStack: [
      {
        category: "LLM Providers & Models",
        items: [
          "OpenAI GPT-4o",
          "Anthropic Claude 3.5",
          "Google Gemini 1.5",
          "Llama 3",
          "Mistral",
        ],
      },
      {
        category: "Agent Frameworks",
        items: ["LangChain", "LangGraph", "AutoGen", "CrewAI", "Semantic Kernel"],
      },
      {
        category: "Vector Databases",
        items: ["Pinecone", "Weaviate", "Qdrant", "pgvector", "Chroma"],
      },
      {
        category: "ML & Vision",
        items: ["PyTorch", "TensorFlow", "Hugging Face", "YOLOv9", "OpenCV"],
      },
      {
        category: "Data & Orchestration",
        items: ["Apache Airflow", "Prefect", "dbt", "Snowflake", "BigQuery"],
      },
      {
        category: "Observability",
        items: ["LangSmith", "Braintrust", "Helicone", "Sentry", "Prometheus"],
      },
    ],
    process: [
      {
        step: 1,
        title: "AI Opportunity Assessment",
        description: "Identify high-value, high-feasibility AI use cases in your business.",
        detail:
          "We map your current workflows, identify repetitive cognitive tasks, and score potential AI applications on business value vs. implementation complexity. This produces an AI Roadmap with a recommended starting point — typically a focused proof-of-concept that delivers measurable value within 4–6 weeks.",
      },
      {
        step: 2,
        title: "Data & Model Strategy",
        description: "Assess data readiness and select the right model architecture.",
        detail:
          "We audit your data assets (quality, volume, access), determine whether a general-purpose LLM, a fine-tuned model, or a custom-trained model is appropriate, and design the data pipeline required to support the system. For RAG systems, we design the chunking, embedding, and retrieval strategy.",
      },
      {
        step: 3,
        title: "Proof of Concept",
        description: "Build a working prototype to validate feasibility and quality.",
        detail:
          "A focused 2–4 week PoC with real data and real users. We define success metrics upfront (accuracy, latency, cost per query) and measure rigorously. If the PoC doesn't meet the bar, we iterate or pivot — we'd rather tell you that on a PoC than after a six-month build.",
      },
      {
        step: 4,
        title: "Production Architecture",
        description: "Design a reliable, observable, and cost-efficient production system.",
        detail:
          "We architect the full production system: API design, caching and rate-limiting, fallback strategies, prompt management, evaluation pipelines, and human-review queues for low-confidence outputs. Security review covers data residency, PII handling, and output sanitisation.",
      },
      {
        step: 5,
        title: "Build, Evaluate, Iterate",
        description: "Develop in sprints with continuous evaluation benchmarks.",
        detail:
          "AI systems are never 'done' — quality improves as the model learns from production feedback. We build automated evaluation pipelines that score model outputs against a golden test set after every deployment, flagging regressions before they reach users.",
      },
      {
        step: 6,
        title: "Deployment & Continuous Improvement",
        description: "Deploy to production with monitoring, alerting, and model refresh cycles.",
        detail:
          "We deploy with full observability: token usage tracking, latency dashboards, cost-per-request monitoring, and user satisfaction signals. We establish a regular model refresh cadence — retraining or prompt-tuning as new data accumulates — to ensure quality doesn't degrade over time.",
      },
    ],
    faqs: [
      {
        question: "What is an 'agentic' AI system and how is it different from a chatbot?",
        answer:
          "A chatbot responds to a single message in isolation. An agentic AI system can plan a sequence of actions, use tools (search, code execution, API calls), remember context across a long task, and complete multi-step workflows autonomously. For example, an agent can receive a customer inquiry, look up their account history, draft a response, check it against policy, and send it — without human intervention at each step.",
      },
      {
        question: "Is my data safe if you use OpenAI or Anthropic APIs?",
        answer:
          "Both providers offer zero-data-retention API agreements for enterprise customers — your inputs are not used to train their models. We help you obtain and configure these agreements. For clients who require absolute data sovereignty, we build private AI stacks using open-source models on your own infrastructure.",
      },
      {
        question: "How accurate are AI systems you build?",
        answer:
          "Accuracy depends heavily on the task. For structured classification tasks, we typically achieve 95–99% accuracy. For open-ended generation (drafting, summarisation), quality is measured differently — through human preference ratings and task-completion benchmarks. We set realistic expectations during the PoC phase and never guarantee accuracy metrics without first seeing your data.",
      },
      {
        question: "How long does it take to build an AI agent?",
        answer:
          "A focused single-purpose agent (e.g., a customer support FAQ bot with RAG) can be built and deployed in 4–6 weeks. A multi-agent workflow automation system with integrations into multiple business systems typically takes 3–5 months. Complex enterprise AI platforms with custom model training are 6–12 month projects.",
      },
      {
        question: "Can AI replace our existing RPA tools?",
        answer:
          "In many cases, yes. Modern LLM-based agents can handle the unstructured inputs (emails, scanned documents, voice) that traditional RPA tools struggle with. We often build hybrid systems: RPA for high-volume, perfectly structured tasks; AI agents for the exception handling and unstructured workflow steps.",
      },
      {
        question: "Do you build computer vision systems?",
        answer:
          "Yes. We build vision systems for quality control (defect detection on production lines), document processing (OCR and structured data extraction), facial analysis, and object detection/tracking. We work with both pre-trained models (fine-tuned on your data) and custom-trained architectures for specialised use cases.",
      },
      {
        question: "What ongoing costs should we expect?",
        answer:
          "Ongoing costs include API fees (typically $0.001–$0.05 per query depending on model and complexity), infrastructure hosting (vector DB, compute), and maintenance. We optimise for cost during build — caching frequent queries, choosing the right model tier per task, and implementing semantic caching — to minimise your per-query cost without sacrificing quality.",
      },
      {
        question: "How do you prevent AI hallucinations?",
        answer:
          "We use several complementary strategies: RAG grounds model responses in your verified data; structured output parsing ensures responses conform to expected schemas; confidence scoring and fallback logic routes low-confidence responses to human review; automated evaluation pipelines catch hallucination patterns before they reach users; and output guardrails filter toxic or off-topic responses.",
      },
    ],
    caseStudyIds: ["cs-002"],
    stats: [
      {
        label: "AI Models Deployed",
        value: "60+",
        description: "In production across client environments",
      },
      {
        label: "Workflow Automation Rate",
        value: "78%",
        description: "Average manual task reduction post AI deployment",
      },
      {
        label: "Avg. ROI Delivered",
        value: "4.2x",
        description: "Measured over 12 months post-launch",
      },
      {
        label: "Processing Accuracy",
        value: "97.3%",
        description: "Average across deployed document and classification models",
      },
    ],
  },

  {
    id: "svc-004",
    name: "Industrial Automation",
    slug: "industrial-automation",
    icon: "Factory",
    shortDescription:
      "We modernise factory floors and industrial operations with PLC/SCADA systems, IIoT connectivity, robotics integration, digital twins, and AI-powered predictive maintenance — bridging the gap between operational technology and the digital world.",
    longDescription: `Manufacturing and industrial operations face a pivotal moment: the convergence of Operational Technology (OT) and Information Technology (IT) is unlocking levels of efficiency, quality, and agility that were simply not possible with legacy systems. Abstriq's Industrial Automation practice brings software engineering rigour to the factory floor — integrating seamlessly with existing control systems while building the data infrastructure that powers modern industrial AI.

We work across the full automation stack. At the edge, our engineers configure and program PLCs (Siemens, Allen-Bradley, Beckhoff) and SCADA systems, implement OPC-UA/DA protocols for equipment data collection, and deploy edge computing hardware (Siemens IPC, Advantech, Raspberry Pi CM4) that pre-processes sensor data locally before forwarding to the cloud. This edge-first architecture reduces latency, lowers bandwidth costs, and keeps operations running during internet outages.

In the cloud layer, we build historian databases, real-time dashboards (Grafana, custom React), and machine learning pipelines that turn raw sensor data into actionable insights: predicted time-to-failure for critical assets, anomaly alerts before quality defects reach the customer, and energy consumption optimisation recommendations. Our digital twin implementations allow engineers to simulate process changes virtually before committing to expensive physical reconfigurations.

Safety is non-negotiable. Every automation project follows IEC 62061 and ISO 13849 safety integrity level requirements. Our engineers are trained in functional safety and work closely with your HSE teams to ensure that automation enhancements never compromise personnel safety. We also follow ISA/IEC 62443 cybersecurity standards for OT networks to protect critical infrastructure from the growing threat of industrial cyberattacks.`,
    features: [
      "PLC programming and SCADA system design (Siemens, Rockwell, Beckhoff)",
      "IIoT platform development and edge-to-cloud connectivity",
      "Robotics integration and collaborative robot (cobot) deployment",
      "Manufacturing Execution System (MES) development and integration",
      "Digital twin modelling and simulation platforms",
      "Process automation and control loop optimisation",
      "AI-powered predictive maintenance and anomaly detection",
      "Computerised Maintenance Management System (CMMS) implementation",
      "OEE tracking and real-time production dashboards",
      "OT/IT network segmentation and ICS cybersecurity",
    ],
    techStack: [
      {
        category: "PLC & Control Systems",
        items: [
          "Siemens S7-1500/1200",
          "Allen-Bradley",
          "Beckhoff TwinCAT",
          "Mitsubishi",
          "Omron",
        ],
      },
      {
        category: "SCADA & HMI",
        items: ["Ignition (Inductive Automation)", "WinCC", "FactoryTalk", "Wonderware", "Grafana"],
      },
      {
        category: "IIoT & Protocols",
        items: ["OPC-UA", "MQTT", "Modbus TCP", "PROFINET", "EtherNet/IP", "Sparkplug B"],
      },
      {
        category: "Edge Computing",
        items: ["Siemens Industrial Edge", "AWS Greengrass", "Azure IoT Edge", "Node-RED"],
      },
      {
        category: "Cloud & Analytics",
        items: ["AWS IoT Core", "Azure IoT Hub", "InfluxDB", "TimescaleDB", "Apache Kafka"],
      },
      {
        category: "AI & ML",
        items: ["Python", "scikit-learn", "TensorFlow", "ONNX Runtime", "Apache Spark"],
      },
    ],
    process: [
      {
        step: 1,
        title: "Process & Plant Assessment",
        description: "On-site audit of equipment, workflows, and existing automation.",
        detail:
          "Our engineers visit your facility (or conduct a remote audit via video walkthrough) to document production processes, existing PLC/SCADA infrastructure, network topology, and pain points. We produce an Automation Opportunity Matrix ranking improvement areas by value and implementation complexity.",
      },
      {
        step: 2,
        title: "Automation Architecture Design",
        description: "Design the control architecture, data flow, and network topology.",
        detail:
          "We produce a detailed Automation Design Package: P&ID diagrams, network architecture drawing, hardware Bill of Materials, software specification, and safety risk assessment. The architecture is reviewed and approved by your engineering and HSE teams before any hardware is ordered.",
      },
      {
        step: 3,
        title: "Hardware Procurement & Factory Acceptance Testing",
        description: "Source, configure, and test all hardware in a controlled environment.",
        detail:
          "We manage hardware procurement through approved industrial distributors and conduct Factory Acceptance Testing (FAT) at our facility before shipping to site. All PLC programs and SCADA screens are tested against the process simulation so site installation is de-risked.",
      },
      {
        step: 4,
        title: "Site Installation & Commissioning",
        description: "On-site installation with zero-impact commissioning strategies.",
        detail:
          "Installation is scheduled around your production calendar to minimise downtime. We use shadow-mode commissioning wherever possible — running new systems in parallel with existing controls before cut-over. Site Acceptance Testing (SAT) is conducted with your operations team before handover.",
      },
      {
        step: 5,
        title: "Training & Knowledge Transfer",
        description: "Comprehensive operator and engineer training programmes.",
        detail:
          "We run structured training programmes for operators (HMI operation, alarm management), maintenance engineers (fault diagnosis, PLC troubleshooting), and IT/OT staff (network management, cybersecurity procedures). Training materials are provided in digital and physical formats.",
      },
      {
        step: 6,
        title: "Post-Commissioning Support & Continuous Improvement",
        description: "Ongoing monitoring, tuning, and iterative automation improvements.",
        detail:
          "We offer 24/7 remote monitoring and support during the warranty period (typically 12 months). Post-warranty support options include annual service contracts and retainer-based engineering support. We also run quarterly performance reviews to identify additional optimisation opportunities.",
      },
    ],
    faqs: [
      {
        question: "Do you work with all major PLC brands?",
        answer:
          "Yes. Our engineers are certified on Siemens (TIA Portal), Rockwell Automation (Studio 5000), Beckhoff (TwinCAT), Mitsubishi (GX Works), and Omron (Sysmac Studio). We also have experience with Schneider Electric, ABB, and several other brands. We can recommend the right platform for new installations or work with your existing infrastructure.",
      },
      {
        question: "How do you approach cybersecurity for OT networks?",
        answer:
          "We follow ISA/IEC 62443 standards: network segmentation (Purdue model), managed industrial firewalls (Fortinet, Cisco), role-based access control, encrypted communications where protocol supports it, and patch management policies that account for the sensitivity of OT environments. We never connect OT networks to the internet without appropriate demilitarised zones.",
      },
      {
        question: "What is a digital twin and do we actually need one?",
        answer:
          "A digital twin is a virtual replica of a physical asset or process that runs in real-time alongside the physical system, using sensor data to stay synchronised. It's genuinely valuable for complex processes where testing changes is dangerous or disruptive (chemical plants, high-speed manufacturing lines). For simpler systems, a well-instrumented SCADA with good historian data is often sufficient.",
      },
      {
        question: "Can you integrate our legacy machines with a modern IIoT platform?",
        answer:
          "Usually yes. Most legacy machines expose data through serial interfaces (RS-232/485, Modbus RTU), older Ethernet protocols, or raw I/O signals. We attach protocol converters or IoT gateways that translate these signals into modern formats (MQTT, OPC-UA) and forward them to your data platform.",
      },
      {
        question: "How do you handle production downtime during installation?",
        answer:
          "We plan all installation work around your production schedule and use shadow-mode commissioning wherever possible. For critical systems, we design hot-swap architectures that allow new controls to be installed while existing systems remain operational. Most of our projects are completed with less than 8 hours of planned downtime.",
      },
      {
        question: "What ROI can we expect from industrial automation?",
        answer:
          "Results vary by application, but typical outcomes include 15–25% reduction in unplanned downtime through predictive maintenance, 8–15% reduction in energy consumption through optimised control loops, and 20–40% improvement in OEE (Overall Equipment Effectiveness). We build an ROI model during the assessment phase so you have realistic projections before committing.",
      },
      {
        question: "Do you work with collaborative robots (cobots)?",
        answer:
          "Yes. We have deployment experience with Universal Robots (UR3–UR20), FANUC CRX series, and KUKA LBR iiwa. Cobot deployments include end-of-line inspection, machine tending, assembly assistance, and packing applications. We handle the full deployment: gripper selection, safety assessment, integration with production control systems, and operator training.",
      },
      {
        question: "What industries do you serve with automation solutions?",
        answer:
          "Our primary verticals are automotive components, food and beverage, pharmaceuticals, electronics manufacturing, plastics and packaging, and utilities (water/wastewater treatment). We also work with oil and gas, mining, and logistics (automated warehousing). Regulatory compliance experience includes FDA 21 CFR Part 11, GMP, and ATEX-rated environments.",
      },
    ],
    caseStudyIds: ["cs-003"],
    stats: [
      {
        label: "Automation Projects",
        value: "80+",
        description: "Completed across 12 countries",
      },
      {
        label: "OEE Improvement",
        value: "23%",
        description: "Average across manufacturing clients",
      },
      {
        label: "Downtime Reduction",
        value: "31%",
        description: "Via predictive maintenance implementations",
      },
      {
        label: "Energy Savings",
        value: "18%",
        description: "Average across process optimisation projects",
      },
    ],
  },

  {
    id: "svc-005",
    name: "E-commerce Development",
    slug: "ecommerce-development",
    icon: "ShoppingCart",
    shortDescription:
      "We build e-commerce experiences that sell — from custom-built platforms engineered for a specific vertical to expertly configured Shopify and WooCommerce stores. Our team covers every layer of the stack: storefront design, payment processing, inventory management, and conversion optimisation.",
    longDescription: `E-commerce is both the most competitive and the most rewarding space in web development. The difference between a store that converts at 1.5% and one that converts at 4% is not luck — it's the result of deliberate decisions about page speed, checkout friction, product discovery, trust signals, and mobile experience. Abstriq's e-commerce practice is built around this conversion-first philosophy.

We work across the full platform spectrum. For merchants who need speed-to-market and a robust ecosystem of apps, Shopify is often the right choice — and we build Shopify stores that go far beyond the default themes, with custom Liquid/React (Hydrogen) storefronts, custom checkout extensions, and integrations into ERPs, 3PLs, and marketing platforms. For merchants who need more control over data, hosting, and customisation, we build on WooCommerce, Magento, or fully custom stacks.

Headless commerce is where we're seeing the most exciting work. By separating the commerce backend (inventory, orders, pricing) from the presentation layer (the storefront), brands can deliver shopping experiences that are faster, more flexible, and consistent across web, mobile, and emerging channels like voice and AR. We build headless storefronts on Next.js and React, backed by commerce platforms like Shopify Plus, Commerce Layer, or custom APIs.

Payment infrastructure is never an afterthought. We integrate with Stripe, PayPal, Razorpay, Adyen, and regional payment methods that matter in your target markets — UPI for India, SEPA for Europe, ACH for the US. We implement 3D Secure, fraud scoring, and PCI DSS-compliant handling so that checkout is both frictionless and secure.`,
    features: [
      "Custom e-commerce platform development from scratch",
      "Shopify and Shopify Plus store development and migration",
      "WooCommerce development and optimisation",
      "Magento 2 development and upgrades",
      "Headless commerce with Next.js / React storefronts",
      "Payment gateway integration (Stripe, PayPal, Razorpay, Adyen)",
      "Native iOS and Android shopping apps",
      "E-commerce SEO and conversion rate optimisation (CRO)",
      "Product catalogue management and search (Algolia, Elasticsearch)",
      "Warehouse and inventory management system integration",
    ],
    techStack: [
      {
        category: "Platforms",
        items: ["Shopify Plus", "WooCommerce", "Magento 2", "BigCommerce", "Commerce Layer"],
      },
      {
        category: "Headless & Frontend",
        items: ["Next.js", "Hydrogen (Shopify)", "Storefront API", "React", "Remix"],
      },
      {
        category: "Payments",
        items: ["Stripe", "PayPal", "Adyen", "Razorpay", "Braintree", "Klarna"],
      },
      {
        category: "Search & Discovery",
        items: ["Algolia", "Elasticsearch", "Klevu", "Constructor.io"],
      },
      {
        category: "Marketing & Analytics",
        items: ["Google Analytics 4", "Segment", "Klaviyo", "Yotpo", "Meta Pixel"],
      },
      {
        category: "Integrations",
        items: ["NetSuite", "SAP", "ShipStation", "Brightpearl", "Returnly"],
      },
    ],
    process: [
      {
        step: 1,
        title: "Commerce Strategy",
        description: "Define your business model, target customer, and technology stack.",
        detail:
          "We map your product catalogue, fulfilment model, target geographies, and growth ambitions to identify the right platform and architecture. We produce a Commerce Blueprint document that covers platform selection rationale, integration requirements, and a phased launch roadmap.",
      },
      {
        step: 2,
        title: "UX & Conversion Design",
        description: "Design a buying journey optimised for conversion, not just aesthetics.",
        detail:
          "Our e-commerce designers are conversion specialists. We analyse your product category's benchmark conversion data, design simplified checkout flows, implement social proof (reviews, trust badges), and create mobile-first product pages that load in under 2 seconds — because every second of load time costs revenue.",
      },
      {
        step: 3,
        title: "Platform Configuration & Development",
        description: "Build and configure the platform to your exact specifications.",
        detail:
          "Platform configuration, custom theme or storefront development, payment gateway setup, shipping matrix configuration, tax rules, and third-party app/integration development. We follow platform best practices to ensure your store is maintainable and upgradable without costly rework.",
      },
      {
        step: 4,
        title: "Integrations & Data Migration",
        description: "Connect your existing systems and migrate product and order data.",
        detail:
          "We integrate ERP, CRM, PIM, WMS, and marketing platforms. If migrating from an existing store, we handle product, customer, and order data migration with full validation — ensuring no lost history and no broken redirects that would hurt SEO.",
      },
      {
        step: 5,
        title: "Performance & Security Hardening",
        description: "Achieve sub-2s load times and PCI DSS compliance.",
        detail:
          "Image CDN setup, lazy loading, code splitting, and Core Web Vitals optimisation. Security review covers PCI DSS scope, SQL injection prevention, CSRF protection, bot mitigation, and fraud rule configuration in the payment gateway.",
      },
      {
        step: 6,
        title: "Launch & Growth Optimisation",
        description: "Go live and begin iterating on conversion rate and revenue.",
        detail:
          "We manage the launch with load testing, DNS cut-over, and real-user monitoring. Post-launch, we offer CRO retainers: A/B testing checkout flows, product page layouts, and promotional mechanics using tools like VWO or Optimizely to systematically increase revenue without increasing traffic spend.",
      },
    ],
    faqs: [
      {
        question: "Should we use Shopify or build a custom platform?",
        answer:
          "For most merchants, especially those in growth mode, Shopify is the right choice — it handles infrastructure, security, and most app integrations out of the box, letting you focus on products and marketing. A custom platform makes sense when you have highly specific workflow requirements, need to own your data infrastructure completely, or are operating at a scale where Shopify's transaction fees make a custom solution economically justified (typically $10M+ annual GMV).",
      },
      {
        question: "How do you handle international e-commerce (multiple currencies, languages)?",
        answer:
          "We implement multi-currency and multi-language using Shopify Markets, WooCommerce Multilingual, or custom internationalisation at the application layer. This includes geo-based currency switching, translated product content, regional payment methods (UPI, iDEAL, SEPA), local tax rules, and localised fulfilment logic.",
      },
      {
        question: "Can you migrate our existing store to a new platform?",
        answer:
          "Yes. We have migrated stores from BigCommerce, Magento, WooCommerce, Volusion, and custom platforms to Shopify, WooCommerce, and custom builds. We migrate products, customers, orders, and reviews; implement 301 redirects to preserve SEO equity; and run parallel environments during QA to ensure nothing is lost.",
      },
      {
        question: "How do you optimise for conversion rate?",
        answer:
          "Our CRO process starts with analytics review (GA4, heatmaps, session recordings), identifies the biggest drop-off points in the funnel, and designs targeted experiments. Typical wins include simplified checkout (removing friction, adding buy-now-pay-later), improved product imagery and video, urgency and social proof elements, and personalised product recommendations.",
      },
      {
        question: "Do you offer ongoing support after launch?",
        answer:
          "Yes. We offer monthly retainers covering platform updates, security patches, performance monitoring, new feature development, and marketing season support (Black Friday prep is a speciality). We also offer emergency support SLAs for stores where downtime means direct revenue loss.",
      },
      {
        question: "Can you integrate our store with our ERP or warehouse system?",
        answer:
          "Absolutely. We have built integrations with NetSuite, SAP Business One, Microsoft Dynamics, Brightpearl, ShipStation, ShipBob, and custom WMS platforms. Integration covers real-time inventory sync, order routing, fulfilment status updates, and returns processing.",
      },
      {
        question: "How do you handle PCI DSS compliance?",
        answer:
          "For Shopify-based stores, Shopify handles PCI DSS compliance at the platform level. For custom and WooCommerce stores, we use Stripe or similar payment processors in 'embedded' mode where card data never touches your server (reducing your PCI scope to SAQ-A), and we implement all required security controls for your e-commerce environment.",
      },
      {
        question: "What is headless commerce and should we consider it?",
        answer:
          "Headless commerce separates the front-end shopping experience from the back-end commerce engine. The benefit is complete creative freedom and the ability to build extremely fast, custom shopping experiences. The trade-off is higher development cost and less access to out-of-the-box platform features. We recommend headless for brands with strong in-house technical teams, ambitious UX visions, or multi-channel presence (web, app, kiosk, voice) where a shared commerce backend makes operational sense.",
      },
    ],
    caseStudyIds: ["cs-001"],
    stats: [
      {
        label: "Stores Launched",
        value: "150+",
        description: "Across Shopify, WooCommerce, and custom platforms",
      },
      {
        label: "Average CRO Uplift",
        value: "+34%",
        description: "Conversion rate improvement after optimisation engagement",
      },
      {
        label: "Largest GMV Managed",
        value: "$42M",
        description: "Annual GMV for a single client platform",
      },
      {
        label: "Page Load Time",
        value: "<1.8s",
        description: "Average LCP on Abstriq-built storefronts",
      },
    ],
  },

  {
    id: "svc-006",
    name: "CRM & ERP Development",
    slug: "crm-erp-development",
    icon: "LayoutDashboard",
    shortDescription:
      "We build and customise CRM and ERP systems that actually fit your business — from bespoke solutions engineered around your unique processes to tailored implementations of Salesforce, SAP, Odoo, and Microsoft Dynamics that maximise your investment.",
    longDescription: `Every business runs on processes. CRM and ERP systems are the digital backbone that connects those processes — from the first marketing touchpoint to the final invoice. The challenge is that most off-the-shelf solutions are designed for the average business, not your business. Abstriq bridges that gap: we build custom systems from scratch when your requirements demand it, and we customise, integrate, and rescue implementations of leading platforms when a best-of-breed approach is appropriate.

Our custom CRM and ERP work starts with process engineering. Before writing a line of code, our business analysts map your current workflows, identify inefficiencies, document data models, and co-design the future-state system with your operations team. This investment in process understanding is what separates Abstriq-built systems — which people actually use — from the software graveyard of systems that were technically delivered but never adopted.

For platform implementations, we are opinionated about doing them correctly. A Salesforce implementation that doesn't align with how your sales team actually works will be abandoned within six months. A Dynamics implementation that doesn't integrate cleanly with your finance system will generate manual data entry and errors. We've rescued too many failed platform implementations to approach these projects with anything other than hard-earned caution and process discipline.

Data migration and integration are where implementation projects most commonly fail. We treat data migration as a first-class engineering challenge: profiling source data quality, writing transformation scripts, running parallel environments, and validating output data against business rules before cutting over. Our integration work covers REST and SOAP APIs, EDI, legacy flat-file exchanges, and real-time event streaming — connecting your CRM or ERP to the rest of your technology ecosystem reliably.`,
    features: [
      "Custom CRM development (sales pipeline, contacts, activities, forecasting)",
      "Custom ERP development (finance, HR, inventory, procurement, manufacturing)",
      "Salesforce Sales Cloud, Service Cloud, and Marketing Cloud implementation",
      "SAP S/4HANA, Business One, and ByDesign implementation and customisation",
      "Odoo ERP implementation, module development, and hosting",
      "HubSpot CRM setup, automation, and integrations",
      "Microsoft Dynamics 365 implementation and customisation",
      "Legacy CRM/ERP migration and data cleansing",
      "Third-party integrations (e-commerce, accounting, logistics)",
      "CRM/ERP training programmes and change management support",
    ],
    techStack: [
      {
        category: "CRM Platforms",
        items: ["Salesforce", "HubSpot", "Microsoft Dynamics 365", "Zoho CRM", "Custom (Node.js/Python)"],
      },
      {
        category: "ERP Platforms",
        items: ["SAP S/4HANA", "Odoo 17", "Microsoft Dynamics 365 Business Central", "Oracle NetSuite"],
      },
      {
        category: "Custom Development",
        items: ["Node.js", "Python (Django/FastAPI)", "PostgreSQL", "React", "Redis"],
      },
      {
        category: "Integration",
        items: ["MuleSoft", "Dell Boomi", "Zapier", "Make (Integromat)", "custom REST/SOAP"],
      },
      {
        category: "Reporting & BI",
        items: ["Power BI", "Tableau", "Salesforce Reports", "Odoo Studio", "Metabase"],
      },
      {
        category: "Infrastructure",
        items: ["AWS RDS", "Azure SQL", "Docker", "Kubernetes", "Terraform"],
      },
    ],
    process: [
      {
        step: 1,
        title: "Business Process Analysis",
        description: "Map current processes and define the desired future state.",
        detail:
          "We conduct structured interviews with every department that will use the system — sales, marketing, operations, finance, support. We produce detailed process flow diagrams, a data dictionary, and a requirements specification document that becomes the single source of truth for the project.",
      },
      {
        step: 2,
        title: "Platform Selection & Architecture",
        description: "Recommend build vs. buy and design the system architecture.",
        detail:
          "We present a Platform Recommendation with detailed rationale: total cost of ownership comparison, feature gap analysis, integration complexity assessment, and scalability considerations. For custom builds, we produce an Entity Relationship Diagram and API specification before development begins.",
      },
      {
        step: 3,
        title: "Data Audit & Migration Planning",
        description: "Profile existing data quality and design the migration strategy.",
        detail:
          "Data migrations are where projects fail silently. We profile your source data for completeness, consistency, and accuracy; design field-level transformation rules; and build automated migration scripts with validation reporting. We run test migrations multiple times in non-production environments before the final cut-over.",
      },
      {
        step: 4,
        title: "Development & Configuration",
        description: "Build custom features, configure platform modules, and develop integrations.",
        detail:
          "Sprint-based development with fortnightly demos to business stakeholders. For platform implementations, this phase covers module configuration, custom field and workflow creation, user interface customisation, and integration development. All custom code follows platform best practices and is fully unit-tested.",
      },
      {
        step: 5,
        title: "User Acceptance Testing",
        description: "Business users test the system against real scenarios.",
        detail:
          "UAT is conducted with real users across all affected departments, working through defined test scripts that reflect actual day-to-day scenarios. We track defects in a shared issue tracker and run UAT cycles until sign-off is achieved. Performance testing validates system behaviour under expected load.",
      },
      {
        step: 6,
        title: "Go-Live & Change Management",
        description: "Managed cut-over with training and hypercare support.",
        detail:
          "Go-live is the beginning, not the end. We run a structured hypercare period (typically 4–6 weeks) with on-demand support as users encounter real-world edge cases. Training is role-based and delivered through live sessions and recorded videos. We track adoption metrics and intervene early if specific user groups are struggling.",
      },
    ],
    faqs: [
      {
        question: "When should we build a custom CRM instead of using Salesforce?",
        answer:
          "Build custom when your sales process has highly specific stages or logic that CRM platforms can't model without extensive workarounds; when you need deep integration with proprietary internal systems; or when Salesforce's per-seat licensing cost doesn't scale economically for your team size. For most B2B businesses under 100 users, Salesforce or HubSpot will be cheaper and faster to implement than a custom build.",
      },
      {
        question: "How long does a typical ERP implementation take?",
        answer:
          "A small business Odoo implementation covering financials, inventory, and CRM typically takes 3–4 months. A mid-market SAP Business One implementation runs 4–8 months. A full SAP S/4HANA enterprise deployment with multiple modules and integrations is typically 12–24 months. We scope each project individually after the process analysis phase.",
      },
      {
        question: "Can you rescue a failed CRM/ERP implementation?",
        answer:
          "Yes, and it's more common than you'd think. We start with an honest assessment of what went wrong — typically inadequate requirements gathering, poor data migration, lack of user training, or scope creep. We then produce a remediation plan and a realistic timeline to get the system to a state where your team actually uses it.",
      },
      {
        question: "How do you handle data migration from our legacy system?",
        answer:
          "We treat data migration as a full engineering project: data profiling, field mapping documentation, transformation scripts, automated validation reporting, multiple test runs, and a final parallel operation period before cut-over. We never 'big bang' migrate without a validated rollback plan.",
      },
      {
        question: "Will the system integrate with our other software tools?",
        answer:
          "Integration is always scoped during requirements gathering. We have built integrations between CRM/ERP systems and e-commerce platforms, accounting software (QuickBooks, Xero), marketing automation, logistics and WMS, HR systems, and custom proprietary tools. Integration complexity ranges from simple webhook-based event triggers to full bidirectional real-time sync.",
      },
      {
        question: "Do you provide training for our team?",
        answer:
          "Comprehensive training is included in every implementation. We deliver role-based training sessions (admin, sales user, finance user, etc.) and produce recorded video walkthroughs and a user manual specific to your configuration. For large deployments, we offer a train-the-trainer programme so your internal champions can onboard future users.",
      },
      {
        question: "What ongoing support do you offer after go-live?",
        answer:
          "We offer tiered support SLAs ranging from business-hours email support to 24/7 phone support for critical business systems. Support covers bug fixes, configuration changes, minor enhancements, platform version upgrades, and integration maintenance. We recommend budgeting 10–20% of implementation cost per year for ongoing support and enhancements.",
      },
      {
        question: "Can you implement Salesforce for a company of our size?",
        answer:
          "Our Salesforce practice covers implementations from 10-user SMB Sales Cloud setups to complex multi-org enterprise deployments with Service Cloud, Experience Cloud, and Marketing Cloud. We are experienced with Salesforce CPQ, Field Service Lightning, and Financial Services Cloud. All our Salesforce consultants hold current Salesforce certifications.",
      },
    ],
    caseStudyIds: ["cs-002", "cs-005"],
    stats: [
      {
        label: "CRM/ERP Projects",
        value: "90+",
        description: "Implementations, customisations, and custom builds",
      },
      {
        label: "Data Migration Accuracy",
        value: "99.8%",
        description: "Records migrated without error across all projects",
      },
      {
        label: "User Adoption Rate",
        value: "87%",
        description: "90-day post-go-live active user rate",
      },
      {
        label: "Process Efficiency Gain",
        value: "42%",
        description: "Average reduction in manual process steps post-implementation",
      },
    ],
  },
];

export default services;
