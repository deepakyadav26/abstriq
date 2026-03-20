'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  BarChart3, Users, Database, Layers, Zap, Shield, Globe, Code2,
  ChevronDown, CheckCircle2, ArrowRight, RefreshCw, TrendingUp,
  Building, Heart, ShoppingCart, Factory, Smartphone, Brain,
  GitBranch, Package, FileText, DollarSign,
} from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import CTABand from '@/components/sections/CTABand';

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left"
        aria-expanded={open}
      >
        <span className="font-display font-semibold text-slate-100 pr-4 text-sm sm:text-base">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-300 ${open ? 'rotate-180 text-orange-500' : ''}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-white/[0.06]">
              <p className="text-slate-400 text-sm leading-relaxed pt-3">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const crmVsErp = {
  crm: {
    label: 'CRM — Customer Relationship Management',
    icon: Users,
    color: 'border-orange-500/20',
    accent: 'text-orange-600',
    points: [
      'Lead capture, scoring & qualification',
      'Sales pipeline & opportunity management',
      'Contact & account management',
      'Email campaigns & marketing automation',
      'Customer support & ticketing',
      'Activity logging & call recording',
      'Revenue forecasting & quotas',
      'Customer 360 unified profile',
    ],
  },
  erp: {
    label: 'ERP — Enterprise Resource Planning',
    icon: Building,
    color: 'border-blue-500/20',
    accent: 'text-blue-600',
    points: [
      'Financial accounting & general ledger',
      'Inventory & warehouse management',
      'Procurement & supplier management',
      'Manufacturing & production planning',
      'Payroll & human resources',
      'Project management & costing',
      'Business intelligence & reporting',
      'Regulatory compliance & audit trails',
    ],
  },
};

const subServices = [
  {
    icon: Users,
    title: 'Custom CRM Development',
    desc: 'Fully bespoke CRM systems built around your exact sales process, team structure, and data model.',
    features: ['Custom pipeline stages', 'Field-level permissions', 'API integration layer'],
  },
  {
    icon: Building,
    title: 'Custom ERP Development',
    desc: 'Modular ERP systems that start lean and expand to cover finance, inventory, HR, and manufacturing.',
    features: ['Role-based dashboards', 'Multi-entity / multi-currency', 'Approval workflow engine'],
  },
  {
    icon: TrendingUp,
    title: 'Salesforce Customisation',
    desc: 'Apex triggers, LWC components, Flow automations, and AppExchange integrations that extend Salesforce beyond its defaults.',
    features: ['Apex & LWC development', 'CPQ & Revenue Cloud', 'Data Cloud integration'],
  },
  {
    icon: Layers,
    title: 'SAP Implementation',
    desc: 'S/4HANA greenfield and brownfield implementations, ABAP custom development, and Fiori UX modernisation.',
    features: ['S/4HANA migration', 'ABAP / Fiori development', 'BTP integration suite'],
  },
  {
    icon: Code2,
    title: 'Odoo Implementation',
    desc: 'End-to-end Odoo ERP & CRM deployment covering accounting, inventory, HR, manufacturing, and e-commerce modules.',
    features: ['Custom Odoo modules', 'OWL frontend components', 'Multi-company setup'],
  },
  {
    icon: GitBranch,
    title: 'HubSpot Integration',
    desc: 'HubSpot CRM, Marketing Hub, and Sales Hub configuration, custom properties, and third-party integrations.',
    features: ['HubSpot API integrations', 'Custom HubSpot apps', 'CRM data migration'],
  },
  {
    icon: Database,
    title: 'Microsoft Dynamics 365',
    desc: 'Dynamics 365 Sales, Business Central, and Finance & Operations implementations with Power Platform extensions.',
    features: ['Power Apps & Automate', 'Azure AD SSO', 'Power BI dashboards'],
  },
  {
    icon: RefreshCw,
    title: 'Data Migration & Integration',
    desc: 'Legacy-to-modern CRM/ERP migrations with full data validation, transformation, and zero-loss cut-over.',
    features: ['ETL pipeline development', 'Data quality validation', 'API middleware design'],
  },
];

