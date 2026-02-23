"use client";

import { motion } from "framer-motion";
import { Button } from "../components/Button";
import { ContactForm } from "../components/ContactForm";
import { Layers, LayoutGrid, Gauge, ArrowRight } from "lucide-react";
import Link from "next/link";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const pillars = [
    {
        icon: LayoutGrid,
        title: "Strategic Architecture",
        description: "Design resilient business architecture with clear decision rights, funding logic, and governance rhythms."
    },
    {
        icon: Layers,
        title: "Operational Systems & Governance",
        description: "Implement accountable operating systems with owners, cadences, and escalation paths your leaders trust."
    },
    {
        icon: Gauge,
        title: "Performance Marketing & Revenue Structuring",
        description: "Align positioning, demand, and commercial models with measurement that sales and finance can rely on."
    }
];

const processSteps = [
    { label: "01", title: "Diagnosis", copy: "Context, constraints, and objectives clarified before any recommendation." },
    { label: "02", title: "Architecture", copy: "Frameworks, roadmaps, and decision logs to align leadership." },
    { label: "03", title: "Execution", copy: "Enablement, cadences, and accountable owners for delivery." },
    { label: "04", title: "Optimization", copy: "Measurement, retros, and course-correction to protect momentum." }
];

const clients = [
    "Founder-led growth companies",
    "SMEs seeking structural clarity",
    "Corporate teams requiring alignment",
    "Organizations preparing for scale"
];

const differentiation = [
    {
        title: "Institutional Discipline",
        body: "Structured governance, defined milestones, and reporting that withstands scrutiny."
    },
    {
        title: "Strategic Depth",
        body: "Comprehensive analysis and scenario design before capital or resources move."
    },
    {
        title: "Execution Alignment",
        body: "Strategy translated directly into operating systems, teams, and measures."
    }
];

