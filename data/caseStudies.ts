export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: {
    name: string;
    industry: string;
    size: string;
    location: string;
  };
  service: string;
  serviceLabel: string;
  tags: string[];
  thumbnail: string;
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  architecture: string[];
  results: {
    metric: string;
    value: string;
    description: string;
  }[];
  technologies: string[];
  testimonial: {
    quote: string;
    name: string;
    title: string;
    company: string;
  };
  published: string;
  nextSlug?: string;
  prevSlug?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-001',
    slug: 'retailedge-ecommerce-transformation',
    title: 'How RetailEdge Increased E-commerce Revenue by 40% with Headless Shopify',
    client: {
      name: 'RetailEdge Inc.',
      industry: 'E-commerce & Retail',
      size: 'Mid-market',
      location: 'New York, USA',
    },
    service: 'ecommerce-development',
    serviceLabel: 'E-commerce Development',
    tags: ['Shopify Plus', 'Next.js', 'Vercel', 'Conversion Optimization'],
    thumbnail: '/images/case-studies/retailedge-thumb.jpg',
    summary:
      'RetailEdge, a US-based apparel brand with 200+ SKUs, partnered with Abstriq to migrate from a legacy Shopify theme to a headless Next.js storefront. The result: a 40% revenue increase and 71% faster page loads within six months of launch.',
    overview: `RetailEdge Inc. is a New York-based apparel brand with over 200 SKUs spanning casualwear, athleisure, and seasonal collections. Founded in 2016, the company had grown steadily through its Shopify store and a loyal customer base, but by 2023 it was hitting a ceiling — its aging theme-based storefront could not keep pace with customer expectations for speed, personalization, and mobile-first shopping experiences.

The brand was in a strong position commercially, with a growing wholesale channel, an established influencer partnership program, and a clear vision for international expansion into Canada and the UK. What it lacked was a digital infrastructure capable of supporting that ambition. RetailEdge approached Abstriq after an internal audit revealed that the storefront was costing them conversions every single day — and that the architecture itself was the root cause.`,
    challenge: `RetailEdge's existing Shopify store was built on a third-party theme purchased in 2019 and customized incrementally over four years by a series of freelance developers. The result was a site that worked — but barely. Google PageSpeed Insights consistently scored the homepage at 38/100 on mobile. Real-user data from their analytics showed a median page load time of 4.2 seconds on 4G connections, placing them well below the industry threshold for acceptable performance.

The conversion rate of 3.1% was 35% below the industry median for apparel e-commerce, and mobile traffic — which represented 68% of all sessions — was converting at less than half the desktop rate. Bounce rates on product pages exceeded 60% for mobile visitors. Heat map analysis revealed that a significant portion of mobile users abandoned the page before the product imagery had fully loaded.

Beyond performance, the business team faced a compounding problem: the legacy theme was so customized and fragile that any significant change required hiring a developer, taking three to five days of work, and risked breaking other parts of the site. Seasonal campaigns, new collection launches, and A/B tests were bottlenecked by the technical debt embedded in the storefront. RetailEdge's marketing team had essentially lost the ability to iterate — and in e-commerce, inability to iterate is an existential problem.`,
    solution: `Abstriq proposed a headless commerce architecture with Shopify Plus as the commerce backend and a custom Next.js 14 storefront deployed on Vercel. This approach preserved RetailEdge's existing investment in Shopify — all product data, inventory management, order fulfillment, and payments remained in Shopify — while completely replacing the customer-facing layer with a purpose-built, performance-optimized Next.js application.

The storefront was built with the App Router using React Server Components for product listing and collection pages, eliminating client-side JavaScript payloads that had been crippling mobile performance. Product detail pages were rendered using Incremental Static Regeneration with a 60-second revalidation window, ensuring that inventory changes and price updates propagated within a minute while still serving pre-rendered HTML to shoppers. Algolia replaced Shopify's native search, delivering sub-100ms search results with faceted filtering, typo tolerance, and personalized ranking.

We implemented a custom checkout flow that preserved Shopify Checkout as the transaction layer but wrapped it with a branded pre-checkout experience, reducing the jarring context switch that had been contributing to cart abandonment. Cloudflare Images handled all product photography, automatically serving WebP and AVIF formats at optimal sizes for each device. The entire build pipeline — from code commit to production — runs in under three minutes via Vercel's CI/CD integration, allowing the RetailEdge marketing team to deploy content changes without engineering involvement.`,
    architecture: [
      'Shopify Plus as commerce backend (inventory, orders, payments)',
      'Next.js 14 with App Router as storefront on Vercel',
      'Shopify Storefront API for product and collection data',
      'ISR (Incremental Static Regeneration) for product pages — 60s revalidation',
      'Algolia for product search with instant results and faceted filtering',
      'Klaviyo integration for abandoned cart flows and post-purchase sequences',
      'Stripe for payment processing with 3DS authentication',
      'Cloudflare Images for WebP/AVIF optimization and responsive delivery',
    ],
    results: [
      {
        metric: 'Revenue Increase',
        value: '40%',
        description: 'Year-over-year in first 6 months post-launch',
      },
      {
        metric: 'Page Load Time',
        value: '1.2s',
        description: 'Down from 4.2s — 71% improvement on mobile',
      },
      {
        metric: 'Conversion Rate',
        value: '4.8%',
        description: 'Up from 3.1% — 55% improvement across all devices',
      },
      {
        metric: 'Mobile Revenue',
        value: '+65%',
        description: 'Mobile-first redesign drove massive revenue uplift',
      },
    ],
    technologies: [
      'Next.js 14',
      'Shopify Plus',
      'Vercel',
      'Algolia',
      'Klaviyo',
      'Stripe',
      'Tailwind CSS',
      'TypeScript',
      'Cloudflare',
    ],
    testimonial: {
      quote:
        "The Abstriq team understood our business goals from day one. They didn't just build a website — they built a revenue machine. Our conversion rate jumped by 55% and the site feels like a premium brand experience now. We can make changes in minutes that used to take a week. It's transformed how our marketing team operates.",
      name: 'Sarah Mitchell',
      title: 'VP of E-commerce',
      company: 'RetailEdge Inc.',
    },
    published: '2024-02-14',
    nextSlug: 'healthfirst-ai-patient-support',
  },

  {
    id: 'cs-002',
    slug: 'healthfirst-ai-patient-support',
    title: 'HealthFirst: Building a HIPAA-Compliant AI Patient Support System',
    client: {
      name: 'HealthFirst GmbH',
      industry: 'Healthcare & Life Sciences',
      size: 'Enterprise',
      location: 'Berlin, Germany',
    },
    service: 'agentic-ai-solutions',
    serviceLabel: 'Agentic AI Solutions',
    tags: ['LangChain', 'OpenAI GPT-4', 'RAG', 'HIPAA', 'FastAPI'],
    thumbnail: '/images/case-studies/healthfirst-thumb.jpg',
    summary:
      'HealthFirst GmbH, a Berlin-based digital health provider, engaged Abstriq to build an AI-powered patient support system capable of handling over 2,000 daily inquiries while maintaining strict HIPAA compliance. The system now resolves 70% of queries autonomously, reducing response times from 48 hours to under 30 seconds.',
    overview: `HealthFirst GmbH is a digital health platform serving over 120,000 registered patients across Germany, Austria, and Switzerland. The company operates a hybrid model combining in-person clinical services with a comprehensive telehealth offering, including remote consultations, prescription management, chronic disease monitoring, and mental health support. By 2023, their patient base had grown rapidly following the expansion of telehealth reimbursement in Germany, creating a support workload that far outpaced their ability to hire and train human agents.

The company had a deep commitment to patient-centered care and was understandably cautious about deploying AI in a healthcare context. Any solution would need to navigate the strict requirements of the GDPR, Germany's Federal Data Protection Act (BDSG), and the HIPAA standards that govern their US-affiliated research partnerships. Abstriq was brought in specifically because of our experience building compliant AI systems in regulated industries.`,
    challenge: `HealthFirst's patient support team of 18 agents was handling over 2,000 patient inquiries every day by mid-2023. The volume had grown 140% in 18 months following product expansions and geographic growth, but headcount had only grown by 30%. The resulting strain was visible in every operational metric: average response time had ballooned to 48 hours, agent satisfaction scores were declining, and a third-party audit found inconsistent answers to the same clinical questions — a significant compliance and patient safety risk.

The nature of healthcare support inquiries made the problem particularly difficult to solve with simple FAQ automation. Many questions were multi-step — patients asking about medication interactions needed the system to understand their current prescriptions before providing guidance. Others required the system to escalate sensitively: a patient expressing distress about a diagnosis needed to be routed to a clinical team member, not given a canned response. Any system that failed to make these distinctions correctly could create patient harm liability.

Adding to the complexity, HealthFirst's knowledge base — the authoritative source for clinical and procedural answers — was distributed across a SharePoint intranet, a legacy CMS, a set of PDFs authored by their medical advisory board, and a Confluence wiki maintained by the operations team. The knowledge was accurate but scattered, version-controlled inconsistently, and impossible to query in real time through conventional means. A solution needed to bring this knowledge together into a coherent, queryable system without requiring manual curation at scale.`,
    solution: `Abstriq designed and built a multi-layered AI support system built on the Retrieval-Augmented Generation (RAG) pattern using LangChain as the orchestration framework and OpenAI GPT-4 as the reasoning model — deployed through Azure OpenAI Service to ensure HIPAA compliance under a Business Associate Agreement with Microsoft.

The knowledge ingestion pipeline used LangChain's document loaders to ingest and chunk content from SharePoint, Confluence, and uploaded PDFs, generating embeddings with OpenAI's text-embedding-3-large model and storing them in Pinecone. A scheduled sync job runs every six hours to capture knowledge base updates, ensuring the retrieval layer always reflects current clinical guidance. Each retrieved chunk is tagged with its source document and version, enabling full audit trail of every AI response.

The system architecture includes a sophisticated intent classification layer that routes queries before they reach the LLM. Low-risk informational queries (appointment rescheduling, billing questions, general health information) go directly to the RAG pipeline. Queries flagged as clinical (medication questions, symptom discussions) include a mandatory disclaimer and offer immediate escalation. Queries detected as emotionally distressed or high-risk are routed directly to a human agent queue in real time, bypassing AI entirely. All patient interactions are logged to a PostgreSQL audit database with immutable records, satisfying both GDPR data subject rights requirements and HIPAA audit control standards.`,
    architecture: [
      'LangChain orchestration layer for multi-step reasoning and tool use',
      'OpenAI GPT-4 as the base LLM via Azure OpenAI for HIPAA compliance',
      'Pinecone vector database for medical knowledge retrieval with metadata filtering',
      'FastAPI backend with JWT authentication and rate limiting',
      'React frontend widget embedded in the existing patient portal via iframe',
      'PostgreSQL for immutable conversation logs and HIPAA audit trail',
      'Human escalation routing with real-time handoff for sensitive or complex queries',
      'HIPAA-compliant Azure infrastructure with signed BAA and network isolation',
    ],
    results: [
      {
        metric: 'Query Resolution Rate',
        value: '70%',
        description: 'Resolved without any human agent involvement',
      },
      {
        metric: 'Response Time',
        value: '<30s',
        description: 'Down from 48-hour average wait time',
      },
      {
        metric: 'Agent Workload',
        value: '-60%',
        description: 'Human agents now handle only complex or sensitive cases',
      },
      {
        metric: 'Patient Satisfaction',
        value: '+42%',
        description: 'CSAT score improved significantly post-deployment',
      },
    ],
    technologies: [
      'LangChain',
      'OpenAI GPT-4',
      'Azure OpenAI',
      'Pinecone',
      'FastAPI',
      'React',
      'PostgreSQL',
      'Docker',
      'Azure',
    ],
    testimonial: {
      quote:
        "We were nervous about deploying AI in a healthcare environment — the compliance requirements alone seemed like a blocker. Abstriq guided us through every step, from the Azure BAA to the clinical escalation logic. The system has been live for eight months without a single compliance incident, and our patients consistently rate the experience higher than our previous email support.",
      name: 'Dr. Lena Fischer',
      title: 'Chief Digital Officer',
      company: 'HealthFirst GmbH',
    },
    published: '2024-04-03',
    prevSlug: 'retailedge-ecommerce-transformation',
    nextSlug: 'logiflow-industrial-iot',
  },

  {
    id: 'cs-003',
    slug: 'logiflow-industrial-iot',
    title: 'LogiFlow: From Reactive to Predictive Maintenance — 35% Downtime Reduction',
    client: {
      name: 'LogiFlow Industries',
      industry: 'Manufacturing & Industrial',
      size: 'Large Enterprise',
      location: 'Mumbai, India',
    },
    service: 'industrial-automation',
    serviceLabel: 'Industrial Automation',
    tags: ['IIoT', 'MQTT', 'Node-RED', 'Predictive Maintenance', 'Azure IoT'],
    thumbnail: '/images/case-studies/logiflow-thumb.jpg',
    summary:
      'LogiFlow Industries, one of western India\'s largest packaging manufacturers, was losing over 180 hours annually to unplanned equipment downtime. Abstriq deployed an IIoT sensor network across three plants feeding a cloud-based predictive maintenance system — reducing downtime by 35% and maintenance costs by 28%.',
    overview: `LogiFlow Industries operates three manufacturing plants in the Mumbai Metropolitan Region, producing corrugated packaging and flexible film solutions for FMCG, pharmaceutical, and automotive customers. With over 1,200 production staff and a 24/7 operational schedule, any unplanned equipment stoppage carries severe consequences — both in direct production losses and in contractual penalties for missed delivery windows.

The company had been running its core machinery — flexographic printing presses, corrugator lines, and slitter-rewinders — on a reactive maintenance model inherited from decades of traditional manufacturing practice. When equipment failed, it stopped. Maintenance crews diagnosed the problem, sourced parts, and repaired it. The mean time to repair was 6.4 hours per incident. Across 28 major production assets and three sites, this was generating 180+ hours of unplanned downtime annually and consuming nearly 40% of the maintenance department's capacity in emergency response.`,
    challenge: `LogiFlow's maintenance challenge was rooted in a fundamental visibility problem. The plant floor generated enormous amounts of operational data — vibration signatures from bearing assemblies, temperature readings from drive units, pressure fluctuations in hydraulic systems — but none of it was being collected, stored, or analyzed. Maintenance engineers relied on scheduled visual inspections and the intuition of experienced technicians who had worked the same machines for years. While valuable, this approach had a critical flaw: human inspection rounds happened twice daily, leaving 12-hour windows during which equipment could deteriorate without detection.

The control systems on LogiFlow's production assets were a patchwork of different vintages and protocols. Some machines ran Siemens S7 PLCs with modern Profinet interfaces; others had legacy Allen-Bradley controllers using proprietary serial protocols; the oldest corrugator line had no PLC at all and relied entirely on relay logic. There was no unified SCADA layer and no historian — each machine existed as an isolated data island. Any IIoT solution would need to bridge these protocols without requiring expensive PLC upgrades on assets that still had years of productive life.

The business case was clear but the technical path was not. LogiFlow had tried a point solution two years prior — deploying a single vendor's vibration monitoring kit on their most critical press — but the proprietary dashboard had limited customization, couldn't integrate with the other assets, and the vendor's support quality had declined. Plant engineering leadership was skeptical of point solutions and wanted a platform approach that could scale across all three sites and all asset types under a single operational view.`,
    solution: `Abstriq designed an open-standard IIoT architecture that treated data collection, edge processing, cloud ingestion, and analytics as distinct, independently scalable layers. At the sensor layer, we deployed over 500 vibration, temperature, pressure, and current draw sensors across 28 production assets — using industrial-grade piezoelectric accelerometers on rotating equipment and PT100 temperature sensors on drive and motor housings. Sensors were selected for IP67 rating and broad temperature tolerance given the plant environment.

At the edge, Raspberry Pi 4 industrial gateways running a hardened Raspbian image with a local MQTT broker acted as protocol translation and preprocessing nodes. Node-RED flows on each gateway handled the OPC-UA to MQTT protocol translation for PLC-connected machines, while a custom Python agent collected serial data from legacy controllers. Each gateway performed local statistical preprocessing — computing RMS, kurtosis, and crest factor from raw vibration time-series data every 10 seconds before publishing aggregated features to Azure IoT Hub, dramatically reducing cloud ingestion costs while preserving the signal characteristics needed for anomaly detection.

The ML pipeline used a two-stage approach: an Isolation Forest model for general anomaly detection, calibrated on 90 days of baseline sensor data, and an LSTM-based time-series model for equipment-specific degradation pattern recognition on the five highest-criticality assets. When the LSTM model detected a degradation trajectory consistent with bearing failure (a pattern identified in historical post-mortem data), it generated an alert with an estimated time-to-failure window of 4-8 hours — enough lead time for a planned maintenance intervention during the next scheduled break.`,
    architecture: [
      '500+ vibration, temperature, and pressure sensors across 3 manufacturing plants',
      'Raspberry Pi 4 industrial edge gateways with local MQTT broker per plant zone',
      'Azure IoT Hub for cloud-scale telemetry ingestion and device management',
      'Azure Stream Analytics for real-time anomaly threshold detection',
      'Custom ML pipeline — Isolation Forest + LSTM — for predictive alert generation',
      'Node-RED for OPC-UA to MQTT protocol translation on PLC-connected assets',
      'Power BI + custom React dashboard for operations and maintenance teams',
      'PagerDuty integration for on-call alerting with severity-based escalation',
    ],
    results: [
      {
        metric: 'Downtime Reduction',
        value: '35%',
        description: 'From 180 to 117 annual unplanned downtime hours',
      },
      {
        metric: 'Energy Savings',
        value: '18%',
        description: 'Optimized equipment run schedules based on sensor data',
      },
      {
        metric: 'Alert Lead Time',
        value: '4–8 hrs',
        description: 'Average warning before equipment failure event',
      },
      {
        metric: 'Maintenance Cost',
        value: '-28%',
        description: 'Shift from reactive to planned maintenance cycles',
      },
    ],
    technologies: [
      'Azure IoT Hub',
      'MQTT',
      'Node-RED',
      'OPC-UA',
      'Raspberry Pi',
      'Python',
      'Azure ML',
      'Power BI',
      'React',
    ],
    testimonial: {
      quote:
        "In 30 years in manufacturing, I've seen a lot of technology promises. This is the first project that delivered exactly what was promised — on time, on budget, and with real operational results. The dashboard gives our plant managers a level of visibility we've never had before, and the predictive alerts have already prevented three major breakdowns that would have cost us collectively over ₹80 lakhs in lost production.",
      name: 'Rajesh Mehta',
      title: 'VP Operations',
      company: 'LogiFlow Industries',
    },
    published: '2024-06-19',
    prevSlug: 'healthfirst-ai-patient-support',
    nextSlug: 'eduspark-learning-platform',
  },

  {
    id: 'cs-004',
    slug: 'eduspark-learning-platform',
    title: 'EduSpark: Scaling from 0 to 50,000 Active Learners in 6 Months',
    client: {
      name: 'EduSpark Learning',
      industry: 'Education & EdTech',
      size: 'Startup',
      location: 'Bangalore, India',
    },
    service: 'web-development',
    serviceLabel: 'Web Development',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'WebRTC', 'AWS'],
    thumbnail: '/images/case-studies/eduspark-thumb.jpg',
    summary:
      'EduSpark Learning came to Abstriq with a vision for a modern LMS and zero technical team. In four months, we delivered a full-stack learning management system with live video classrooms, async video, assessments, and certificate issuance — a platform that reached 50,000 active learners and ₹4.2 Cr in first-year revenue.',
    overview: `EduSpark Learning was founded by two educators from IISc Bangalore with a clear mission: to make high-quality professional certification courses accessible to working professionals in Tier-2 and Tier-3 Indian cities. Their content model — short, structured courses in data analytics, digital marketing, financial modeling, and UX design taught by industry practitioners — was validated through a small cohort delivered over Zoom and Google Classroom. The results were exceptional: course completion rates above 70% and strong net promoter scores. What they needed was a platform that could scale the model.

The founding team was deeply domain-expert but had no technical background. They came to Abstriq with a slide deck, a content roadmap for 40 courses, a pre-launch waitlist of 3,200 students, and a seed round that put hard constraints on timeline and budget. They needed an MVP in four months and a platform capable of handling 10x growth without requiring a rebuild.`,
    challenge: `The core challenge for EduSpark was the combination of requirements that each individually would have been manageable, but together created a genuinely complex engineering problem. They needed live video classrooms capable of handling 200-500 concurrent learners per session with screen sharing and breakout rooms. They needed asynchronous video content delivery at scale — courses with 6-12 hours of video per track — without the buffering issues that plague learners on slow connections in smaller cities. They needed assessment infrastructure: timed quizzes with anti-cheat measures, auto-grading, and manual grading workflows for written assignments. And they needed certificate issuance with QR code verification, a feature that turned out to be essential for learner motivation.

The infrastructure challenge was compounded by the unpredictable demand profile of an EdTech launch. Pre-registration interest was strong, but actual enrollment velocity after launch was unknown. The platform needed to be architected to handle both the quiet periods and the traffic spikes that accompany new course announcements and social media virality — which happened twice in the first three months, each time driving 5-10x normal traffic for 24-48 hours.

Budget constraints ruled out enterprise learning platforms like Teachable or Kajabi, which lacked the customization needed for EduSpark's community features, and also ruled out a lengthy custom build from scratch. The team needed smart architectural choices that prioritized build speed and operational simplicity while not creating technical debt that would block growth.`,
    solution: `Abstriq delivered a full-stack LMS built on a Next.js 14 frontend and a Node.js/Express API backend with MongoDB Atlas as the primary datastore. The architecture was designed for operational simplicity: everything deployable to AWS with clear scaling levers that the team could operate without deep infrastructure expertise.

For live video, we integrated Agora.io's RTC SDK, which provided the sub-300ms latency and 500-concurrent-user capacity EduSpark needed without the complexity of running WebRTC infrastructure in-house. Course instructors use a custom instructor dashboard for session management, screen sharing, and participant management. Recordings are automatically stored to S3 and transcoded to adaptive bitrate HLS using AWS Elastic Transcoder, with CloudFront serving the content globally to minimize buffering for learners on variable connections.

The assessment engine supports multiple question types — MCQ, short answer, file upload — with a quiz timer, tab-switch detection, and configurable randomization. Auto-grading runs server-side on submission; instructor review queues surface written assignments that need manual grading. Certificates are generated server-side as PDFs using Puppeteer with a unique QR code linking to a public verification endpoint — a feature that quickly became one of the most shared social proof elements in EduSpark's marketing. Redis provides session caching and manages the real-time quiz state for concurrent quiz sessions, ensuring consistent timer and submission behavior across distributed instances. AWS EC2 with auto-scaling groups handled two significant traffic spikes in the first 90 days, scaling from 2 to 20 instances in under four minutes during peak demand.`,
    architecture: [
      'Next.js 14 App Router frontend with React Server Components for course pages',
      'Node.js + Express REST API with JWT auth and role-based access control',
      'MongoDB Atlas with flexible document schema for course content and learner data',
      'Agora.io RTC SDK for live video classrooms supporting 500+ concurrent learners',
      'AWS S3 + CloudFront CDN for adaptive bitrate HLS video content delivery',
      'Stripe for course purchases, installment plans, and B2B subscription billing',
      'Redis for session caching and distributed real-time quiz state management',
      'AWS EC2 auto-scaling groups — handled 10x traffic spikes automatically',
    ],
    results: [
      {
        metric: 'Active Learners',
        value: '50,000',
        description: 'Reached in 6 months post-launch',
      },
      {
        metric: 'Course Completion',
        value: '78%',
        description: 'Industry average for online courses is ~15%',
      },
      {
        metric: 'Revenue (Year 1)',
        value: '₹4.2 Cr',
        description: 'First full year post-platform launch',
      },
      {
        metric: 'App Store Rating',
        value: '4.7★',
        description: 'PWA rated on Chrome Web Store by learners',
      },
    ],
    technologies: [
      'Next.js 14',
      'Node.js',
      'MongoDB Atlas',
      'Agora.io',
      'AWS S3',
      'CloudFront',
      'Redis',
      'Stripe',
      'TypeScript',
    ],
    testimonial: {
      quote:
        "Abstriq didn't just build us a platform — they became our technical co-founders for those first four months. They asked the right questions about our pedagogy, pushed back when we were over-engineering, and delivered a system that has scaled far beyond what we imagined at the start. Reaching 50,000 learners in six months would not have been possible without this infrastructure.",
      name: 'Ananya Krishnan',
      title: 'Co-Founder & CEO',
      company: 'EduSpark Learning',
    },
    published: '2024-08-27',
    prevSlug: 'logiflow-industrial-iot',
    nextSlug: 'financehub-investment-app',
  },

  {
    id: 'cs-005',
    slug: 'financehub-investment-app',
    title: 'FinanceHub: Launching a Cross-Platform Investment App with 4.8★ Rating',
    client: {
      name: 'FinanceHub Corp.',
      industry: 'Fintech & Banking',
      size: 'Mid-market',
      location: 'San Francisco, USA',
    },
    service: 'app-development',
    serviceLabel: 'App Development',
    tags: ['React Native', 'Plaid', 'Firebase', 'Biometric Auth', 'SEC Compliance'],
    thumbnail: '/images/case-studies/financehub-thumb.jpg',
    summary:
      'FinanceHub Corp. needed a consumer mobile app for retail investors — secure, SEC-compliant, and capable of connecting real bank accounts via Plaid. Abstriq delivered a React Native app for iOS and Android in 14 weeks, achieving a 4.8-star App Store rating, 25,000 downloads in the first 30 days, and 99.94% crash-free sessions.',
    overview: `FinanceHub Corp. is a San Francisco-based fintech company operating in the retail investment space. Their web platform had accumulated 45,000 registered users over three years through a combination of content marketing and referral growth. The platform offered a portfolio tracker, paper trading simulator, and curated investment research newsletter — a compelling offering for self-directed investors looking to learn without risking real money before committing.

By late 2023, FinanceHub's user research consistently pointed to mobile as the gap. Over 60% of their web users were accessing the platform on mobile browsers — and the experience was poor. The product team had a clear roadmap for a native mobile application with biometric authentication, real bank account connectivity via Plaid, push notifications for market events, and an improved paper trading experience. What they needed was a development partner with deep React Native expertise and proven experience navigating the compliance requirements of fintech mobile applications.`,
    challenge: `The central challenge in building FinanceHub's mobile app was the intersection of security requirements, regulatory constraints, and user experience expectations. Retail investors have been conditioned by the best consumer fintech apps — Robinhood, Coinbase, Acorns — and their tolerance for friction is low. Yet FinanceHub's regulatory environment required robust authentication, clear disclosure language, and careful handling of any data that touched a user's financial accounts.

The Plaid integration — connecting users' real bank accounts to display net worth and calculate portfolio allocation — required handling OAuth flows within a React Native WebView, managing access token refresh cycles, and implementing a webhook receiver to handle Plaid's real-time account update events. Any failure in the Plaid integration would expose the app to negative reviews and potential regulatory scrutiny, making reliability a first-class concern from the start.

Biometric authentication presented its own complexity. The application needed to support both Face ID and fingerprint authentication across iOS and Android, with a graceful fallback to PIN for devices without biometric hardware. The authentication state also needed to persist correctly across app backgrounding, force quit, and device restart — a surprisingly nuanced problem given the differences in how iOS and Android handle background state. Additionally, the team needed an automated CI/CD pipeline for App Store and Play Store submissions, since manual submission processes at their planned two-week release cadence would be operationally unsustainable.`,
    solution: `Abstriq built the FinanceHub app using React Native with the Expo managed workflow, enabling a single TypeScript codebase to target both iOS and Android without platform-specific divergence in the core feature set. Firebase Authentication handled user identity with email/password and Google OAuth, extended by Expo's LocalAuthentication API to layer biometric (Face ID / Touch ID / Fingerprint) as a fast re-authentication method after initial login — a pattern that delivers both strong security and the low-friction experience users expect.

The Plaid integration used Plaid Link via a custom React Native WebView wrapper, handling the OAuth redirect URI scheme and storing encrypted access tokens in Firebase with institution-level scoping. A Node.js webhook receiver running on Firebase Cloud Functions processes Plaid webhooks for transaction updates and balance refreshes, storing normalized financial data in Firestore for real-time portfolio calculations. The paper trading engine uses Alpaca Markets' paper trading API, providing real market data and realistic fill simulation without requiring users to commit real funds.

Fastlane with GitHub Actions provided the automated build and submission pipeline. On every merge to the release branch, Fastlane builds the app, runs the test suite, increments the build number, uploads to TestFlight (iOS) and the Play Store internal track (Android), and notifies the team via Slack. A full release — from code merge to production availability in both stores — takes 45 minutes of automated processing with zero manual intervention. Sentry's React Native SDK provides crash monitoring and performance tracing, capturing the full stack trace and device context for any crash within seconds of occurrence.`,
    architecture: [
      'React Native with Expo managed workflow for iOS + Android single codebase',
      'Firebase Auth with biometric (Face ID / Fingerprint) via Expo LocalAuthentication',
      'Plaid Link SDK for secure bank account connectivity with OAuth flow handling',
      'Firebase Firestore for real-time portfolio data with offline persistence',
      'Alpaca Markets API for stock market data and paper trading simulation',
      'Fastlane + GitHub Actions for automated App Store and Play Store deployment',
      'Sentry React Native SDK for crash monitoring and performance tracing',
      'RevenueCat for cross-platform in-app subscription management and analytics',
    ],
    results: [
      {
        metric: 'App Store Rating',
        value: '4.8★',
        description: 'iOS App Store with 2,400+ verified ratings',
      },
      {
        metric: 'Downloads (30 days)',
        value: '25,000',
        description: 'Organic launch with zero paid user acquisition',
      },
      {
        metric: 'Daily Active Users',
        value: '12,000',
        description: '48% of installs return to the app daily',
      },
      {
        metric: 'Crash-Free Sessions',
        value: '99.94%',
        description: 'Across iOS and Android platforms',
      },
    ],
    technologies: [
      'React Native',
      'Expo',
      'Firebase',
      'Plaid',
      'Alpaca API',
      'Fastlane',
      'Sentry',
      'RevenueCat',
      'TypeScript',
    ],
    testimonial: {
      quote:
        "We had tried twice before to build this app with other vendors and gotten burned both times — once with a technical mess that couldn't pass App Store review, once with a team that disappeared halfway through. Abstriq's process was completely different: clear milestones, daily updates, and a team that genuinely cared whether the app succeeded. The 4.8-star rating after launch wasn't luck — it was the result of a team that obsessed over every detail.",
      name: 'Marcus Chen',
      title: 'Founder & CEO',
      company: 'FinanceHub Corp.',
    },
    published: '2024-11-05',
    prevSlug: 'eduspark-learning-platform',
    nextSlug: 'retailedge-ecommerce-transformation',
  },
];
