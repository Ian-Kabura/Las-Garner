"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Grid, Target, Layers, Linkedin } from "lucide-react";
import { Button } from "../../components/Button";

const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const cards = [
    {
        icon: Grid,
        title: "Structured Thinking",
        body: "We approach complexity through frameworks and disciplined synthesis, not guesswork.",
        accent: "Framework-first"
    },
    {
        icon: Target,
        title: "Accountability",
        body: "Every strategy connects to measurable execution with clear ownership and cadence.",
        accent: "Outcome-linked"
    },
    {
        icon: Layers,
        title: "Long-Term Architecture",
        body: "We design systems and operating models that remain resilient as you scale.",
        accent: "Built to last"
    }
];

const distinctions = [
    {
        title: "Institutional Discipline",
        body: "Clear governance, defined milestones, and structured reporting across initiatives."
    },
    {
        title: "Strategic Depth",
        body: "Comprehensive analysis before decision-making, grounded in evidence and context."
    },
    {
        title: "Execution Alignment",
        body: "Strategy connected directly to operational systems, teams, and metrics."
    }
];

export default function AboutPageClient() {
    return (
        <main className="bg-white text-brand-charcoal">
            <section className="bg-black text-white py-24 md:py-28">
                <div className="container-wide text-center space-y-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUp}
                        className="space-y-4"
                    >
                        <div className="flex flex-col items-center gap-3">
                            <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">About Las Garner Enterprise</h1>
                            <div className="h-px w-16 bg-brand-azure" />
                        </div>
                        <p className="mx-auto max-w-3xl text-lg text-gray-200 md:text-xl">
                            We exist to bring structure, clarity, and disciplined execution to growing organizations.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="bg-white py-20 md:py-24">
                <div className="container-wide grid gap-12 md:grid-cols-2 md:items-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUp}
                        className="space-y-4"
                    >
                        <p className="tag">Our Mandate</p>
                        <h2 className="text-3xl font-semibold text-brand-navy md:text-4xl">Identity</h2>
                        <p className="text-lg text-gray-700">
                            Las Garner Enterprise partners with founders, SMEs, and executive teams to design structured strategies, accountable marketing
                            systems, and resilient operational frameworks. Our work is grounded in disciplined thinking, measurable outcomes, and scalable
                            architecture.
                        </p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUp}
                        transition={{ delay: 0.1 }}
                        className="relative h-full w-full"
                    >
                        <div className="h-64 w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_20px_60px_-40px_rgba(0,0,0,0.35)]">
                            <Image
                                src="/images/logo1.jpeg"
                                alt="Las Garner Enterprise mark"
                                width={800}
                                height={600}
                                className="h-full w-full object-contain p-4"
                                priority
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="bg-slate-50 py-20 md:py-24">
                <div className="container-wide space-y-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUp}
                        className="space-y-3"
                    >
                        <p className="tag">Our Philosophy</p>
                        <h2 className="text-3xl font-semibold text-brand-navy md:text-4xl">Principles we operate by</h2>
                        <p className="max-w-3xl text-gray-700">Structured, accountable, and built to endure—each engagement is designed to make decisions and execution clearer.</p>
                    </motion.div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {cards.map((card, idx) => (
                            <motion.div
                                key={card.title}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-80px" }}
                                variants={fadeUp}
                                transition={{ delay: 0.05 * idx }}
                                className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_16px_50px_-36px_rgba(15,23,42,0.45)] hover:-translate-y-1 hover:shadow-[0_22px_60px_-40px_rgba(15,23,42,0.5)] transition duration-200"
                            >
                                <div className="absolute left-0 top-0 h-full w-1 bg-brand-azure" />
                                <div className="flex items-center gap-3">
                                    <card.icon className="h-5 w-5 text-brand-azure" aria-hidden="true" />
                                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">{card.accent}</span>
                                </div>
                                <h3 className="mt-4 text-xl font-semibold text-brand-navy">{card.title}</h3>
                                <p className="mt-2 text-gray-700">{card.body}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-black text-white py-20 md:py-24">
                <div className="container-wide space-y-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUp}
                        className="space-y-3"
                    >
                        <p className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-azure">Leadership</p>
                        <h2 className="text-3xl font-semibold text-white md:text-4xl">Executive oversight, delivered directly</h2>
                    </motion.div>

                    <div className="grid gap-10 md:grid-cols-[auto,1fr] md:items-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-80px" }}
                            variants={fadeUp}
                            className="flex justify-center"
                        >
                            <div className="overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.6)]">
                                <Image
                                    src="/Founder.jpeg"
                                    alt="Founder & Managing Partner portrait"
                                    width={192}
                                    height={192}
                                    className="h-48 w-48 object-cover"
                                    priority
                                />
                            </div>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-80px" }}
                            variants={fadeUp}
                            transition={{ delay: 0.1 }}
                            className="space-y-3"
                        >
                            <div className="flex items-center gap-3">
                                <div>
                                    <h3 className="text-2xl font-semibold text-white">Dorcas Wambui</h3>
                                    <p className="text-sm uppercase tracking-wide text-gray-300">Founder & Managing Partner</p>
                                </div>
                                <Link
                                    href="https://www.linkedin.com/in/dorcas-wambui-a7749a276/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-brand-azure hover:text-brand-azure"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                                </Link>
                            </div>
                            <p className="text-gray-200">
                                A strategic thinker with expertise in systems design, operational efficiency, and growth architecture. Focused on building disciplined
                                frameworks that translate strategy into measurable performance.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="bg-white py-20 md:py-24">
                <div className="container-wide space-y-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUp}
                        className="space-y-3"
                    >
                        <p className="tag">How We Engage</p>
                        <h2 className="text-3xl font-semibold text-brand-navy md:text-4xl">Our approach to clients</h2>
                        <p className="max-w-3xl text-gray-700">Our engagements mirror our process: diagnose, define, document, then execute with measurable checkpoints.</p>
                    </motion.div>

                    <motion.ul
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        variants={fadeUp}
                        className="grid gap-3 text-lg text-brand-navy"
                    >
                        <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-brand-azure" aria-hidden="true" />We diagnose before prescribing</li>
                        <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-brand-azure" aria-hidden="true" />We define scope before execution</li>
                        <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-brand-azure" aria-hidden="true" />We document strategy before implementation</li>
                        <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-brand-azure" aria-hidden="true" />We measure before optimizing</li>
                    </motion.ul>
                </div>
            </section>

            <section className="bg-slate-50 py-20 md:py-24">
                <div className="container-wide space-y-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUp}
                        className="space-y-3"
                    >
                        <p className="tag">Our Distinction</p>
                        <h2 className="text-3xl font-semibold text-brand-navy md:text-4xl">Credibility and differentiation</h2>
                    </motion.div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {distinctions.map((item, idx) => (
                            <motion.div
                                key={item.title}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-80px" }}
                                variants={fadeUp}
                                transition={{ delay: 0.05 * idx }}
                                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_16px_50px_-36px_rgba(15,23,42,0.45)]"
                            >
                                <h3 className="text-xl font-semibold text-brand-navy">{item.title}</h3>
                                <p className="mt-2 text-gray-700">{item.body}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white py-20 md:py-24">
                <div className="container-narrow text-center space-y-5">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUp}
                        className="space-y-3"
                    >
                        <h2 className="text-3xl font-semibold text-brand-navy md:text-4xl">Begin with Strategic Clarity.</h2>
                        <p className="text-lg text-gray-700">Our advisory engagements begin with a structured strategy session.</p>
                    </motion.div>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        variants={fadeUp}
                    >
                        <Button href="/contact" variant="primary" className="px-6 py-3 text-base">
                            Request Strategy Session
                            <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" />
                        </Button>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
