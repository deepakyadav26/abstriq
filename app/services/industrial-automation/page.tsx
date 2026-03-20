'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Factory, Cpu, Wifi, Bot, Database, Wrench, BarChart3, Shield,
  ChevronDown, CheckCircle2, ArrowRight, Zap, Globe, Layers,
  TrendingDown, TrendingUp, AlertTriangle, Activity, Brain,
  Smartphone, ShoppingCart, Server, Network,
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

const pillars = [
  {
    icon: Wifi,
    title: 'Connected',
    desc: 'Every machine, sensor, and system in your plant communicates in real time via industrial protocols — OPC-UA, MQTT, Modbus, and Profinet — feeding a unified data fabric.',
  },
  {
    icon: Brain,
    title: 'Intelligent',
    desc: 'Machine learning models run at the edge and in the cloud, detecting anomalies, predicting failures, and optimising setpoints autonomously without waiting for human review.',
  },
  {
    icon: Layers,
    title: 'Flexible',
    desc: 'Modular automation architectures that can be reconfigured for new product variants without re-programming the entire line — critical for high-mix, low-volume manufacturing.',
  },
  {
    icon: Zap,
    title: 'Efficient',
    desc: 'Continuous process optimisation through data-driven insights reduces energy consumption, minimises scrap rates, and maximises throughput on every shift.',
  },
];

const subServices = [
  {
    icon: Cpu,
    title: 'PLC & SCADA Systems',
    desc: 'Design, programming, and commissioning of PLC control systems and SCADA HMI applications for process and discrete manufacturing.',
    features: ['Siemens TIA Portal programming', 'Allen-Bradley Studio 5000', 'Ignition SCADA development'],
  },
  {
    icon: Wifi,
    title: 'IoT & IIoT Solutions',
    desc: 'End-to-end Industrial IoT: sensor selection, edge gateway setup, cloud ingestion, real-time dashboards, and alerting.',
    features: ['MQTT / OPC-UA brokers', 'ThingsBoard & Azure IoT Hub', 'Predictive alert pipelines'],
  },
  {
    icon: Bot,
    title: 'Robotics & Cobots Integration',
    desc: 'Integration of collaborative robots (cobots) into assembly, welding, pick-and-place, and quality inspection workflows.',
    features: ['UR / KUKA / FANUC integration', 'Vision-guided picking', 'Safety cell design'],
  },
  {
    icon: Database,
    title: 'Manufacturing Execution Systems',
    desc: 'MES implementation connecting shop floor machines to ERP, tracking WIP, genealogy, and production performance in real time.',
    features: ['SAP MES / Ignition MES', 'OEE tracking & analytics', 'Barcode / RFID traceability'],
  },
  {
    icon: Network,
    title: 'Digital Twin Development',
    desc: 'Virtual replicas of physical assets and production lines for simulation, optimisation, and predictive maintenance without production risk.',
    features: ['Azure Digital Twins', 'NVIDIA Omniverse', 'Physics-based simulation'],
  },
  {
    icon: Wrench,
    title: 'Process Automation & Optimisation',
    desc: 'Statistical process control, recipe management, and closed-loop control strategies that reduce variability and improve quality.',
    features: ['SPC & control charts', 'Advanced Process Control (APC)', 'Energy management'],
  },
  {
    icon: AlertTriangle,
    title: 'Industrial AI & Predictive Maintenance',
    desc: 'ML models trained on vibration, temperature, and current signatures to predict equipment failures days before they occur.',
    features: ['Vibration signature analysis', 'Remaining useful life models', 'Anomaly detection agents'],
  },
  {
    icon: Activity,
    title: 'CMMS & Asset Management',
    desc: 'Computerised Maintenance Management Systems that schedule preventive maintenance, track spare parts, and report on asset health.',
    features: ['IBM Maximo / SAP PM', 'Mobile maintenance apps', 'Spare parts optimisation'],
  },
];

