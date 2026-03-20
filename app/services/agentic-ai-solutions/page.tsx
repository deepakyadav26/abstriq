'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Brain, Cpu, Database, Network, Bot, Eye, MessageSquare, Workflow,
  ChevronDown, CheckCircle2, ArrowRight, Zap, Shield, Globe, Code2,
  Microscope, TrendingUp, Scale, Users, Smartphone, Factory,
  ShoppingCart, BarChart3, Lock, Heart,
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

const subServices = [
  {
    icon: Bot,
    title: 'AI Agent Development',
    desc: 'Autonomous agents that plan, use tools, and complete multi-step tasks with minimal human intervention.',
    features: ['ReAct reasoning loops', 'Tool & API use', 'Long-horizon task execution'],
  },
  {
    icon: Cpu,
    title: 'LLM Integration & Fine-Tuning',
    desc: 'Connect your product to GPT-4o, Claude 3.5, Llama 3.1, or custom-trained models via secure APIs.',
    features: ['Prompt engineering', 'LoRA / QLoRA fine-tuning', 'Function calling & structured output'],
  },
  {
    icon: Database,
    title: 'RAG Systems',
    desc: 'Retrieval-Augmented Generation pipelines that give LLMs grounded access to your proprietary knowledge base.',
    features: ['Vector ingestion pipeline', 'Hybrid dense + sparse search', 'Citation & source attribution'],
  },
  {
    icon: MessageSquare,
    title: 'AI Chatbots & Virtual Assistants',
    desc: 'Conversational AI that handles customer support, internal knowledge queries, and lead qualification.',
    features: ['Multi-turn context', 'Handoff to human agents', 'WhatsApp, Slack, Web widget'],
  },
  {
    icon: Workflow,
    title: 'Workflow Automation with AI',
    desc: 'AI-powered automation that replaces manual, rule-based workflows with intelligent decision-making.',
    features: ['Document classification', 'Email triage automation', 'CRM auto-enrichment'],
  },
  {
    icon: Eye,
    title: 'Computer Vision',
    desc: 'Image and video analysis pipelines for defect detection, OCR, object counting, and visual QA.',
    features: ['YOLO / SAM detection', 'OCR & document parsing', 'Video stream analysis'],
  },
  {
    icon: Brain,
    title: 'NLP Solutions',
    desc: 'Named entity recognition, sentiment analysis, summarisation, and translation for unstructured text data.',
    features: ['Multi-language support', 'Domain-specific fine-tuning', 'Batch & real-time inference'],
  },
  {
    icon: TrendingUp,
    title: 'AI Strategy & Consulting',
    desc: 'Roadmap planning, use-case prioritisation, build vs. buy analysis, and responsible AI governance.',
    features: ['AI maturity assessment', 'ROI modelling', 'Vendor evaluation'],
  },
];

const techStack = [
  {
    label: 'Foundation LLMs',
    icon: Brain,
    items: ['GPT-4o', 'Claude 3.5 Sonnet', 'Llama 3.1 70B', 'Gemini 1.5 Pro', 'Mistral Large', 'Qwen 2.5'],
  },
  {
    label: 'Agent Frameworks',
    icon: Workflow,
    items: ['LangChain', 'LangGraph', 'LlamaIndex', 'CrewAI', 'AutoGen', 'Semantic Kernel'],
  },
  {
    label: 'Vector Databases',
    icon: Database,
    items: ['Pinecone', 'Weaviate', 'ChromaDB', 'Qdrant', 'pgvector', 'Milvus'],
  },
  {
    label: 'ML Frameworks',
    icon: Cpu,
    items: ['PyTorch', 'TensorFlow', 'Hugging Face', 'Transformers', 'PEFT', 'DeepSpeed'],
  },
  {
    label: 'Cloud ML',
    icon: Globe,
    items: ['AWS SageMaker', 'Azure ML', 'Google Vertex AI', 'Lambda GPU', 'RunPod'],
  },
  {
    label: 'MLOps',
    icon: Code2,
    items: ['MLflow', 'Weights & Biases', 'DVC', 'BentoML', 'Triton', 'Prometheus'],
  },
];

