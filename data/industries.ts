// ─── Types ────────────────────────────────────────────────────────────────────

export interface Industry {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  challenges: string[];
  solutions: string[];
  relevantServices: string[];
  keyTechnologies: string[];
  compliance: string[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

export const industries: Industry[] = [
  {
    id: "ind-001",
    name: "Healthcare",
    slug: "healthcare",
    icon: "HeartPulse",
    description:
      "Healthcare organisations face the dual mandate of improving patient outcomes while managing cost, compliance, and an accelerating pace of digital transformation. We build technology that clinicians trust and patients love — from patient engagement apps and telehealth platforms to clinical decision support systems and hospital operations dashboards.",
    challenges: [
      "Strict HIPAA, HITECH, and regional data privacy regulations that constrain system design",
      "Legacy EHR and clinical systems with poor interoperability and outdated API standards",
      "Low patient digital engagement and high drop-off in digital intake and scheduling workflows",
      "Shortage of technical staff who understand both clinical workflows and modern software engineering",
    ],
    solutions: [
      "HIPAA-compliant mobile apps and patient portals with HL7 FHIR integration",
      "AI-powered clinical decision support and documentation assistance tools",
      "Interoperability middleware connecting EHRs, labs, imaging, and billing systems",
      "Remote patient monitoring platforms with real-time alerting and care team dashboards",
    ],
    relevantServices: [
      "app-development",
      "web-development",
      "agentic-ai-solutions",
      "crm-erp-development",
    ],
    keyTechnologies: [
      "HL7 FHIR R4",
      "Epic SMART on FHIR",
      "Twilio (telehealth video)",
      "AWS HealthLake",
      "Google Cloud Healthcare API",
      "React Native",
      "Swift",
      "Kotlin",
    ],
    compliance: ["HIPAA", "HITECH", "GDPR (EU patients)", "ISO 27001", "SOC 2 Type II"],
  },
  {
    id: "ind-002",
    name: "Fintech",
    slug: "fintech",
    icon: "Landmark",
    description:
      "Financial services technology demands the highest levels of security, reliability, and regulatory compliance, combined with user experiences that make complex financial decisions feel simple. We serve challenger banks, payment processors, lending platforms, wealth managers, and insurance technology companies across the US, EU, and India.",
    challenges: [
      "Rapidly evolving regulatory landscape across multiple jurisdictions (FCA, RBI, SEC, GDPR)",
      "Fraud, identity theft, and account takeover threats requiring sophisticated real-time detection",
      "Legacy core banking systems that are expensive to replace but difficult to extend",
      "User trust barriers — customers are reluctant to adopt new financial technology without strong security signals",
    ],
    solutions: [
      "AI-powered fraud detection and transaction anomaly scoring with sub-100ms latency",
      "Open banking API integrations (Plaid, TrueLayer, Account Aggregator) for seamless data access",
      "Core banking modernisation via API-first middleware layer (strangler fig pattern)",
      "Conversational AI agents for loan origination, KYC completion, and customer support",
    ],
    relevantServices: [
      "agentic-ai-solutions",
      "web-development",
      "app-development",
      "crm-erp-development",
    ],
    keyTechnologies: [
      "Plaid API",
      "Stripe",
      "Adyen",
      "AWS",
      "PCI DSS vaults",
      "OAuth 2.0 / OIDC",
      "Python (ML)",
      "Kafka",
      "PostgreSQL",
    ],
    compliance: [
      "PCI DSS Level 1",
      "SOC 2 Type II",
      "FCA (UK)",
      "RBI guidelines (India)",
      "GDPR",
      "CCPA",
      "ISO 27001",
    ],
  },
  {
    id: "ind-003",
    name: "E-commerce & Retail",
    slug: "ecommerce-retail",
    icon: "ShoppingBag",
    description:
      "Modern retail is an omni-channel battlefield where conversion rate, page speed, and personalisation determine survival. We help retailers build digital experiences that outperform their competitors — from first-visit to repeat purchase — across web, mobile, and emerging commerce channels.",
    challenges: [
      "High customer acquisition costs demanding superior conversion rates to achieve profitability",
      "Fragmented technology stacks — separate platforms for inventory, POS, e-commerce, and loyalty",
      "Scaling to handle flash sale traffic spikes without expensive over-provisioning year-round",
      "Increasing customer expectations for personalisation and same-day fulfilment capabilities",
    ],
    solutions: [
      "High-performance headless commerce storefronts (Next.js + Shopify/Commerce Layer) with sub-2s load times",
      "AI-powered product recommendation engines and personalised search",
      "Unified commerce data layer integrating POS, e-commerce, loyalty, and supply chain",
      "Predictive inventory replenishment models reducing overstock and stockout rates",
    ],
    relevantServices: [
      "ecommerce-development",
      "app-development",
      "agentic-ai-solutions",
      "crm-erp-development",
    ],
    keyTechnologies: [
      "Shopify Plus",
      "Next.js",
      "Algolia",
      "Stripe",
      "Klaviyo",
      "Segment",
      "BigQuery",
      "Google Analytics 4",
    ],
    compliance: ["PCI DSS", "GDPR", "CCPA", "ADA / WCAG 2.1"],
  },
  {
    id: "ind-004",
    name: "Manufacturing & Industrial",
    slug: "manufacturing-industrial",
    icon: "Factory",
    description:
      "Manufacturing is undergoing its most significant transformation since the introduction of programmable logic controllers. Industry 4.0 technologies — IIoT, digital twins, AI-powered quality control, and autonomous robotics — are separating efficient, adaptive manufacturers from those at risk of being outcompeted. Abstriq helps manufacturers on both sides of that line.",
    challenges: [
      "Operational data locked in siloed legacy systems with no path to real-time analysis",
      "Reactive maintenance culture resulting in costly unplanned downtime and production losses",
      "Skilled workforce shortages requiring automation of tasks previously handled by experienced operators",
      "OT/IT convergence exposing previously air-gapped control systems to cyber threats",
    ],
    solutions: [
      "IIoT connectivity platform collecting real-time sensor data from PLCs and legacy equipment",
      "Predictive maintenance AI models reducing unplanned downtime by 25–35%",
      "Computer vision quality inspection systems catching defects at production rate",
      "OEE dashboards and digital work instructions replacing paper-based production systems",
    ],
    relevantServices: [
      "industrial-automation",
      "agentic-ai-solutions",
      "web-development",
      "crm-erp-development",
    ],
    keyTechnologies: [
      "OPC-UA",
      "MQTT",
      "Siemens S7-1500",
      "Ignition SCADA",
      "InfluxDB",
      "Grafana",
      "Python (ML)",
      "YOLO (vision)",
      "Azure IoT Hub",
    ],
    compliance: [
      "ISO 9001",
      "IEC 62061 (Functional Safety)",
      "ISA/IEC 62443 (OT Cybersecurity)",
      "ATEX (hazardous areas)",
      "FDA 21 CFR Part 11",
    ],
  },
  {
    id: "ind-005",
    name: "Education & EdTech",
    slug: "education-edtech",
    icon: "GraduationCap",
    description:
      "Education technology is experiencing unprecedented growth driven by remote learning adoption, credentialing disruption, and the rise of AI-powered personalised tutoring. We build EdTech platforms that engage learners, scale efficiently, and generate the outcomes data that modern education demands.",
    challenges: [
      "Learner engagement and completion rates are chronically low on most online learning platforms",
      "Content management complexity — creating, versioning, and localising courses across multiple formats",
      "Assessment integrity and credential verification in remote learning environments",
      "Scaling to serve learners across devices and connectivity conditions globally",
    ],
    solutions: [
      "Adaptive learning platforms that personalise content sequence and difficulty based on learner performance",
      "AI tutoring assistants providing instant, contextually accurate answers and explanations",
      "Gamification and cohort learning features that drive engagement and completion rates",
      "Offline-capable mobile apps for learners in low-connectivity environments",
    ],
    relevantServices: [
      "web-development",
      "app-development",
      "agentic-ai-solutions",
    ],
    keyTechnologies: [
      "Next.js",
      "React",
      "Video.js / Mux",
      "xAPI (TinCan)",
      "SCORM",
      "OpenAI API",
      "LangChain",
      "PostgreSQL",
      "Redis",
    ],
    compliance: ["FERPA", "COPPA (under-13 learners)", "GDPR", "WCAG 2.1 AA"],
  },
  {
    id: "ind-006",
    name: "Logistics & Supply Chain",
    slug: "logistics-supply-chain",
    icon: "Truck",
    description:
      "Global supply chains have never been more complex or more fragile. Visibility, real-time tracking, predictive exception management, and last-mile optimisation are the capabilities that separate high-performing logistics operations from those perpetually catching up. We build the software that powers modern logistics.",
    challenges: [
      "End-to-end shipment visibility across multi-modal, multi-carrier supply chains",
      "Driver and fleet management complexity in large last-mile delivery operations",
      "Demand forecasting accuracy affecting warehouse staffing, inventory positioning, and carrier capacity",
      "Manual, paper-heavy processes in warehousing and cross-docking operations",
    ],
    solutions: [
      "Real-time shipment tracking platforms aggregating data from carriers, IoT devices, and EDI feeds",
      "Driver apps with route optimisation, proof-of-delivery, and offline capability",
      "AI demand forecasting models integrating sales, weather, and macroeconomic signals",
      "Warehouse management system development with barcode/RFID scanning integrations",
    ],
    relevantServices: [
      "web-development",
      "app-development",
      "industrial-automation",
      "agentic-ai-solutions",
    ],
    keyTechnologies: [
      "React Native",
      "Google Maps Platform",
      "HERE Routing API",
      "Kafka",
      "PostgreSQL",
      "Redis",
      "RFID (LLRP protocol)",
      "EDI (X12, EDIFACT)",
    ],
    compliance: ["C-TPAT", "AEO (EU)", "GDPR", "IATA (air freight)", "ISO 28001"],
  },
  {
    id: "ind-007",
    name: "Real Estate & PropTech",
    slug: "real-estate-proptech",
    icon: "Building2",
    description:
      "Real estate technology is transforming how properties are discovered, transacted, managed, and experienced. From AI-powered property valuation engines and virtual tour platforms to tenant management systems and smart building IoT — we build the PropTech solutions that modernise the real estate value chain.",
    challenges: [
      "Property data fragmentation across MLS systems, public records, and private databases",
      "Friction-heavy transaction processes that erode trust and increase deal fall-through rates",
      "Tenant experience and retention management in large residential and commercial portfolios",
      "Building energy efficiency mandates requiring real-time monitoring and automated controls",
    ],
    solutions: [
      "Property search portals with AI-powered recommendations and predictive valuation models",
      "Digital transaction platforms with e-signature, escrow integration, and document management",
      "Tenant portals with maintenance requests, rent payment, and community features",
      "Smart building IoT platforms for energy management, access control, and space utilisation",
    ],
    relevantServices: [
      "web-development",
      "app-development",
      "agentic-ai-solutions",
      "industrial-automation",
    ],
    keyTechnologies: [
      "Next.js",
      "MapboxGL / Google Maps",
      "Matterport API (3D tours)",
      "DocuSign",
      "Stripe (rent payments)",
      "MQTT (building IoT)",
      "Node.js",
      "PostgreSQL + PostGIS",
    ],
    compliance: ["GDPR", "CCPA", "Fair Housing Act", "ADA", "BREEAM / LEED (green buildings)"],
  },
  {
    id: "ind-008",
    name: "SaaS & Startups",
    slug: "saas-startups",
    icon: "Rocket",
    description:
      "Startups and SaaS companies operate on a fundamentally different set of constraints: speed-to-market, capital efficiency, and the ability to pivot without rewriting everything. We are built for this. Whether you need a co-development partner from day zero or an engineering team to scale what your founding engineers built, Abstriq operates at startup speed without startup quality compromises.",
    challenges: [
      "Limited runway demanding fast, focused MVP delivery without accumulating crippling technical debt",
      "Scaling architecture past the point where the MVP's quick-and-dirty decisions cause outages",
      "Recruiting senior engineering talent in a competitive market while managing costs",
      "Integrating with the ecosystem of SaaS tools (Stripe, Segment, HubSpot, Intercom) that modern products depend on",
    ],
    solutions: [
      "MVP development in 6–12 weeks with production-grade quality using proven starter kits and architecture patterns",
      "Scalability audit and platform modernisation engagements for post-PMF companies hitting scaling limits",
      "Dedicated extended team models providing senior engineers embedded with your in-house team",
      "SaaS infrastructure setup: multi-tenancy, usage-based billing (Stripe Billing), feature flags, and onboarding flows",
    ],
    relevantServices: [
      "web-development",
      "app-development",
      "agentic-ai-solutions",
      "crm-erp-development",
    ],
    keyTechnologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Stripe",
      "Vercel",
      "AWS",
      "Supabase",
      "LaunchDarkly",
      "Segment",
    ],
    compliance: ["SOC 2 Type II", "GDPR", "CCPA", "ISO 27001"],
  },
];

export default industries;
