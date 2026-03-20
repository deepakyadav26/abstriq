// ─── Types ────────────────────────────────────────────────────────────────────

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  photo: string;
  linkedin: string;
  skills: string[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

export const team: TeamMember[] = [
  {
    id: "tm-001",
    name: "Arjun Mehta",
    title: "Chief Executive Officer",
    bio: "Arjun founded Abstriq in 2018 after a decade leading product and engineering teams at Infosys and a Series B SaaS startup in Singapore. He is obsessed with the intersection of deep technical craft and measurable business outcomes, and spends most of his time helping clients translate technology investments into competitive advantage. He holds an MBA from IIM Ahmedabad and a B.Tech in Computer Science from IIT Bombay.",
    photo: "/images/team/member1.jpg",
    linkedin: "#",
    skills: [
      "Product Strategy",
      "Business Development",
      "Enterprise Sales",
      "Team Leadership",
      "P&L Management",
      "Digital Transformation",
    ],
  },
  {
    id: "tm-002",
    name: "Vikram Nair",
    title: "Chief Technology Officer",
    bio: "Vikram has 16 years of engineering experience, having previously served as a Principal Engineer at Thoughtworks and Staff Engineer at a fintech unicorn in Bangalore. He architected platforms that collectively serve over 50 million users, and now steers Abstriq's engineering culture, technology decisions, and quality standards. He is a passionate open-source contributor and a regular speaker at JSConf and DevFest India.",
    photo: "/images/team/member2.jpg",
    linkedin: "#",
    skills: [
      "System Architecture",
      "TypeScript",
      "Node.js",
      "Kubernetes",
      "Distributed Systems",
      "Engineering Management",
      "DevOps",
    ],
  },
  {
    id: "tm-003",
    name: "Dr. Sneha Iyer",
    title: "Head of AI & Machine Learning",
    bio: "Sneha holds a PhD in Computational Linguistics from IIT Madras and spent four years as a research scientist at Google DeepMind's Bangalore office before joining Abstriq. She leads the Agentic AI practice, overseeing LLM integration projects, RAG pipeline design, and the company's proprietary AI evaluation frameworks. She is the author of three peer-reviewed papers on multi-modal retrieval and is a founding member of the Women in AI India collective.",
    photo: "/images/team/member3.jpg",
    linkedin: "#",
    skills: [
      "Large Language Models",
      "RAG Systems",
      "PyTorch",
      "Hugging Face",
      "NLP",
      "LangChain",
      "AI Evaluation",
      "Python",
    ],
  },
  {
    id: "tm-004",
    name: "Rohan Desai",
    title: "Lead Web Developer",
    bio: "Rohan is a full-stack engineer with 10 years of experience specialising in Next.js, React, and Node.js. He has led the delivery of over 80 web projects at Abstriq, from high-traffic media properties to complex SaaS platforms with multi-tenant architectures. Rohan is Abstriq's internal evangelist for performance engineering — he will happily give a 45-minute talk about Core Web Vitals to anyone who stays still long enough.",
    photo: "/images/team/member4.jpg",
    linkedin: "#",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "Performance Optimisation",
      "CI/CD",
    ],
  },
  {
    id: "tm-005",
    name: "Preethi Subramaniam",
    title: "App Development Lead",
    bio: "Preethi leads Abstriq's mobile practice with 9 years of experience across native iOS (Swift), native Android (Kotlin), and cross-platform development (React Native, Flutter). She has shipped consumer apps with millions of downloads and enterprise mobile platforms used by global logistics and healthcare organisations. She is a Google Developer Expert for Android and mentors women engineers through the She Codes India programme.",
    photo: "/images/team/member5.jpg",
    linkedin: "#",
    skills: [
      "Swift",
      "SwiftUI",
      "Kotlin",
      "Jetpack Compose",
      "React Native",
      "Flutter",
      "Mobile Architecture",
      "App Store Optimisation",
    ],
  },
  {
    id: "tm-006",
    name: "Rajesh Kulkarni",
    title: "Industrial Automation Lead",
    bio: "Rajesh brings 14 years of OT engineering experience, having worked on automation projects for Tata Steel, Bosch, and a tier-1 automotive supplier before joining Abstriq. He is a TÜV-certified Functional Safety Engineer (IEC 62061) and holds Siemens TIA Portal and Rockwell Automation certifications. He leads the industrial practice, managing on-site commissioning teams and building the engineering capability that makes Abstriq's OT projects stand apart from pure-play IT firms.",
    photo: "/images/team/member6.jpg",
    linkedin: "#",
    skills: [
      "PLC Programming",
      "SCADA",
      "OPC-UA",
      "IIoT",
      "Functional Safety",
      "Industrial Networks",
      "Siemens TIA Portal",
      "Project Management",
    ],
  },
  {
    id: "tm-007",
    name: "Anika Sharma",
    title: "UX Design Lead",
    bio: "Anika is a human-centred designer with 8 years of experience spanning enterprise SaaS, consumer apps, and e-commerce. She leads Abstriq's design practice, championing research-driven design processes that connect user insight directly to engineering decisions. Before Abstriq, she led design at a healthcare startup that was acquired by Philips and ran UX teams at Flipkart. She is a certified usability analyst (CUA) and a frequent contributor to UX Collective.",
    photo: "/images/team/member7.jpg",
    linkedin: "#",
    skills: [
      "Figma",
      "User Research",
      "Information Architecture",
      "Design Systems",
      "Usability Testing",
      "Interaction Design",
      "Accessibility (WCAG)",
      "Framer",
    ],
  },
  {
    id: "tm-008",
    name: "Karan Patel",
    title: "Head of Business Development",
    bio: "Karan owns Abstriq's growth strategy and client acquisition, with a focus on the US, UK, and EU markets. He has a decade of experience in technology sales and partnerships, having previously led APAC business development for a London-based digital consultancy and sales engineering at a Series C SaaS company. He combines deep technical literacy with strong commercial instincts, which means client conversations stay honest and scopes are set for success from day one.",
    photo: "/images/team/member8.jpg",
    linkedin: "#",
    skills: [
      "Business Development",
      "Solution Selling",
      "Proposal Writing",
      "Partner Management",
      "Account Management",
      "Market Strategy",
    ],
  },
];

export default team;