const comparison = {
  offShelf: {
    label: 'Off-the-Shelf (Salesforce, SAP, Dynamics)',
    pros: [
      'Faster initial deployment',
      'Established ecosystem and support',
      'Regular vendor updates and security patches',
      'Pre-built integrations with common tools',
    ],
    cons: [
      'High per-seat licensing costs at scale',
      'Rigid data models that may not fit your process',
      'Customisation depth is limited and expensive',
      'Vendor lock-in and dependency on roadmap',
    ],
  },
  custom: {
    label: 'Custom-Built (Purpose-Built for Your Business)',
    pros: [
      'Exact fit to your workflows and terminology',
      'One-time build cost — no per-seat fees',
      'Full data ownership and portability',
      'Evolves with your business without extra licensing',
    ],
    cons: [
      'Higher upfront investment ($40K–$200K+)',
      'Requires ongoing engineering support',
      'Longer initial development timeline',
      'No vendor community or pre-built integrations',
    ],
  },
};

const industrySpecific = [
  {
    icon: Heart,
    name: 'Healthcare',
    system: 'EHR + Patient CRM',
    desc: 'Patient relationship management, appointment scheduling, clinical workflow tracking, insurance claim management, and HIPAA-compliant data handling.',
    tags: ['HL7 / FHIR', 'HIPAA compliance', 'Patient portal'],
  },
  {
    icon: Factory,
    name: 'Manufacturing',
    system: 'MES + ERP',
    desc: 'Shop floor production tracking, BOM management, work order costing, supplier quality management, and OEE-linked ERP reporting.',
    tags: ['SAP / Odoo', 'SCADA integration', 'MES connectivity'],
  },
  {
    icon: ShoppingCart,
    name: 'Retail & D2C',
    system: 'POS + CRM',
    desc: 'Unified customer profiles across online and in-store channels, loyalty programme management, inventory visibility, and returns processing.',
    tags: ['Shopify + HubSpot', 'Loyalty engine', 'Omnichannel'],
  },
  {
    icon: Building,
    name: 'Professional Services',
    system: 'PSA + ERP',
    desc: 'Project pipeline management, resource allocation, time & expense tracking, milestone billing, and profitability reporting per engagement.',
    tags: ['NetSuite / Dynamics', 'Utilisation tracking', 'SOW management'],
  },
];

const techStack = [
  {
    label: 'Salesforce',
    icon: TrendingUp,
    items: ['Apex', 'Lightning Web Components', 'SOQL / SOSL', 'AppExchange', 'CPQ', 'Data Cloud'],
  },
  {
    label: 'SAP',
    icon: Building,
    items: ['ABAP / OData', 'SAP Fiori', 'S/4HANA', 'BTP Integration Suite', 'SAP Analytics Cloud'],
  },
  {
    label: 'Odoo',
    icon: Layers,
    items: ['Python (Odoo ORM)', 'OWL / Owl.js', 'PostgreSQL', 'Odoo SH', 'REST / XML-RPC API'],
  },
  {
    label: 'Integration',
    icon: GitBranch,
    items: ['Zapier', 'Make (Integromat)', 'MuleSoft', 'Dell Boomi', 'Azure Integration Services'],
  },
  {
    label: 'ETL & Data',
    icon: Database,
    items: ['Apache Airflow', 'dbt', 'Fivetran', 'Stitch', 'Talend', 'AWS Glue'],
  },
  {
    label: 'Custom Stack',
    icon: Code2,
    items: ['Node.js / NestJS', 'Python / Django', 'PostgreSQL', 'Redis', 'React dashboards'],
  },
];