const industries = [
  {
    icon: Heart,
    name: 'Healthcare',
    use: 'Diagnostic AI & Clinical NLP',
    desc: 'AI-assisted radiology report drafting, clinical note summarisation, patient triage chatbots, and drug interaction flagging.',
  },
  {
    icon: TrendingUp,
    name: 'Finance',
    use: 'Fraud Detection & Risk',
    desc: 'Real-time transaction anomaly detection, credit underwriting automation, regulatory document review, and AI-powered trading signals.',
  },
  {
    icon: Factory,
    name: 'Manufacturing',
    use: 'Predictive Maintenance',
    desc: 'Sensor data anomaly detection, remaining useful life prediction, root cause analysis agents, and visual defect inspection.',
  },
  {
    icon: ShoppingCart,
    name: 'Retail',
    use: 'Personalisation Engine',
    desc: 'AI product recommendations, dynamic pricing optimisation, inventory forecasting, and AI-generated product descriptions at scale.',
  },
  {
    icon: Scale,
    name: 'Legal',
    use: 'Document Review & Research',
    desc: 'Contract clause extraction, legal research RAG, due diligence automation, and jurisdiction-specific compliance checking.',
  },
  {
    icon: Users,
    name: 'HR & Talent',
    use: 'Resume Screening & Matching',
    desc: 'AI-powered JD-to-resume matching, interview question generation, candidate scoring, and bias-audited shortlisting workflows.',
  },
];

const responsibleAI = [
  {
    icon: Microscope,
    title: 'Transparency',
    desc: 'Every AI system we build includes explainability mechanisms — chain-of-thought logging, source citations in RAG, and audit trails for automated decisions. Stakeholders always know why the AI made a recommendation.',
  },
  {
    icon: Scale,
    title: 'Fairness',
    desc: 'We audit training data and model outputs for demographic bias using tools like Fairlearn and AI Fairness 360. Fine-tuning pipelines include bias benchmarks as acceptance criteria before production deployment.',
  },
  {
    icon: Lock,
    title: 'Privacy',
    desc: 'PII is redacted before reaching LLM APIs. Where data sensitivity requires it, we deploy open-source models on private infrastructure. All AI systems are assessed against GDPR, HIPAA, or DPDP Act requirements as applicable.',
  },
  {
    icon: Users,
    title: 'Human Oversight',
    desc: 'High-stakes AI decisions — medical, legal, financial — always include a human-in-the-loop review step. We build confidence scoring and escalation paths into every agentic workflow so humans remain in control.',
  },
];