const techStack = [
  {
    label: 'PLC / HMI',
    icon: Cpu,
    items: ['Siemens TIA Portal', 'Allen-Bradley (Rockwell)', 'Mitsubishi GX Works', 'Omron Sysmac', 'Beckhoff TwinCAT'],
  },
  {
    label: 'SCADA / MES',
    icon: BarChart3,
    items: ['Ignition (Inductive Automation)', 'Siemens WinCC', 'FactoryTalk (Rockwell)', 'Wonderware', 'GE iFIX'],
  },
  {
    label: 'IoT & Edge',
    icon: Wifi,
    items: ['MQTT / OPC-UA', 'Node-RED', 'ThingsBoard', 'Azure IoT Hub', 'AWS Greengrass', 'NVIDIA Jetson'],
  },
  {
    label: 'Digital Twin',
    icon: Network,
    items: ['Azure Digital Twins', 'NVIDIA Omniverse', 'PTC Creo Simulation', 'Simio', 'Plant Simulation'],
  },
  {
    label: 'Industrial AI',
    icon: Brain,
    items: ['Python / PyTorch', 'TensorFlow Lite (Edge)', 'AWS SageMaker', 'MATLAB / Simulink', 'InfluxDB'],
  },
  {
    label: 'Protocols',
    icon: Server,
    items: ['Modbus TCP/RTU', 'Profinet', 'EtherNet/IP', 'BACnet', 'PROFIBUS', 'DNP3'],
  },
];

const roiMetrics = [
  {
    icon: TrendingDown,
    value: '25–40%',
    label: 'Downtime Reduction',
    desc: 'Predictive maintenance catches failures before they cause unplanned stoppages.',
    color: 'text-blue-600',
  },
  {
    icon: Zap,
    value: '15–30%',
    label: 'Energy Savings',
    desc: 'Automated demand response and process optimisation cut utility consumption.',
    color: 'text-green-600',
  },
  {
    icon: TrendingUp,
    value: '20–35%',
    label: 'OEE Improvement',
    desc: 'Real-time visibility and AI setpoint optimisation maximise throughput and quality.',
    color: 'text-orange-600',
  },
  {
    icon: AlertTriangle,
    value: '50%',
    label: 'Faster Anomaly Detection',
    desc: 'Edge AI detects process deviations in milliseconds vs. minutes for human operators.',
    color: 'text-purple-600',
  },
];

const safetyStandards = [
  { label: 'ISA/IEC 62443', desc: 'Industrial cybersecurity standard for IACS — zones, conduits, and security levels.' },
  { label: 'IEC 61508', desc: 'Functional safety for E/E/PE safety-related systems. SIL 1–3 assessment and verification.' },
  { label: 'ISO 13849', desc: 'Safety of machinery — safety-related parts of control systems. PLe certification support.' },
  { label: 'NFPA 70E', desc: 'Electrical safety in the workplace — arc flash hazard analysis and PPE requirements.' },
  { label: 'IEC 61511', desc: 'Functional safety for the process industry sector — Safety Instrumented Systems (SIS).' },
  { label: 'ISO 10218', desc: 'Industrial robot safety requirements — safeguarding, risk assessment, and integration.' },
];

const faqs = [
  {
    q: 'What is Industry 4.0 and how does it apply to my factory?',
    a: 'Industry 4.0 is the integration of digital technologies — IoT, AI, cloud computing, and cyber-physical systems — into manufacturing and industrial processes. In practice, it means connecting your machines to collect real-time data, applying AI to make sense of it, and using those insights to automate decisions and optimise operations without manual intervention.',
  },
  {
    q: 'How do you interface with legacy PLCs and machines?',
    a: 'Most legacy equipment supports standard industrial protocols like Modbus RTU, OPC-DA, or even serial communication. We deploy industrial protocol converters and edge gateways (Moxa, HMS Anybus, or custom Node-RED) to extract data from older machines and bring them into modern IoT platforms without replacing the existing PLC infrastructure.',
  },
  {
    q: 'What is OEE and how do you improve it?',
    a: "Overall Equipment Effectiveness = Availability × Performance × Quality. We instrument your machines to measure each factor in real time, identify the top loss categories via Pareto analysis, and implement targeted improvements — whether that's reducing changeover time, eliminating micro-stops, or improving first-pass yield through closed-loop quality control.",
  },
  {
    q: 'How long does an industrial automation project take?',
    a: 'A focused IoT monitoring and dashboard project can be operational in 8–12 weeks. A full PLC + SCADA system for a new production line takes 16–32 weeks depending on scope. MES implementations for enterprise factories typically run 6–18 months. We always break projects into phases so you get value incrementally.',
  },
  {
    q: 'What cybersecurity measures do you implement for OT systems?',
    a: "OT cybersecurity is a specialist discipline. We follow ISA/IEC 62443 — segmenting OT networks from IT with DMZ architectures, implementing industrial firewalls (Tofino, Fortinet FortiGate-Rugged), enforcing role-based access control on SCADA systems, and providing regular vulnerability assessments for industrial control systems.",
  },
  {
    q: 'Can predictive maintenance work on a small factory with limited data?',
    a: "Yes. You don't need years of failure history. We start with condition monitoring sensors and use unsupervised anomaly detection on normal operating patterns. As data accumulates, models become more specific. Even at early stages, threshold-based and statistical process control alerts catch developing problems before they cause failures.",
  },
  {
    q: 'What is a digital twin and is it worth the investment?',
    a: 'A digital twin is a dynamic virtual model of a physical asset or process that updates in real time from sensor data. The primary ROI comes from using it to simulate process changes, predict maintenance needs, and train operators without production risk. For high-value assets or complex processes, the payback period is typically 12–24 months.',
  },
  {
    q: 'Do you support remote monitoring and alerting?',
    a: 'Yes. Our IIoT platforms include mobile-friendly dashboards accessible from anywhere, configurable alert rules (email, SMS, Microsoft Teams, PagerDuty), and remote diagnostics capabilities that let your maintenance team respond to issues without being on the factory floor.',
  },
  {
    q: 'What are cobots and are they safe to work alongside humans?',
    a: "Collaborative robots (cobots) are designed from the ground up to work safely next to humans — they have force-torque sensors, rounded edges, and speed/force limiting that stops them immediately on contact. We conduct risk assessments per ISO 10218 and ISO/TS 15066 for every cobot installation to ensure compliance with CE/UL machine safety requirements.",
  },
  {
    q: 'How do you handle training for our maintenance team?',
    a: "Every project includes a structured knowledge transfer programme. We deliver hands-on training sessions for your maintenance engineers covering system architecture, routine maintenance tasks, alarm management, and basic troubleshooting. Documentation includes P&IDs, network diagrams, PLC program descriptions, and operating procedures.",
  },
];