const faqs = [
  {
    q: 'Do we need a CRM, an ERP, or both?',
    a: 'CRM manages customer-facing processes — sales, marketing, and support. ERP manages back-office operations — finance, inventory, HR, and production. Most mid-market businesses need both, and the real power comes from integrating them so a closed deal in CRM automatically creates an invoice in ERP. We help you scope what you actually need today and plan for future integration.',
  },
  {
    q: 'How long does a CRM or ERP implementation take?',
    a: 'A HubSpot or Odoo CRM implementation takes 6–10 weeks. A full Odoo ERP for a 50-person company (accounting, inventory, HR) takes 12–20 weeks. Salesforce enterprise implementations typically run 20–40 weeks. SAP S/4HANA for a manufacturer can take 12–24 months. We always propose a phased approach — live on core modules first, then expand.',
  },
  {
    q: 'Should we buy Salesforce/SAP or build a custom system?',
    a: "If your process fits a standard CRM or ERP model (80%+ alignment), buy a proven platform — the ecosystem, support, and integrations are worth the licensing cost. If your business model is genuinely unique or you have a large user base where per-seat costs become prohibitive, custom development may be more economical over 3–5 years. We'll model both scenarios for you.",
  },
  {
    q: 'How painful is CRM/ERP data migration?',
    a: "Migration is one of the highest-risk parts of any CRM/ERP project — and where we invest disproportionate effort. We extract a data sample, map every field to the new schema, run transformation rules, validate results against the source, and only execute full migration after you've reviewed and signed off on the sample. We keep the source system read-only for 30 days post-migration.",
  },
  {
    q: 'How do you integrate a CRM with other tools we use?',
    a: 'CRM integrations are the backbone of operational efficiency. We connect your CRM to email (Google Workspace, Outlook), marketing automation (Klaviyo, Mailchimp), billing (Stripe, QuickBooks), support (Zendesk, Freshdesk), communication (Slack, Teams), and any custom internal tool. We prefer native APIs where available, and middleware (Zapier, Make) for simpler flows.',
  },
  {
    q: 'What is the difference between Salesforce Sales Cloud and HubSpot?',
    a: "HubSpot is easier to adopt, has a generous free tier, and excels for inbound marketing-led sales. Salesforce Sales Cloud is more powerful for complex, multi-step enterprise sales processes, has a larger ecosystem, and scales to thousands of users with sophisticated customisation. HubSpot suits growth-stage to mid-market; Salesforce suits mid-market to enterprise.",
  },
  {
    q: 'Can Odoo replace both our accounting software and our CRM?',
    a: "Yes — Odoo is a genuine all-in-one platform with modules for CRM, sales, accounting, inventory, manufacturing, HR, and project management. It's our most-recommended platform for SMEs (20–200 employees) that want to consolidate tools, because a single Odoo deployment can replace QuickBooks, HubSpot, and a separate inventory system simultaneously.",
  },
  {
    q: 'How do you handle user adoption and change management?',
    a: "Technology is 50% of the equation — adoption is the other 50%. We build role-based training programmes, write admin and end-user documentation, set up sandbox environments for practice, and conduct go-live hypercare sessions. For enterprise deployments, we recommend pairing the technical rollout with an internal change management workstream.",
  },
  {
    q: 'What ongoing support do you offer after go-live?',
    a: 'We offer tiered support plans covering bug fixes, minor enhancements, user management, and performance monitoring. For active businesses, we recommend a monthly retainer that includes a set of development hours for new features, integrations, and report building as your data and team grow.',
  },
  {
    q: 'How do you ensure data security in a cloud CRM/ERP?',
    a: "We implement field-level encryption for sensitive data, role-based access control at the record and field level, IP allowlisting for admin functions, SSO via SAML or OIDC, and audit log retention. For regulated industries (healthcare, finance), we perform a data residency and sovereignty review and can deploy to region-specific cloud instances.",
  },
];

const relatedServices = [
  { name: 'Web Development', slug: 'web-development', icon: Globe, desc: 'Full-stack web apps & marketing sites' },
  { name: 'App Development', slug: 'app-development', icon: Smartphone, desc: 'Mobile apps for field teams' },
  { name: 'Agentic AI', slug: 'agentic-ai-solutions', icon: Brain, desc: 'AI automation for CRM workflows' },
  { name: 'Industrial Automation', slug: 'industrial-automation', icon: Factory, desc: 'PLC, SCADA, IoT & Industry 4.0' },
  { name: 'E-commerce', slug: 'ecommerce-development', icon: ShoppingCart, desc: 'Shopify, headless commerce & CRO' },
];