const faqs = [
  {
    q: 'What is an agentic AI system?',
    a: 'An agentic AI system is an AI that can autonomously plan and execute multi-step tasks — using tools like search, code execution, or API calls — to achieve a goal, rather than simply answering a single question. Unlike a standard chatbot, an agent maintains state across actions and can course-correct when it encounters obstacles.',
  },
  {
    q: 'What is RAG and when do I need it?',
    a: "Retrieval-Augmented Generation (RAG) connects an LLM to your proprietary documents or databases so it can answer questions grounded in your data rather than hallucinating. You need RAG when you want an AI that knows your company's internal knowledge, product catalogue, case law library, or any data not in the model's training set.",
  },
  {
    q: 'Should I fine-tune a model or use RAG?',
    a: 'RAG is better for grounding responses in up-to-date, dynamic knowledge. Fine-tuning is better for changing the model\'s behaviour, tone, or domain-specific reasoning style. For most enterprise use cases, RAG with a well-engineered system prompt gets you 80% of the way; fine-tuning is reserved for cases where base model outputs are consistently wrong in a systematic way.',
  },
  {
    q: 'How much does AI development cost?',
    a: "AI projects vary widely. A production RAG chatbot typically starts at $25,000–$60,000. A full agentic automation system with custom fine-tuning and MLOps infrastructure can range from $100,000 to $400,000. We provide detailed fixed-price estimates after a scoping session where we define the exact system architecture.",
  },
  {
    q: 'Which LLM do you recommend?',
    a: "It depends on your use case, latency budget, and data privacy requirements. GPT-4o and Claude 3.5 Sonnet lead on reasoning-heavy tasks. Llama 3.1 70B is the best open-source option for organisations that can't send data to third-party APIs. Gemini 1.5 Pro excels at long-context document analysis. We evaluate and recommend based on your specific requirements.",
  },
  {
    q: 'How do you prevent AI hallucinations?',
    a: 'Hallucination reduction is a core engineering concern. We use RAG to ground responses in retrieved sources, implement citation requirements in system prompts, add output validation layers that reject responses below confidence thresholds, and use constitutional AI techniques to catch factual errors before they reach the user.',
  },
  {
    q: 'Can AI integrate with our existing software stack?',
    a: 'Yes. Our agent architectures use a tool-use layer that connects to any API, database, or internal system. We have built integrations with Salesforce, SAP, ServiceNow, Slack, Jira, SharePoint, PostgreSQL, and dozens of other enterprise systems. If it has an API or SQL interface, an agent can use it.',
  },
  {
    q: 'Is our proprietary data safe when using LLM APIs?',
    a: 'We implement data minimisation at the prompt layer — PII is replaced with tokens before reaching any external API. For regulated industries, we deploy open-source models (Llama, Mistral) on your private cloud so no data leaves your perimeter. All API usage is logged and auditable.',
  },
  {
    q: 'What is your MLOps practice?',
    a: 'We set up MLflow or Weights & Biases for experiment tracking, automated retraining pipelines triggered by data drift, model versioning, A/B testing infrastructure for model updates, and production monitoring dashboards that track latency, token cost, and output quality metrics.',
  },
  {
    q: 'How long does an AI project take?',
    a: 'A focused RAG chatbot can be production-ready in 6–10 weeks. A multi-agent automation system with integrations typically takes 16–24 weeks. Projects involving custom model fine-tuning on proprietary datasets add 4–8 weeks depending on data readiness.',
  },
];

const relatedServices = [
  { name: 'Web Development', slug: 'web-development', icon: Globe, desc: 'Full-stack web apps & marketing sites' },
  { name: 'App Development', slug: 'app-development', icon: Smartphone, desc: 'iOS, Android & cross-platform' },
  { name: 'Industrial Automation', slug: 'industrial-automation', icon: Factory, desc: 'PLC, SCADA, IoT & Industry 4.0' },
  { name: 'E-commerce', slug: 'ecommerce-development', icon: ShoppingCart, desc: 'Shopify, headless commerce & CRO' },
  { name: 'CRM & ERP', slug: 'crm-erp-development', icon: BarChart3, desc: 'Salesforce, Odoo & custom systems' },
];

