import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Network,
  Database,
  HardHat,
  Landmark,
  ShieldCheck,
  Mail,
  Linkedin,
  Twitter,
  Github,
  Menu,
  X,
  Sparkles,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Corevia Technologies — Single-File Landing Page                    */
/*  Stack: React + Tailwind CSS + Framer Motion + lucide-react         */
/*  Palette: Carbon Anthracite / Electric Indigo / Mint / Slate        */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const CoreviaLogo = ({ className = "h-8 w-8" }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="cv-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#4F46E5" />
        <stop offset="100%" stopColor="#00FFC2" />
      </linearGradient>
    </defs>
    <path
      d="M6 8 L24 40 L42 8"
      fill="none"
      stroke="url(#cv-grad)"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="40" r="2.5" fill="#00FFC2" />
  </svg>
);

const GlassCard = ({ children, className = "" }) => (
  <div
    className={`relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl
                shadow-[0_8px_40px_-12px_rgba(79,70,229,0.25)]
                transition-all duration-500 hover:border-indigo-400/40
                hover:shadow-[0_12px_60px_-12px_rgba(0,255,194,0.25)] ${className}`}
  >
    <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.04] to-transparent" />
    <div className="relative">{children}</div>
  </div>
);

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Industries", href: "#industries" },
    { label: "Methodology", href: "#methodology" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-[#0A0A0A]/70 border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#" className="flex items-center gap-2.5">
          <CoreviaLogo />
          <span className="text-lg font-semibold tracking-tight text-white">
            Corevia<span className="text-[#00FFC2]">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500"
          >
            Request Assessment
          </a>
        </div>

        <button
          className="rounded-lg p-2 text-slate-300 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#0A0A0A]/95 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-indigo-600 px-5 py-3 text-center text-base font-medium text-white"
            >
              Request Assessment
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

const Hero = () => (
  <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
    {/* Ambient glow */}
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="absolute right-0 top-40 h-[400px] w-[400px] rounded-full bg-[#00FFC2]/10 blur-[120px]" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </div>

    <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="mx-auto max-w-4xl text-center"
      >
        <motion.div
          variants={fadeUp}
          custom={0}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs text-slate-300 backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#00FFC2]" />
          <span>Engineering partner for the Intelligent Enterprise</span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          custom={1}
          className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Engineering the Path to{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-[#00FFC2] bg-clip-text text-transparent">
            Intelligent Enterprise.
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          custom={2}
          className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 sm:text-xl"
        >
          Bridging the gap between legacy operations and AI-driven scale for
          Construction and Finance.
        </motion.p>

        <motion.div
          variants={fadeUp}
          custom={3}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-8 text-base font-medium text-white shadow-xl shadow-indigo-600/30 transition hover:bg-indigo-500 sm:w-auto"
          >
            Request Assessment
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#methodology"
            className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-8 text-base font-medium text-white backdrop-blur transition hover:border-[#00FFC2]/40 hover:bg-white/[0.06] sm:w-auto"
          >
            View Framework
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={4}
          className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs uppercase tracking-[0.2em] text-slate-500"
        >
          <span>Azure Certified</span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:block" />
          <span>.NET · React</span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:block" />
          <span>ISO-Aligned Delivery</span>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const pillars = [
  {
    icon: Cpu,
    title: "Custom Enterprise Software",
    desc: "Scalable .NET and React stacks engineered for throughput, maintainability, and long-lived operational fit.",
    points: ["Domain-driven .NET services", "React + TypeScript front-ends", "CI/CD and observability baked-in"],
  },
  {
    icon: Network,
    title: "Intelligent Integrations",
    desc: "Azure-powered connectivity that retires fragile middleware and unifies legacy systems with the modern cloud.",
    points: ["Azure Functions & Service Bus", "Legacy-to-cloud migration", "Resilient event-driven fabric"],
  },
  {
    icon: Database,
    title: "Data Matrix & AI",
    desc: "Cognitive-ready data foundations — governed, contextual, and engineered for enterprise-grade AI on day one.",
    points: ["Unified semantic data model", "Retrieval-ready embeddings", "Guardrailed GenAI workflows"],
  },
];

const Pillars = () => (
  <section id="services" className="relative py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        className="mx-auto mb-16 max-w-2xl text-center"
      >
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-[#00FFC2]">
          The Three Pillars
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          A foundation engineered for scale.
        </h2>
        <p className="mt-4 text-slate-400">
          Each pillar compounds. Together they become the platform on which
          intelligent operations run.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3">
        {pillars.map((p, i) => (
          <motion.div
            key={p.title}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            custom={i}
          >
            <GlassCard className="h-full p-7">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-[#00FFC2]">
                <p.icon className="h-6 w-6" />
              </div>
              <div className="mb-3 text-xs font-medium uppercase tracking-widest text-slate-500">
                Pillar {i + 1}
              </div>
              <h3 className="text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {p.desc}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-white/5 pt-5">
                {p.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#00FFC2]" />
                    {pt}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const industries = [
  {
    icon: HardHat,
    tag: "Construction",
    title: "Logistics & Scaling",
    body:
      "Multi-site coordination, equipment telematics, and field-to-finance visibility. We wire the operational spine so growth doesn't outpace control.",
    bullets: [
      "Project P&L in real time",
      "Field data to ERP without re-keying",
      "Predictive scheduling & utilisation",
    ],
    accent: "from-indigo-600/20 to-transparent",
  },
  {
    icon: Landmark,
    tag: "Finance",
    title: "Security & Precision Integration",
    body:
      "Reconciliation-grade pipelines, tamper-evident audit trails, and precise core-to-satellite integrations that satisfy the auditor and the operator.",
    bullets: [
      "Zero-trust integration design",
      "Automated reconciliation & controls",
      "Regulator-ready audit evidence",
    ],
    accent: "from-[#00FFC2]/15 to-transparent",
  },
];

const Industries = () => (
  <section id="industries" className="relative py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="mx-auto mb-16 max-w-2xl text-center"
      >
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-[#00FFC2]">
          Industry Verticals
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Built for operations-heavy industries.
        </h2>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {industries.map((ind, i) => (
          <motion.div
            key={ind.tag}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            custom={i}
          >
            <GlassCard className="h-full overflow-hidden p-8 sm:p-10">
              <div
                className={`pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-to-br ${ind.accent} blur-3xl`}
              />
              <div className="relative">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#00FFC2]">
                  <ind.icon className="h-7 w-7" />
                </div>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                  {ind.tag}
                </p>
                <h3 className="text-2xl font-semibold text-white sm:text-3xl">
                  {ind.title}
                </h3>
                <p className="mt-4 text-slate-400">{ind.body}</p>
                <ul className="mt-7 space-y-3">
                  {ind.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-sm text-slate-300"
                    >
                      <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#00FFC2]" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const methodologySteps = [
  {
    n: "01",
    title: "Assess",
    body: "Operational diagnostic across systems, data, and people — grounded in how your business actually runs.",
  },
  {
    n: "02",
    title: "Architect",
    body: "A staged reference architecture that retires risk early and compounds capability release over release.",
  },
  {
    n: "03",
    title: "Engineer",
    body: "Cross-functional squads shipping .NET, React, Azure, and data — accountable to measurable outcomes.",
  },
  {
    n: "04",
    title: "Evolve",
    body: "Continuous enablement. The platform gets smarter as your operations scale — that's the path.",
  },
];

const Methodology = () => (
  <section id="methodology" className="relative py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-[#00FFC2]">
            The Corevia Methodology
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            We don't just build apps. We build the path.
          </h2>
          <p className="mt-5 text-slate-400">
            Most delivery partners ship features. We engineer the foundational
            architecture, data, and operating model on which your business
            continues to evolve — long after we've handed over the keys.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#00FFC2] hover:text-white"
          >
            Start with an assessment <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {methodologySteps.map((s, i) => (
            <motion.div
              key={s.n}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              custom={i}
            >
              <GlassCard className="h-full p-6">
                <div className="mb-4 font-mono text-sm text-[#00FFC2]">
                  {s.n}
                </div>
                <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {s.body}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section id="contact" className="relative py-24 sm:py-32">
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <GlassCard className="overflow-hidden p-10 text-center sm:p-16">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/25 blur-[100px]" />
            <div className="absolute right-0 bottom-0 h-64 w-64 rounded-full bg-[#00FFC2]/15 blur-[100px]" />
          </div>
          <div className="relative">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Ready to engineer the path?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              A 30-minute assessment call with our principal engineers.
              No slideware. Just a clear read on where you are — and what's next.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <a
                href="mailto:support@getcoreviatechnologies.com"
                className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-8 text-base font-medium text-white shadow-xl shadow-indigo-600/30 transition hover:bg-indigo-500 sm:w-auto"
              >
                Request Assessment <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="mailto:support@getcoreviatechnologies.com"
                className="inline-flex h-14 items-center justify-center gap-2 text-base text-slate-300 hover:text-white"
              >
                <Mail className="h-4 w-4" />
                support@getcoreviatechnologies.com
              </a>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-white/10 bg-[#070707]">
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <div className="grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <CoreviaLogo />
            <span className="text-lg font-semibold text-white">
              Corevia<span className="text-[#00FFC2]">.</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-slate-400">
            Engineering the Path to Intelligent Enterprise — for Construction
            and Finance.
          </p>
          <a
            href="mailto:support@getcoreviatechnologies.com"
            className="mt-5 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"
          >
            <Mail className="h-4 w-4" />
            support@getcoreviatechnologies.com
          </a>
        </div>

        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-slate-500">
            Company
          </p>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><a href="#services" className="hover:text-white">Services</a></li>
            <li><a href="#industries" className="hover:text-white">Industries</a></li>
            <li><a href="#methodology" className="hover:text-white">Methodology</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-slate-500">
            Connect
          </p>
          <div className="flex gap-3">
            {[Linkedin, Twitter, Github].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-[#00FFC2]/40 hover:text-[#00FFC2]"
                aria-label="social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Corevia Technologies. All rights reserved.</p>
        <p>getcoreviatechnologies.com</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white antialiased selection:bg-indigo-600/40 selection:text-white">
      <Nav />
      <main>
        <Hero />
        <Pillars />
        <Industries />
        <Methodology />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
