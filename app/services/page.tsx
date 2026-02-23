import type { Metadata } from "next";
import { Button } from "../../components/Button";
import { Section } from "../../components/Section";

export const metadata: Metadata = {
    title: "Services | Las Garner Enterprise",
    description: "Innovation strategy, digital marketing strategy, business modelling, and strategic consultancy services tailored to decisive teams."
};

const serviceLines = [
    {
        title: "Innovation Strategy & Design",
        promise: "Proof before scale so you commit capital with evidence.",
        description: "Discovery, structured experiments, and product theses to de-risk bold moves.",
        audience: "Founders, venture teams, and innovation leaders exploring new growth.",
        outcomes: [
            "Opportunity maps with conviction levels",
            "Pilot blueprints with clear success criteria",
            "Executive-ready launch and governance plans"
        ],
        signals: [
            "You need to validate a proposition fast",
            "Leadership alignment is drifting",
            "Investment decisions need firmer evidence"
        ],
        duration: "4–10 weeks"
    },
    {
        title: "Digital Marketing & Content Strategy",
        promise: "Message-market fit that unites brand, sales, and product.",
        description: "Positioning, content systems, and activation plans built for measurable demand.",
        audience: "Marketing and revenue teams seeking clarity and consistency.",
        outcomes: [
            "Messaging and narrative hierarchy",
            "Editorial and campaign operating model",
            "Measurement frameworks with executive reporting"
        ],
        signals: [
            "Fragmented stories across channels",
            "Sales decks and site say different things",
            "You need dependable pipeline lifts"
        ],
        duration: "6–12 weeks"
    },
    {
        title: "Business Modelling & Advisory",
        promise: "Confidence in pricing, capital, and operating plans.",
        description: "Scenario planning, investor-grade models, and decision support you can run with.",
        audience: "Operators making pivotal investment and pricing decisions.",
        outcomes: [
            "Dynamic financial models and dashboards",
            "Pricing and packaging recommendations",
            "Risk, sensitivity, and runway views"
        ],
        signals: [
            "Board needs sharper story on capital",
            "Pricing feels guessy or legacy",
            "You need to defend headcount and spend"
        ],
        duration: "3–8 weeks"
    },
    {
        title: "Strategic Consultancy Services",
        promise: "An embedded partner keeping leaders aligned and accountable.",
        description: "Facilitation, decision logs, and executive materials to keep velocity and governance tight.",
        audience: "Executives, boards, and functional leaders requiring a strategic partner.",
        outcomes: [
            "Executive workshops and decision playbacks",
            "Board-ready narratives and materials",
            "OKR, KPI, and delivery guardrails"
        ],
        signals: [
            "Priorities keep shifting weekly",
            "Critical meetings lack outcomes",
            "You need a neutral operator in the room"
        ],
        duration: "Quarterly or semi-annual"
    }
];

const engagementModels = [
    {
        title: "Sprint engagements",
        description: "Focused 4–10 week pushes to answer a strategic question or build a launch-ready asset.",
        inclusions: ["Research, interviews, and synthesis", "Design of pilots, playbooks, or narratives", "Stakeholder readouts and decision templates"]
    },
    {
        title: "Embedded advisory",
        description: "Quarterly or semi-annual partnerships where we sit with leadership to steer decisions.",
        inclusions: ["Cadenced exec sessions and facilitation", "Decision logs and accountability rhythms", "Board and investor materials on tap"]
    },
    {
        title: "Programme orchestration",
        description: "Multi-workstream programmes combining innovation, marketing, and commercial modelling.",
        inclusions: ["Integrated roadmap and governance", "Playbook rollout and enablement", "Measurement and escalation pathways"]
    }
];

const proofPoints = [
    { label: "Programmes run", value: "35+" },
    { label: "Executive workshops", value: "120+" },
    { label: "Average cycle time", value: "6.5 weeks" }
];