export default function AgenticAIPage() {
  const overviewRef = useRef<HTMLElement>(null);
  const subRef = useRef<HTMLElement>(null);
  const archRef = useRef<HTMLElement>(null);
  const industriesRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLElement>(null);
  const responsibleRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const relatedRef = useRef<HTMLElement>(null);

  const overviewInView = useInView(overviewRef, { once: true, margin: '-80px' });
  const subInView = useInView(subRef, { once: true, margin: '-80px' });
  const archInView = useInView(archRef, { once: true, margin: '-80px' });
  const industriesInView = useInView(industriesRef, { once: true, margin: '-80px' });
  const stackInView = useInView(stackRef, { once: true, margin: '-80px' });
  const responsibleInView = useInView(responsibleRef, { once: true, margin: '-80px' });
  const faqInView = useInView(faqRef, { once: true, margin: '-80px' });
  const relatedInView = useInView(relatedRef, { once: true, margin: '-80px' });

  const [openStep, setOpenStep] = useState<number | null>(null);

  const archSteps = [
    { label: 'Input', detail: 'User query, document, or event trigger', color: 'bg-blue-100 text-blue-700 border-blue-200' },
    { label: 'Agent Brain (LLM)', detail: 'Reasoning, planning, and decision making', color: 'bg-orange-100 text-orange-700 border-orange-200' },
    { label: 'Tools & APIs', detail: 'Search, code execution, external integrations', color: 'bg-purple-100 text-purple-700 border-purple-200' },
    { label: 'Memory', detail: 'Short-term conversation + long-term episodic store', color: 'bg-green-100 text-green-700 border-green-200' },
    { label: 'Knowledge Base', detail: 'Vector DB + structured data (RAG layer)', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
    { label: 'Output', detail: 'Verified, grounded response or autonomous action', color: 'bg-red-100 text-red-700 border-red-200' },
  ];

  return (
    <main>
      {/* -- HERO -- */}
      <section
        className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
        style={{ background: 'linear-gradient(135deg, #08080F 0%, #0C0C1A 50%, #08080F 100%)' }}
      >
        <div className="absolute inset-0 bg-dot-grid opacity-50" />
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

        <div className="section-container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-8">
            <Breadcrumbs crumbs={[{ name: 'Services', href: '/services' }, { name: 'Agentic AI Solutions', href: '/services/agentic-ai-solutions' }]} />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                <span className="section-badge mb-5"><Brain className="w-4 h-4" /> Agentic AI Solutions</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-100 mb-5 leading-tight">
                AI That{' '}<span className="gradient-text">Acts, Not Just Answers</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-slate-400 mb-8 leading-relaxed">
                We engineer agentic AI systems — autonomous agents, RAG pipelines, fine-tuned models, and intelligent
                automations — that transform how your business operates, not just how it communicates.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link href="/contact" className="cta-primary">Explore Your AI Use Case <ArrowRight className="w-4 h-4" /></Link>
                <Link href="/case-studies" className="cta-secondary">View AI Case Studies <ArrowRight className="w-4 h-4" /></Link>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }}
                className="flex flex-wrap gap-8 pt-6 border-t border-white/[0.06]">
                {[{ value: '50+', label: 'AI Systems Deployed' }, { value: '10x', label: 'Process Automation' }, { value: 'GPT-4o', label: 'Claude & Llama 3' }, { value: 'RAG+', label: 'Agent Architectures' }].map((m) => (
                  <div key={m.label}>
                    <div className="text-2xl font-display font-black gradient-text">{m.value}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
              className="relative hidden lg:flex items-center justify-center h-72">
              <div className="absolute inset-0 border-2 border-dashed border-purple-500/20 rounded-full scale-90 opacity-70" />
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-32 h-32 rounded-3xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-2xl shadow-purple-500/20 z-10">
                <Brain className="w-16 h-16 text-white" />
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
                className="absolute top-0 right-8 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">50+</div>
                <div className="text-xs text-slate-500 font-medium">AI Systems</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute top-4 left-0 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">RAG</div>
                <div className="text-xs text-slate-500 font-medium">+ Agents</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
                className="absolute bottom-4 right-4 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">41%</div>
                <div className="text-xs text-slate-500 font-medium">More Completions</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute bottom-8 left-4 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">60%</div>
                <div className="text-xs text-slate-500 font-medium">Fewer Tickets</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* -- CLIENT OUTCOMES -- */}
      <section className="py-10 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-white text-center">
            {[
              { value: '41%', label: 'Higher Completion Rates', sub: 'Lendify AI loan assistant' },
              { value: '60%', label: 'Fewer Support Tickets', sub: 'post-AI agent deployment' },
              { value: '10x', label: 'Workflow Automation', sub: 'document processing speed' },
              { value: '< 4wk', label: 'Agent MVP to Prod', sub: 'average deployment time' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl sm:text-4xl font-display font-black mb-1">{s.value}</div>
                <div className="text-sm font-semibold text-purple-100 mb-0.5">{s.label}</div>
                <div className="text-xs text-purple-200/70">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- OVERVIEW -- */}
      <section ref={overviewRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={overviewInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Brain className="w-4 h-4" /> What Are Agentic AI Solutions?
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4 max-w-3xl mx-auto">
              Beyond Chatbots — Intelligence That Gets Things Done
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={overviewInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="space-y-4 text-slate-400 leading-relaxed"
            >
              <p>
                Large Language Models like GPT-4o and Claude 3.5 are not just text generators — when combined with
                planning architectures, memory systems, and external tools, they become autonomous agents capable of
                completing complex, multi-step workflows without human intervention at every step.
              </p>
              <p>
                Agentic AI systems can browse the web, query databases, write and run code, call APIs, read and write
                files, and coordinate with other agents in a network — all while reasoning about the best sequence of
                actions to achieve a goal. This is qualitatively different from a static prompt/response interaction.
              </p>
              <p>
                Retrieval-Augmented Generation (RAG) adds a critical capability: giving agents accurate, up-to-date
                access to your proprietary knowledge base without retraining the model. An agent with a well-engineered
                RAG layer knows your products, policies, customer history, and internal procedures at inference time.
              </p>
              <p>
                At Abstriq, we have been building production LLM systems since GPT-3.5 — before it was mainstream.
                Our practice spans agent frameworks (LangGraph, CrewAI), vector infrastructure (Pinecone, pgvector),
                fine-tuning pipelines, and full MLOps deployment on AWS, Azure, and GCP.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={overviewInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: 'AI Projects Delivered', value: '45+' },
                { label: 'Avg Automation Rate', value: '68%' },
                { label: 'LLM Tokens / Month', value: '2B+' },
                { label: 'Models Deployed', value: '12+' },
              ].map((stat) => (
                <div key={stat.label} className="glass-card p-6 text-center">
                  <div className="text-3xl font-display font-black gradient-text">{stat.value}</div>
                  <div className="text-xs text-slate-500 mt-2 font-medium">{stat.label}</div>
                </div>
              ))}
            </motion.div>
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
              <Cpu className="w-4 h-4" /> AI Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Full-Stack AI Capabilities
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              From strategy and architecture to production deployment and monitoring — we own the full AI lifecycle.
            </p>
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

      {/* -- AI ARCHITECTURE -- */}
      <section ref={archRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={archInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Network className="w-4 h-4" /> Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              How an Agentic AI System Works
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Six interconnected layers that give AI systems the ability to reason, remember, and act in the real world.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {archSteps.map((step, i) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={archInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className={`rounded-2xl border p-6 ${step.color}`}
                >
                  <div className="text-2xl font-display font-black mb-1">{i + 1}</div>
                  <h3 className="font-display font-bold mb-2 text-sm">{step.label}</h3>
                  <p className="text-xs leading-relaxed opacity-80">{step.detail}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={archInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-8 glass-card p-6 text-center"
            >
              <p className="text-slate-400 text-sm leading-relaxed max-w-2xl mx-auto">
                The agent loop iterates — perceiving new information, updating its plan, selecting tools, executing actions,
                and observing results — until the task is complete or it escalates to a human. Each iteration is logged for
                full auditability and continuous improvement.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* -- INDUSTRIES -- */}
      <section ref={industriesRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={industriesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <TrendingUp className="w-4 h-4" /> Industries
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              AI Transforming Every Vertical
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 30 }}
                animate={industriesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card card-hover p-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="service-icon">
                    <ind.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-100">{ind.name}</h3>
                    <p className="text-xs text-orange-600 font-semibold">{ind.use}</p>
                  </div>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">{ind.desc}</p>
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
              <Cpu className="w-4 h-4" /> AI Technology Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Cutting-Edge AI Toolchain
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

      {/* -- RESPONSIBLE AI -- */}
      <section ref={responsibleRef} className="section-padding darker-section">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={responsibleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge section-badge-dark mb-4">
              <Shield className="w-4 h-4" /> Responsible AI
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-4">
              Powerful AI, Built with Integrity
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              We believe AI should be trustworthy by design, not by accident. These four principles are non-negotiable in
              every system we build.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {responsibleAI.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={responsibleInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card-dark p-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-white">{item.title}</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* -- FAQ -- */}
      <section ref={faqRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Brain className="w-4 h-4" /> FAQ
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
        title="Let's Build Your AI Solution"
        subtitle="Whether you need a focused RAG chatbot or a full autonomous agent network — we architect it, build it, and own it in production."
        primaryText="Explore Your AI Use Case"
        primaryHref="/contact"
        secondaryText="View AI Case Studies"
        secondaryHref="/case-studies"
      />
    </main>
  );
}