const relatedServices = [
  { name: 'Agentic AI', slug: 'agentic-ai-solutions', icon: Brain, desc: 'LLM agents, RAG & AI automation' },
  { name: 'Web Development', slug: 'web-development', icon: Globe, desc: 'Full-stack web apps & dashboards' },
  { name: 'App Development', slug: 'app-development', icon: Smartphone, desc: 'Mobile apps for field teams' },
  { name: 'E-commerce', slug: 'ecommerce-development', icon: ShoppingCart, desc: 'Shopify, headless commerce & CRO' },
  { name: 'CRM & ERP', slug: 'crm-erp-development', icon: BarChart3, desc: 'Salesforce, Odoo & custom systems' },
];

export default function IndustrialAutomationPage() {
  const pillarsRef = useRef<HTMLElement>(null);
  const subRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLElement>(null);
  const roiRef = useRef<HTMLElement>(null);
  const safetyRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const relatedRef = useRef<HTMLElement>(null);

  const pillarsInView = useInView(pillarsRef, { once: true, margin: '-80px' });
  const subInView = useInView(subRef, { once: true, margin: '-80px' });
  const stackInView = useInView(stackRef, { once: true, margin: '-80px' });
  const roiInView = useInView(roiRef, { once: true, margin: '-80px' });
  const safetyInView = useInView(safetyRef, { once: true, margin: '-80px' });
  const faqInView = useInView(faqRef, { once: true, margin: '-80px' });
  const relatedInView = useInView(relatedRef, { once: true, margin: '-80px' });

  const [openStep, setOpenStep] = useState<number | null>(null);

  return (
    <main>
      {/* -- HERO -- */}
      <section
        className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
        style={{ background: 'linear-gradient(135deg, #08080F 0%, #0C0C1A 50%, #08080F 100%)' }}
      >
        <div className="absolute inset-0 bg-dot-grid opacity-50" />
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

        <div className="section-container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-8">
            <Breadcrumbs crumbs={[{ name: 'Services', href: '/services' }, { name: 'Industrial Automation', href: '/services/industrial-automation' }]} />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                <span className="section-badge mb-5"><Factory className="w-4 h-4" /> Industrial Automation Services</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-100 mb-5 leading-tight">
                Industry 4.0{' '}<span className="gradient-text">Delivered</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-slate-400 mb-8 leading-relaxed">
                PLC programming, SCADA systems, IIoT connectivity, predictive maintenance, and digital twin development —
                we modernise manufacturing operations to reduce downtime, cut energy costs, and boost OEE.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link href="/contact" className="cta-primary">Modernise Your Operations <ArrowRight className="w-4 h-4" /></Link>
                <Link href="/case-studies" className="cta-secondary">View Case Studies <ArrowRight className="w-4 h-4" /></Link>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }}
                className="flex flex-wrap gap-8 pt-6 border-t border-white/[0.06]">
                {[{ value: '35%', label: 'Avg Downtime Reduction' }, { value: 'IIoT', label: 'Ready Architecture' }, { value: 'PLC+SCADA', label: 'Full Stack OT' }, { value: 'ISO', label: 'IEC 62443 Compliant' }].map((m) => (
                  <div key={m.label}>
                    <div className="text-2xl font-display font-black gradient-text">{m.value}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
              className="relative hidden lg:flex items-center justify-center h-72">
              <div className="absolute inset-0 border-2 border-dashed border-orange-500/20 rounded-full scale-90 opacity-70" />
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-32 h-32 rounded-3xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-2xl shadow-orange-500/20 z-10">
                <Factory className="w-16 h-16 text-white" />
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
                className="absolute top-0 right-8 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">35%</div>
                <div className="text-xs text-slate-500 font-medium">Less Downtime</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute top-4 left-0 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">OEE+</div>
                <div className="text-xs text-slate-500 font-medium">Optimised</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
                className="absolute bottom-4 right-4 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">14</div>
                <div className="text-xs text-slate-500 font-medium">Machines IIoT&apos;d</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute bottom-8 left-4 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">28%</div>
                <div className="text-xs text-slate-500 font-medium">Unplanned Stops ↓</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* -- CLIENT OUTCOMES -- */}
      <section className="py-10 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-white text-center">
            {[
              { value: '28%', label: 'Unplanned Downtime Cut', sub: 'Rausch Precision Parts GmbH' },
              { value: '35%', label: 'Less Downtime Overall', sub: 'LogiFlow manufacturing plants' },
              { value: '14', label: 'Machines IIoT Connected', sub: 'single plant deployment' },
              { value: '2wk', label: 'Bearing Fault Early Warning', sub: 'predictive maintenance win' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl sm:text-4xl font-display font-black mb-1">{s.value}</div>
                <div className="text-sm font-semibold text-orange-100 mb-0.5">{s.label}</div>
                <div className="text-xs text-orange-200/70">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- INDUSTRY 4.0 PILLARS -- */}
      <section ref={pillarsRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={pillarsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Factory className="w-4 h-4" /> Industry 4.0
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Four Pillars of the Smart Factory
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Every automation engagement we deliver is built on these four interconnected capabilities that define the
              modern, data-driven manufacturing enterprise.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                animate={pillarsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card card-hover p-6 text-center"
              >
                <div className="service-icon mx-auto mb-4">
                  <p.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-slate-100 mb-2">{p.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* -- SUB-SERVICES -- */}
      <section ref={subRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={subInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Cpu className="w-4 h-4" /> Automation Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              End-to-End Automation Capabilities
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

      {/* -- TECH STACK -- */}
      <section ref={stackRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={stackInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Cpu className="w-4 h-4" /> Technology Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Industrial-Grade Technology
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

      {/* -- ROI METRICS -- */}
      <section ref={roiRef} className="section-padding darker-section">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={roiInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge section-badge-dark mb-4">
              <TrendingUp className="w-4 h-4" /> ROI Impact
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-4">
              Measurable Results, Not Just Technology
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Our automation projects are measured against business outcomes, not just technical deliverables.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {roiMetrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 30 }}
                animate={roiInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card-dark p-6 text-center"
              >
                <div className={`text-4xl font-display font-black mb-2 ${metric.color}`}>{metric.value}</div>
                <h3 className="font-display font-bold text-white mb-2 text-sm">{metric.label}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{metric.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* -- SAFETY & COMPLIANCE -- */}
      <section ref={safetyRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={safetyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Shield className="w-4 h-4" /> Safety & Compliance
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Functional Safety & Regulatory Compliance
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Industrial automation must meet stringent safety and regulatory requirements. We design to standards from
              the outset — not as an afterthought.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {safetyStandards.map((std, i) => (
              <motion.div
                key={std.label}
                initial={{ opacity: 0, y: 20 }}
                animate={safetyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass-card p-5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-orange-500" />
                  <h3 className="font-display font-bold text-slate-100 text-sm">{std.label}</h3>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed">{std.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* -- FAQ -- */}
      <section ref={faqRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Factory className="w-4 h-4" /> FAQ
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

      {/* -- RELATED SERVICES -- */}
      <section ref={relatedRef} className="section-padding" style={{ background: '#0C0C1A' }}>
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
        title="Modernise Your Manufacturing Operations"
        subtitle="From legacy PLC upgrades to full Industry 4.0 transformation — we bring the expertise to make it happen safely and on schedule."
        primaryText="Start Your Automation Project"
        primaryHref="/contact"
        secondaryText="View Case Studies"
        secondaryHref="/case-studies"
      />
    </main>
  );
}