export default function ServicesPage() {
    return (
        <>
            <section
                className="bg-black text-white py-20 md:py-28"
                style={{
                    backgroundImage: "linear-gradient(180deg, rgba(0,0,0,0.9), rgba(0,0,0,0.96)), url('/images/logo2.jpeg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            >
                <div className="container-wide grid gap-10 md:gap-14">
                    <div className="max-w-3xl space-y-4">
                        <p className="tag bg-white/10 text-brand-azure">Services</p>
                        <h2 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">Strategy engagements built for leadership decisions</h2>
                        <p className="text-lg text-gray-100 md:text-xl">Structured programmes that blend research, design, and advisory to move critical initiatives from idea to implementation.</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-brand-navy/90 p-7 shadow-[0_18px_60px_-32px_rgba(0,0,0,0.65)]">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div className="space-y-3">
                                <p className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-azure">Executive-ready delivery</p>
                                <h3 className="text-3xl font-semibold text-white">Executive-grade visibility and control.</h3>
                                <p className="max-w-3xl text-lg text-gray-100">We design engagements that compress research, strategy, and enablement into decisive cycles. Expect clear decision logs, pilot blueprints, and materials you can take to leadership the same week.</p>
                            </div>
                            <div className="flex flex-col gap-3">
                                <span className="text-sm uppercase tracking-wide text-gray-300">Start with a strategy session</span>
                                <Button href="/contact" variant="primary" className="w-full md:w-auto">Book a session</Button>
                                <Button href="/process" variant="ghost" className="w-full md:w-auto border border-white/20 text-white hover:border-white">See how we work</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Section eyebrow="Service lines" title="Built for momentum">
                <div className="grid gap-8 lg:grid-cols-2">
                    {serviceLines.map((service) => (
                        <div key={service.title} className="card-surface flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                                <p className="tag">{service.duration}</p>
                                <h3 className="text-2xl font-semibold text-brand-navy">{service.title}</h3>
                                <p className="text-brand-azure font-semibold">{service.promise}</p>
                                <p className="text-gray-700">{service.description}</p>
                                <p className="text-sm text-gray-600">Who it serves: {service.audience}</p>
                            </div>
                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="space-y-3">
                                    <h4 className="text-sm font-semibold text-brand-navy uppercase tracking-wide">What we deliver</h4>
                                    <ul className="space-y-2 text-sm text-gray-700 list-disc list-inside">
                                        {service.outcomes.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="space-y-3">
                                    <h4 className="text-sm font-semibold text-brand-navy uppercase tracking-wide">Signals you need this</h4>
                                    <ul className="space-y-2 text-sm text-gray-700 list-disc list-inside">
                                        {service.signals.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                                <span className="text-sm font-medium text-brand-azure">Structured for outcomes, not busywork.</span>
                                <Button href="/contact" variant="primary" className="w-full md:w-auto">Book this service</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <Section eyebrow="Engagement modes" title="Choose the operating model that fits">
                <div className="grid gap-6 md:grid-cols-3">
                    {engagementModels.map((model) => (
                        <div key={model.title} className="card-surface flex flex-col gap-4">
                            <div className="space-y-2">
                                <h3 className="text-xl font-semibold text-brand-navy">{model.title}</h3>
                                <p className="text-gray-700">{model.description}</p>
                            </div>
                            <ul className="space-y-2 text-sm text-gray-700 list-disc list-inside">
                                {model.inclusions.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Section>

            <Section eyebrow="Proof" title="Operators trust us with mission-critical decisions" className="bg-slate-50">
                <div className="grid gap-6 md:grid-cols-3">
                    {proofPoints.map((point) => (
                        <div key={point.label} className="card-surface text-center">
                            <div className="text-4xl font-semibold text-brand-navy">{point.value}</div>
                            <p className="mt-2 text-sm text-gray-700">{point.label}</p>
                        </div>
                    ))}
                </div>
            </Section>

            <Section eyebrow="Still exploring?" title="Let’s clarify where to start">
                <div className="card-surface flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-brand-navy">Get a right-sized plan in 48 hours.</h3>
                        <p className="text-gray-700">Share your objectives, constraints, and timeline. We will propose the fastest path to validated outcomes.</p>
                    </div>
                    <div className="flex flex-col gap-2 md:flex-row">
                        <Button href="/contact" variant="primary">Talk to a strategist</Button>
                        <Button href="/process" variant="ghost">Review our process</Button>
                    </div>
                </div>
            </Section>
        </>
    );
}
