import type { Metadata } from "next";
import { Button } from "../../components/Button";
import { ArrowRight, Compass, Layers, LineChart, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
    title: "Process | Las Garner Enterprise",
    description: "A structured advisory process that delivers clarity, accountability, and scalable execution."
};

const processSteps = [
    {
        step: "01",
        title: "Strategic Diagnosis",
        description:
            "Executive-level discovery and structural analysis. We assess positioning, operational bottlenecks, growth constraints, and strategic misalignment.",
        outcome: "Clear diagnostic perspective."
    },
    {
        step: "02",
        title: "Architectural Design",
        description:
            "Design a refined strategic blueprint for scalability and measurable outcomes across positioning, operating structure, performance systems, and accountability frameworks.",
        outcome: "Strategic roadmap."
    },
    {
        step: "03",
        title: "Structured Execution",
        description:
            "Implementation with disciplined oversight to align strategy, marketing, systems, and delivery with milestone tracking and structured reporting.",
        outcome: "Coordinated execution."
    },
    {
        step: "04",
        title: "Optimization & Scale",
        description:
            "Refine, optimize, and prepare for sustainable scale through efficiency gains, margin protection, and strategic recalibration.",
        outcome: "Resilient, scalable model."
    }
];

const engagementModels = [
    { title: "Strategy Intensives", body: "Focused deep-dives to unlock a pivotal decision or mandate.", icon: Compass },
    { title: "12-Week Transformation", body: "Programmatic support to redesign positioning, operations, and delivery.", icon: Layers },
    { title: "Retained Advisory", body: "Executive counsel with governance, reporting, and decision support.", icon: ShieldCheck }
];

export default function ProcessPage() {
    return (
        <div className="bg-white text-brand-charcoal">
            {/* Hero */}
            <section className="bg-black px-6 py-20 md:py-24">
                <div className="container-wide space-y-6">
                    <div className="inline-flex items-center gap-2 border-b border-brand-azure/60 pb-2">
                        <h1 className="text-4xl font-semibold text-white md:text-5xl">Our Advisory Process</h1>
                    </div>
                    <p className="max-w-3xl text-base text-white/75 md:text-lg">
                        A structured engagement model designed to deliver clarity, accountability, and scalable execution.
                    </p>
                    <div className="h-px w-full bg-white/10" />
                </div>
            </section>

            {/* Process overview */}
            <section className="bg-white px-6 py-18 md:py-20">
                <div className="container-wide space-y-10">
                    <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">Process Overview</p>
                        <h2 className="text-3xl font-semibold text-black md:text-4xl">Institutional process architecture</h2>
                        <p className="max-w-3xl text-base text-gray-600 md:text-lg">Four disciplined phases that keep strategy, execution, and governance synchronized.</p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2">
                        {processSteps.map((step) => (
                            <div key={step.step} className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_12px_40px_-28px_rgba(15,23,42,0.25)] transition duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_18px_50px_-28px_rgba(15,23,42,0.3)]">
                                <div className="absolute left-0 top-0 h-0.5 w-full bg-brand-azure/80" />
                                <div className="flex items-center justify-between">
                                    <span className="text-4xl font-semibold text-gray-200">{step.step}</span>
                                    <span className="h-px w-12 bg-brand-azure/70" />
                                </div>
                                <div className="mt-4 space-y-3">
                                    <h3 className="text-xl font-semibold text-black">{step.title}</h3>
                                    <p className="text-sm text-gray-700 leading-relaxed">{step.description}</p>
                                    <p className="text-sm font-semibold text-brand-azure">Outcome: {step.outcome}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Engagement model */}
            <section className="bg-gray-50 px-6 py-18 md:py-20">
                <div className="container-wide grid gap-8 lg:grid-cols-[0.9fr,1.1fr] lg:items-start">
                    <div className="space-y-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">Engagement Model</p>
                        <h2 className="text-3xl font-semibold text-black md:text-4xl">Engagement Structure</h2>
                        <p className="max-w-xl text-base text-gray-700">
                            Our advisory engagements follow a clearly defined framework to ensure accountability and measurable results.
                        </p>
                        <div className="h-px w-20 bg-brand-azure" />
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                        {engagementModels.map((item) => (
                            <div key={item.title} className="card-surface border border-gray-200 bg-white shadow-[0_12px_40px_-28px_rgba(15,23,42,0.25)]">
                                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-azure/10 text-brand-azure">
                                    <item.icon className="h-5 w-5" />
                                </div>
                                <h3 className="mt-3 text-lg font-semibold text-black">{item.title}</h3>
                                <p className="mt-2 text-sm text-gray-700 leading-relaxed">{item.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Governance */}
            <section className="bg-black px-6 py-18 md:py-20">
                <div className="container-wide space-y-6 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">Governance & Accountability</p>
                    <h2 className="text-3xl font-semibold md:text-4xl">Executive-grade visibility and control</h2>
                    <p className="max-w-3xl text-base text-white/75 md:text-lg">
                        Every engagement includes structured reporting, milestone tracking, and executive-level visibility.
                    </p>
                    <div className="grid gap-4 md:grid-cols-2">
                        {[
                            "Defined success metrics",
                            "Bi-weekly executive check-ins",
                            "Documented strategic adjustments",
                            "Performance dashboard visibility"
                        ].map((item) => (
                            <div key={item} className="flex items-start gap-3 text-sm text-white/80">
                                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-brand-azure" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-white px-6 py-18 md:py-20 text-center">
                <div className="container-wide space-y-4">
                    <h3 className="text-3xl font-semibold text-black md:text-4xl">Begin with a Strategic Consultation.</h3>
                    <p className="mx-auto max-w-2xl text-base text-gray-700 md:text-lg">
                        Our advisory engagements begin with a structured strategy session.
                    </p>
                    <div className="flex justify-center">
                        <Button href="/contact" className="px-6 py-3">
                            Request Strategy Session
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