export default function HomePageClient() {
    return (
        <main className="bg-white text-brand-charcoal">
            <section
                className="relative overflow-hidden bg-black text-white py-24 md:py-32"
                style={{
                    backgroundImage: "linear-gradient(180deg, rgba(0,0,0,0.9), rgba(0,0,0,0.96)), url('/images/logo1.jpeg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            >
                <div
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 18% 22%, rgba(0,127,255,0.18), transparent 32%)," +
                            "radial-gradient(circle at 80% 30%, rgba(255,255,255,0.12), transparent 36%)," +
                            "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 28%, rgba(255,255,255,0.05) 64%, rgba(255,255,255,0) 100%)"
                    }}
                />
                <div className="container-wide relative grid gap-10 text-center">
                    <div className="mx-auto w-full max-w-4xl rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur">
                        <p className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                            Strategic advisory & operations
                        </p>
                        <h1 className="text-4xl font-semibold tracking-tight text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.55)] md:text-5xl lg:text-6xl">
                            Strategic Clarity. Structured Growth. Scalable Execution.
                        </h1>
                        <p className="mx-auto mt-4 max-w-3xl text-lg text-gray-100 drop-shadow-[0_8px_22px_rgba(0,0,0,0.5)] md:text-xl">
                            Las Garner Enterprise partners with founders, SMEs, and executive teams to design resilient business architecture, accountable marketing systems, and disciplined operational frameworks.
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <Button href="/contact" variant="primary" className="px-6 py-3 text-base">Request Strategy Session</Button>
                            <Button href="/process" variant="secondary" className="border-white text-white hover:bg-white hover:text-brand-navy">Explore Our Process</Button>
                        </div>
                        <div className="mx-auto mt-8 h-px w-24 bg-brand-azure/80" />
                    </div>
                </div>
            </section>

            <section className="bg-white py-14 md:py-16">
                <div className="container-narrow text-center">
                    <p className="text-lg text-gray-800">
                        We do not offer generic consulting. We design structured advisory systems that connect strategy directly to execution and measurable performance.
                    </p>
                </div>
            </section>

            <section className="bg-slate-50 py-20 md:py-24">
                <div className="container-wide space-y-8">
                    <div className="space-y-3 text-center">
                        <p className="tag">Core Advisory Pillars</p>
                        <h2 className="text-3xl font-semibold text-brand-navy md:text-4xl">Institutional-grade capabilities</h2>
                    </div>
                    <div className="grid gap-6 md:grid-cols-3">
                        {pillars.map((pillar, idx) => (
                            <motion.div
                                key={pillar.title}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-80px" }}
                                variants={fadeUp}
                                transition={{ delay: idx * 0.05 }}
                                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_16px_50px_-36px_rgba(15,23,42,0.45)] transition duration-200 hover:-translate-y-1"
                            >
                                <div className="absolute left-0 top-0 h-1 w-full bg-brand-azure/80" />
                                <div className="flex items-center gap-3">
                                    <pillar.icon className="h-6 w-6 text-brand-azure" aria-hidden="true" />
                                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">Structured</span>
                                </div>
                                <h3 className="mt-4 text-xl font-semibold text-brand-navy">{pillar.title}</h3>
                                <p className="mt-2 text-gray-700">{pillar.description}</p>
                            </motion.div>
                        ))}
                    </div>
                    <div className="flex justify-center">
                        <Button href="/services" variant="primary" className="px-6 py-3 text-base">View Services</Button>
                    </div>
                </div>
            </section>

            <section className="bg-black text-white py-20 md:py-24">
                <div className="container-wide space-y-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUp}
                        className="space-y-3"
                    >
                        <p className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-azure">Process</p>
                        <h2 className="text-3xl font-semibold md:text-4xl">A Structured Advisory Model</h2>
                        <p className="max-w-3xl text-gray-200">Our engagements follow a disciplined framework designed to deliver clarity, accountability, and measurable results.</p>
                    </motion.div>

                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6">
                        <div className="absolute inset-x-8 top-1/2 hidden h-px -translate-y-1/2 bg-brand-azure/40 md:block" aria-hidden />
                        <div className="grid gap-6 md:grid-cols-4">
                            {processSteps.map((step, idx) => (
                                <motion.div
                                    key={step.title}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, margin: "-80px" }}
                                    variants={fadeUp}
                                    transition={{ delay: idx * 0.05 }}
                                    className="relative space-y-2 rounded-xl border border-white/10 bg-black/30 p-5"
                                >
                                    <span className="text-sm font-semibold text-brand-azure">{step.label}</span>
                                    <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                                    <p className="text-sm text-gray-200">{step.copy}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <Button href="/process" variant="secondary" className="border-white text-white hover:bg-white hover:text-brand-navy w-fit">View Our Process</Button>
                </div>
            </section>

            <section className="bg-white py-20 md:py-24">
                <div className="container-wide space-y-6">
                    <div className="space-y-3">
                        <p className="tag">Who We Work With</p>
                        <h2 className="text-3xl font-semibold text-brand-navy md:text-4xl">Designed for Growth-Oriented Organizations</h2>
                    </div>
                    <div className="grid gap-3 text-lg text-brand-navy md:grid-cols-2">
                        {clients.map((item) => (
                            <div key={item} className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
                                <span className="mt-2 h-2 w-2 rounded-full bg-brand-azure" aria-hidden="true" />
                                <p className="text-gray-800">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-slate-50 py-20 md:py-24">
                <div className="container-wide grid gap-10 md:grid-cols-[auto,1fr] md:items-center">
                    <div className="flex justify-center">
                        <div className="h-56 w-56 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_18px_60px_-40px_rgba(15,23,42,0.35)]">
                            <img src="/Leadership%20.jpeg" alt="Leadership portrait" className="h-full w-full object-cover" />
                        </div>
                    </div>
                    <div className="space-y-4">
                        <p className="tag">Leadership</p>
                        <h2 className="text-3xl font-semibold text-brand-navy md:text-4xl">Disciplined Leadership</h2>
                        <p className="text-lg text-gray-700">Executive oversight grounded in systems design, operational efficiency, and growth architecture. We focus on frameworks that translate strategy into measurable performance.</p>
                        <Link href="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-azure transition hover:text-brand-azure/80">
                            About the Firm
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="bg-white py-20 md:py-24">
                <div className="container-wide space-y-8">
                    <div className="space-y-3 text-center">
                        <p className="tag">Why Las Garner Enterprise</p>
                        <h2 className="text-3xl font-semibold text-brand-navy md:text-4xl">Strategic differentiation</h2>
                    </div>
                    <div className="grid gap-6 md:grid-cols-3">
                        {differentiation.map((item, idx) => (
                            <motion.div
                                key={item.title}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-80px" }}
                                variants={fadeUp}
                                transition={{ delay: idx * 0.05 }}
                                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_16px_50px_-36px_rgba(15,23,42,0.45)] transition duration-200 hover:-translate-y-1 hover:border-brand-azure/60"
                            >
                                <h3 className="text-xl font-semibold text-brand-navy">{item.title}</h3>
                                <p className="mt-2 text-gray-700">{item.body}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-black text-white py-20 md:py-24">
                <div className="container-narrow text-center space-y-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUp}
                        className="space-y-3"
                    >
                        <h2 className="text-3xl font-semibold md:text-4xl">Begin with Strategic Clarity.</h2>
                        <p className="text-lg text-gray-200">All advisory engagements begin with a structured strategy session.</p>
                    </motion.div>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <Button href="/contact" variant="primary" className="px-6 py-3 text-base">Request Strategy Session</Button>
                        <Button href="/contact" variant="secondary" className="border-white text-white hover:bg-white hover:text-brand-navy px-6 py-3 text-base">Contact Us</Button>
                    </div>
                </div>
            </section>

            <section id="contact" className="bg-white py-20 md:py-24">
                <div className="container-wide grid gap-8 lg:grid-cols-2">
                    <div className="space-y-4">
                        <p className="tag">Contact</p>
                        <h2 className="text-3xl font-semibold text-brand-navy md:text-4xl">Request a structured intake</h2>
                        <p className="text-lg text-gray-700">Share your objectives and constraints. We respond with a tailored engagement path within one business day.</p>
                        <div className="grid gap-2 text-sm text-gray-700">
                            <div className="flex items-start gap-3">
                                <ArrowRight className="h-4 w-4 text-brand-azure mt-1" aria-hidden="true" />
                                <p>Confidential, leadership-ready counsel.</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <ArrowRight className="h-4 w-4 text-brand-azure mt-1" aria-hidden="true" />
                                <p>Defined scope, owners, and measures before execution.</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <ArrowRight className="h-4 w-4 text-brand-azure mt-1" aria-hidden="true" />
                                <p>Response within one business day.</p>
                            </div>
                        </div>
                    </div>
                    <ContactForm />
                </div>
            </section>
        </main>
    );
}