export default function CRMERPDevelopmentPage() {
  const crmErpRef = useRef<HTMLElement>(null);
  const subRef = useRef<HTMLElement>(null);
  const comparisonRef = useRef<HTMLElement>(null);
  const industryRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const relatedRef = useRef<HTMLElement>(null);

  const crmErpInView = useInView(crmErpRef, { once: true, margin: '-80px' });
  const subInView = useInView(subRef, { once: true, margin: '-80px' });
  const comparisonInView = useInView(comparisonRef, { once: true, margin: '-80px' });
  const industryInView = useInView(industryRef, { once: true, margin: '-80px' });
  const stackInView = useInView(stackRef, { once: true, margin: '-80px' });
  const faqInView = useInView(faqRef, { once: true, margin: '-80px' });
  const relatedInView = useInView(relatedRef, { once: true, margin: '-80px' });

  return (
    <main>
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
        style={{ background: 'linear-gradient(135deg, #08080F 0%, #0C0C1A 50%, #08080F 100%)' }}
      >
        <div className="absolute inset-0 bg-dot-grid opacity-50" />
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

        <div className="section-container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-8">
            <Breadcrumbs crumbs={[{ name: 'Services', href: '/services' }, { name: 'CRM & ERP Development', href: '/services/crm-erp-development' }]} />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                <span className="section-badge mb-5"><BarChart3 className="w-4 h-4" /> CRM &amp; ERP Development Services</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-100 mb-5 leading-tight">
                Systems That Run{' '}<span className="gradient-text">Your Business</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-slate-400 mb-8 leading-relaxed">
                Custom CRM and ERP development, Salesforce customisation, SAP implementation, Odoo deployment, and
                system integrations — we build the operational backbone that scales with your business.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link href="/contact" className="cta-primary">Transform Your Operations <ArrowRight className="w-4 h-4" /></Link>
                <Link href="/case-studies" className="cta-secondary">View Case Studies <ArrowRight className="w-4 h-4" /></Link>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }}
                className="flex flex-wrap gap-8 pt-6 border-t border-white/[0.06]">
                {[{ value: '84%', label: 'Forecast Accuracy' }, { value: '6+', label: 'Platforms Certified' }, { value: 'SF+SAP', label: 'Odoo & HubSpot' }, { value: '18mo', label: 'Avg System Stability' }].map((m) => (
                  <div key={m.label}>
                    <div className="text-2xl font-display font-black gradient-text">{m.value}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
              className="relative hidden lg:flex items-center justify-center h-72">
              <div className="absolute inset-0 border-2 border-dashed border-indigo-500/20 rounded-full scale-90 opacity-70" />
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-32 h-32 rounded-3xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-2xl shadow-indigo-500/20 z-10">
                <BarChart3 className="w-16 h-16 text-white" />
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
                className="absolute top-0 right-8 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">84%</div>
                <div className="text-xs text-slate-500 font-medium">Forecast Acc.</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute top-4 left-0 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">6+</div>
                <div className="text-xs text-slate-500 font-medium">CRM Platforms</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
                className="absolute bottom-4 right-4 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">18mo</div>
                <div className="text-xs text-slate-500 font-medium">Rock Solid</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute bottom-8 left-4 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">55→84</div>
                <div className="text-xs text-slate-500 font-medium">% Forecast Lift</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CLIENT OUTCOMES ── */}
      <section className="py-10 bg-gradient-to-r from-indigo-600 via-indigo-700 to-blue-700">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-white text-center">
            {[
              { value: '55→84%', label: 'Forecast Accuracy Jump', sub: 'NordStar Renewables Salesforce' },
              { value: '18mo', label: 'System Stability', sub: 'FinanceHub CRM integration' },
              { value: '6+', label: 'Platforms We Certify', sub: 'SF, SAP, Odoo, HubSpot & more' },
              { value: '100%', label: 'On Time & Budget', sub: 'CRM/ERP delivery track record' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl sm:text-4xl font-display font-black mb-1">{s.value}</div>
                <div className="text-sm font-semibold text-indigo-100 mb-0.5">{s.label}</div>
                <div className="text-xs text-indigo-200/70">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CRM vs ERP ── */}
      <section ref={crmErpRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={crmErpInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <BarChart3 className="w-4 h-4" /> CRM vs ERP
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Understanding the Difference
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              CRM and ERP solve different problems — but together they give you a complete operational platform from
              first customer contact to final invoice reconciliation.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[crmVsErp.crm, crmVsErp.erp].map((model, i) => (
              <motion.div
                key={model.label}
                initial={{ opacity: 0, y: 30 }}
                animate={crmErpInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`glass-card p-8 border-t-4 ${model.color}`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="service-icon">
                    <model.icon className="w-5 h-5" />
                  </div>
                  <h3 className={`text-lg font-display font-black ${model.accent}`}>{model.label}</h3>
                </div>
                <ul className="space-y-3">
                  {model.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-slate-400">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUB-SERVICES ── */}
      <section ref={subRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={subInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Layers className="w-4 h-4" /> Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              End-to-End CRM & ERP Expertise
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {subServices.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={subInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="glass-card card-hover gradient-border-animated p-6"
              >
                <div className="service-icon mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-slate-100 mb-2 text-sm sm:text-base">{item.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed mb-4">{item.desc}</p>
                <ul className="space-y-1">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OFF-THE-SHELF vs CUSTOM ── */}
      <section ref={comparisonRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={comparisonInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <DollarSign className="w-4 h-4" /> Build vs Buy
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              The True Cost of Your Decision
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              We help you make an objective, numbers-driven build vs. buy decision before recommending an approach.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[comparison.offShelf, comparison.custom].map((opt, i) => (
              <motion.div
                key={opt.label}
                initial={{ opacity: 0, y: 30 }}
                animate={comparisonInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="glass-card p-8"
              >
                <h3 className="font-display font-bold text-slate-100 mb-6 text-sm sm:text-base">{opt.label}</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold text-green-400 uppercase tracking-wider mb-2">Advantages</p>
                    <ul className="space-y-2">
                      {opt.pros.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-slate-400">
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-red-500 uppercase tracking-wider mb-2 mt-4">Considerations</p>
                    <ul className="space-y-2">
                      {opt.cons.map((c) => (
                        <li key={c} className="flex items-start gap-2 text-sm text-slate-500">
                          <FileText className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRY-SPECIFIC ── */}
      <section ref={industryRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={industryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Building className="w-4 h-4" /> Industry Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Purpose-Built for Your Vertical
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industrySpecific.map((ind, i) => (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 30 }}
                animate={industryInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card card-hover p-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="service-icon">
                    <ind.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-100 text-sm">{ind.name}</h3>
                    <p className="text-xs text-orange-600 font-semibold">{ind.system}</p>
                  </div>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed mb-4">{ind.desc}</p>
                <div className="flex flex-wrap gap-1">
                  {ind.tags.map((tag) => (
                    <span key={tag} className="tech-badge text-xs">{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section ref={stackRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={stackInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Code2 className="w-4 h-4" /> Technology Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Certified Across Leading Platforms
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {techStack.map((group, i) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 30 }}
                animate={stackInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="service-icon">
                    <group.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-slate-100">{group.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="tech-badge text-xs">{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section ref={faqRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <BarChart3 className="w-4 h-4" /> FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={faqInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <FAQItem q={faq.q} a={faq.a} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RELATED SERVICES ── */}
      <section ref={relatedRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={relatedInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-100 mb-3">Related Services</h2>
            <p className="text-slate-500">Explore more of what Abstriq offers</p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4">
            {relatedServices.map((svc, i) => (
              <motion.div
                key={svc.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={relatedInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link href={`/services/${svc.slug}`} className="glass-card card-hover flex items-center gap-3 px-5 py-4 min-w-[200px]">
                  <div className="service-icon w-10 h-10">
                    <svc.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-slate-100 text-sm">{svc.name}</div>
                    <div className="text-xs text-slate-500">{svc.desc}</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Transform Your Business Operations"
        subtitle="CRM, ERP, or a custom operational platform — we architect the system that lets your team focus on growth, not manual processes."
        primaryText="Discuss Your Requirements"
        primaryHref="/contact"
        secondaryText="View Case Studies"
        secondaryHref="/case-studies"
      />
    </main>
  );
}
