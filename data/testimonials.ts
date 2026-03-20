// ─── Types ────────────────────────────────────────────────────────────────────

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  quote: string;
  rating: 4 | 5;
  service: string;
  avatar: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: "t-001",
    name: "Marcus Holloway",
    title: "VP of Engineering",
    company: "Meridian Commerce Group",
    location: "Austin, TX, USA",
    quote:
      "We came to Abstriq after two failed attempts with other agencies to rebuild our e-commerce platform. Their discovery process alone was more thorough than anything we'd experienced before — they actually understood our warehouse integration requirements instead of promising to 'figure it out later.' The new Shopify Plus storefront launched on time, and our conversion rate went from 1.9% to 3.4% within 60 days. We've since engaged them for a second project.",
    rating: 5,
    service: "ecommerce-development",
    avatar: "/images/team/avatar1.jpg",
  },
  {
    id: "t-002",
    name: "Priya Nambiar",
    title: "Chief Product Officer",
    company: "Lendify Financial",
    location: "London, UK",
    quote:
      "Abstriq built our AI-powered loan application assistant, and the impact has been remarkable. Application completion rates improved by 41% and our support ticket volume for application queries dropped by 60% in the first quarter. The team was transparent about model limitations from day one and built in the right human escalation paths — which is exactly what you need in a regulated industry. Communication across time zones was seamless.",
    rating: 5,
    service: "agentic-ai-solutions",
    avatar: "/images/team/avatar2.jpg",
  },
  {
    id: "t-003",
    name: "Dietrich Rausch",
    title: "Head of Operations Technology",
    company: "Rausch Precision Parts GmbH",
    location: "Stuttgart, Germany",
    quote:
      "Our pressing line was running blind — no real-time OEE data, reactive maintenance, and quality defects we only found at final inspection. Abstriq deployed IIoT sensors across 14 machines and built us a custom SCADA dashboard that our operators actually want to use. Unplanned downtime is down 28% and we caught a bearing wear pattern two weeks before it would have caused a full line stoppage. The ROI calculation wrote itself.",
    rating: 5,
    service: "industrial-automation",
    avatar: "/images/team/avatar3.jpg",
  },
  {
    id: "t-004",
    name: "Rachel Tanaka",
    title: "Director of Digital Products",
    company: "CarePoint Health Network",
    location: "Chicago, IL, USA",
    quote:
      "The patient engagement app Abstriq built for us has a 4.8-star rating on both stores — which is almost unheard of in healthcare apps. They took our complex appointment scheduling logic and made it genuinely intuitive for patients, including elderly users who aren't tech-savvy. The HIPAA compliance review they conducted was thorough and gave our legal team confidence. We've since expanded the app's feature set with them twice.",
    rating: 5,
    service: "app-development",
    avatar: "/images/team/avatar4.jpg",
  },
  {
    id: "t-005",
    name: "James Okoye",
    title: "Founder & CEO",
    company: "Talentflow EdTech",
    location: "Lagos, Nigeria",
    quote:
      "As a Series A startup, we needed a technology partner who could move fast without cutting corners. Abstriq delivered our full learning platform in 14 weeks — a timeline I was sceptical about until I saw how organised their sprint process was. The platform handles 8,000 concurrent learners without breaking a sweat, and the admin tooling they built has cut our content team's publishing time by half. I recommend them to every founder I know.",
    rating: 5,
    service: "web-development",
    avatar: "/images/team/avatar5.jpg",
  },
  {
    id: "t-006",
    name: "Sofie Bergqvist",
    title: "CRM Manager",
    company: "NordStar Renewables AB",
    location: "Stockholm, Sweden",
    quote:
      "We were running our sales team on spreadsheets and a poorly configured Salesforce instance that nobody used consistently. Abstriq came in, cleaned up the data mess, rebuilt our Salesforce configuration around how our team actually sells, and delivered training that genuinely changed behaviour. Pipeline forecast accuracy improved from about 55% to 84% within a quarter. Worth every krona.",
    rating: 5,
    service: "crm-erp-development",
    avatar: "/images/team/avatar6.jpg",
  },
  {
    id: "t-007",
    name: "Anand Krishnaswamy",
    title: "CTO",
    company: "ShopMart India",
    location: "Bengaluru, India",
    quote:
      "We needed a headless commerce architecture that could serve 50,000 concurrent users during our annual sale event. The previous vendor's implementation would crash at 15,000. Abstriq rebuilt the storefront on Next.js with proper edge caching and database query optimisation — our last sale event peaked at 68,000 concurrent users with zero downtime. They're also incredibly easy to work with day-to-day.",
    rating: 5,
    service: "ecommerce-development",
    avatar: "/images/team/avatar7.jpg",
  },
  {
    id: "t-008",
    name: "Catherine Meier",
    title: "VP Product Management",
    company: "Axiom SaaS Group",
    location: "Amsterdam, Netherlands",
    quote:
      "We hired Abstriq to rebuild our ageing SaaS dashboard — the old one was Angular 8 and collapsing under its own technical debt. The new Next.js platform is dramatically faster, and the component library they built has let our internal team add new features at three times the pace. The hand-off documentation and code quality were exceptional. I've worked with a dozen development agencies over my career; Abstriq is at the top.",
    rating: 4,
    service: "web-development",
    avatar: "/images/team/avatar8.jpg",
  },
];

export default testimonials;
