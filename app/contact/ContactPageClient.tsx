"use client";

import { useMemo, useRef, useState } from "react";
import { Button } from "../../components/Button";
import { ArrowRight, CheckCircle2, ClipboardList, Compass, LineChart, TimerReset } from "lucide-react";

const expectationCards = [
    { icon: ClipboardList, title: "Strategic Diagnosis", body: "We assess positioning, structure, and execution gaps to surface what truly matters." },
    { icon: LineChart, title: "Operational Clarity", body: "Identify friction, inefficiencies, and growth constraints across teams and systems." },
    { icon: Compass, title: "Actionable Direction", body: "Leave with clear strategic next steps and accountable owners for execution." }
];

export type FormState = {
    fullName: string;
    email: string;
    organization: string;
    role: string;
    stage: string;
    challenge: string;
    budget: string;
    timeline: string;
};

const initialState: FormState = {
    fullName: "",
    email: "",
    organization: "",
    role: "",
    stage: "",
    challenge: "",
    budget: "",
    timeline: ""
};

export default function ContactPageClient() {
    const [form, setForm] = useState<FormState>(initialState);
    const [errors, setErrors] = useState<Partial<FormState>>({});
    const [submitted, setSubmitted] = useState(false);
    const calendlyRef = useRef<HTMLDivElement | null>(null);

    const validate = () => {
        const next: Partial<FormState> = {};
        if (!form.fullName.trim()) next.fullName = "Required";
        if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Valid email required";
        if (!form.organization.trim()) next.organization = "Required";
        if (!form.role.trim()) next.role = "Required";
        if (!form.challenge.trim()) next.challenge = "Required";
        if (!form.stage) next.stage = "Select a stage";
        if (!form.budget) next.budget = "Select a range";
        if (!form.timeline) next.timeline = "Select a timeline";
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        setSubmitted(true);
        setTimeout(() => {
            calendlyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
    };

    const inputBase =
        "w-full rounded-lg border border-black/10 bg-white px-4 py-3 text-sm text-brand-charcoal placeholder:text-gray-500 focus:border-brand-azure focus:ring-0 focus:outline-none transition";

    const cardAccent = useMemo(
        () => "before:absolute before:left-0 before:top-0 before:h-0.5 before:w-full before:bg-brand-azure/70",
        []
    );

    return (
        <div className="bg-white text-brand-charcoal">
            {/* Hero */}
            <section className="relative overflow-hidden bg-black px-6 py-20 md:py-24">
                <div className="container-wide">
                    <div className="space-y-6">
                        <div className="space-y-3">
                            <p className="text-xs uppercase tracking-[0.3em] text-white/70">By appointment only</p>
                            <div className="inline-flex items-center gap-2 border-b border-brand-azure/60 pb-2">
                                <h1 className="text-4xl font-semibold text-white md:text-5xl">Strategic Consultation — By Appointment</h1>
                            </div>
                            <p className="max-w-3xl text-base text-white/75 md:text-lg">
                                Reserved for founders, executive teams, and organizations seeking structured clarity, accountable growth, and
                                scalable operational architecture.
                            </p>
                        </div>
                        <div className="h-px w-full bg-white/10" />
                        <div className="flex flex-wrap items-center gap-3 text-sm text-white/70">
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2">
                                <TimerReset className="h-4 w-4 text-brand-azure" />
                                45-minute structured session
                            </span>
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2">
                                <ArrowRight className="h-4 w-4 text-brand-azure" />
                                Executive-aligned outcomes
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* What to expect */}
            <section className="bg-white px-6 py-16 md:py-20">
                <div className="container-wide space-y-8">
                    <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">What to expect</p>
                        <h2 className="text-3xl font-semibold text-black md:text-4xl">Focused, accountable guidance</h2>
                        <p className="max-w-2xl text-base text-gray-600 md:text-lg">Three angles to surface truth and move decisively.</p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-3">
                        {expectationCards.map((card) => (
                            <div
                                key={card.title}
                                className={`card-surface relative space-y-3 overflow-hidden bg-white ${cardAccent}`}
                            >
                                <card.icon className="h-6 w-6 text-brand-azure" />
                                <h3 className="text-lg font-semibold text-black">{card.title}</h3>
                                <p className="text-sm text-gray-700 leading-relaxed">{card.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Strategy session request */}
            <section className="bg-gray-50 px-6 py-16 md:py-20">
                <div className="container-wide grid gap-10 lg:grid-cols-[0.9fr,1.1fr] lg:items-start">
                    <div className="space-y-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">Request a session</p>
                        <h2 className="text-3xl font-semibold text-black md:text-4xl">Qualify the mandate</h2>
                        <p className="max-w-xl text-base text-gray-700">
                            Complete the brief qualification below. Strategy sessions are curated to ensure alignment and meaningful outcomes.
                        </p>
                        <div className="h-px w-24 bg-brand-azure" />
                        <ul className="space-y-2 text-sm text-gray-700">
                            <li className="flex gap-2"><ArrowRight className="mt-1 h-4 w-4 text-brand-azure" /> Confidential, executive-grade counsel.</li>
                            <li className="flex gap-2"><ArrowRight className="mt-1 h-4 w-4 text-brand-azure" /> Clear next steps within one business day.</li>
                            <li className="flex gap-2"><ArrowRight className="mt-1 h-4 w-4 text-brand-azure" /> Governance-first recommendations.</li>
                        </ul>
                    </div>

                    <form onSubmit={onSubmit} className="card-surface space-y-5 bg-white shadow-[0_12px_40px_-28px_rgba(0,0,0,0.35)]" noValidate>
                        <div className="grid gap-4 md:grid-cols-2">
                            <Field label="Full Name" id="fullName" value={form.fullName} onChange={(v) => setForm({ ...form, fullName: v })} error={errors.fullName} className={inputBase} />
                            <Field label="Work Email" id="email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} error={errors.email} className={inputBase} />
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <Field label="Organization Name" id="organization" value={form.organization} onChange={(v) => setForm({ ...form, organization: v })} error={errors.organization} className={inputBase} />
                            <Field label="Role / Title" id="role" value={form.role} onChange={(v) => setForm({ ...form, role: v })} error={errors.role} className={inputBase} />
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <SelectField
                                label="Organization Stage"
                                id="stage"
                                value={form.stage}
                                onChange={(v) => setForm({ ...form, stage: v })}
                                error={errors.stage}
                                className={inputBase}
                                options={["Pre-seed / Seed", "Series A-B", "Growth / Later", "Private / Public", "Enterprise"]}
                            />
                            <SelectField
                                label="Approximate Budget Range (KES)"
                                id="budget"
                                value={form.budget}
                                onChange={(v) => setForm({ ...form, budget: v })}
                                error={errors.budget}
                                className={inputBase}
                                options={["< KES 3M", "KES 3M - 9M", "KES 9M - 18M", "KES 18M - 36M", "KES 36M+"]}
                            />
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <SelectField
                                label="Desired Timeline"
                                id="timeline"
                                value={form.timeline}
                                onChange={(v) => setForm({ ...form, timeline: v })}
                                error={errors.timeline}
                                className={inputBase}
                                options={["Immediate (0-2 weeks)", "Short term (30-60 days)", "Quarter", "This year"]}
                            />
                        </div>

                        <TextAreaField
                            label="Primary Strategic Challenge"
                            id="challenge"
                            value={form.challenge}
                            onChange={(v) => setForm({ ...form, challenge: v })}
                            error={errors.challenge}
                            className={`${inputBase} min-h-[140px] bg-gray-50`}
                            placeholder="Briefly describe the decision, constraint, or growth mandate."
                        />

                        <div className="flex flex-wrap items-center gap-3">
                            <Button type="submit">Proceed to Schedule</Button>
                            {submitted && <p className="text-sm text-green-700">Submitted. Scroll to scheduling below.</p>}
                        </div>
                    </form>
                </div>
            </section>

            {/* Calendly reveal */}
            <section ref={calendlyRef} className="bg-white px-6 pb-16 md:pb-20">
                <div className="container-wide space-y-6">
                    <div className="flex items-center gap-2 text-brand-azure">
                        <CheckCircle2 className="h-5 w-5" />
                        <span className="text-sm font-semibold uppercase tracking-[0.2em]">Schedule</span>
                    </div>
                    <div className="card-surface space-y-3 bg-white">
                        <h3 className="text-xl font-semibold text-black">Select your time</h3>
                        <p className="text-sm text-gray-700">We pre-fill your name and email once submitted.</p>
                        <div className="h-96 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500 text-sm">
                            {submitted ? (
                                <span>
                                    Calendly embed placeholder — prefill with {form.fullName || "Name"} / {form.email || "Email"}
                                </span>
                            ) : (
                                <span>Submit the form to reveal scheduling.</span>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Confirmation state */}
            {submitted && (
                <section className="bg-black px-6 pb-20">
                    <div className="container-wide flex flex-col items-center gap-4 text-center">
                        <CheckCircle2 className="h-8 w-8 text-brand-azure" />
                        <h3 className="text-2xl font-semibold text-white">Consultation Confirmed</h3>
                        <p className="max-w-2xl text-sm text-white/70 md:text-base">
                            You will receive a calendar confirmation shortly. Please prepare a brief overview of your organization, current constraints, and desired outcomes for the next 6–12 months.
                        </p>
                    </div>
                </section>
            )}
        </div>
    );
}

type BaseFieldProps = {
    label: string;
    id: string;
    value: string;
    onChange: (value: string) => void;
    className: string;
    error?: string;
    type?: string;
};

function Field({ label, id, value, onChange, className, error, type = "text" }: BaseFieldProps) {
    return (
        <div className="space-y-2">
            <label htmlFor={id} className="text-sm font-semibold text-black">
                {label}
            </label>
            <input
                id={id}
                name={id}
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={className}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
                required
            />
            {error && (
                <p id={`${id}-error`} className="text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

type SelectFieldProps = {
    label: string;
    id: string;
    value: string;
    onChange: (value: string) => void;
    className: string;
    options: string[];
    error?: string;
};

function SelectField({ label, id, value, onChange, className, options, error }: SelectFieldProps) {
    return (
        <div className="space-y-2">
            <label htmlFor={id} className="text-sm font-semibold text-black">
                {label}
            </label>
            <select
                id={id}
                name={id}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`${className} bg-gray-50`}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
                required
            >
                <option value="">Select</option>
                {options.map((opt) => (
                    <option key={opt} value={opt}>
                        {opt}
                    </option>
                ))}
            </select>
            {error && (
                <p id={`${id}-error`} className="text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

type TextAreaFieldProps = {
    label: string;
    id: string;
    value: string;
    onChange: (value: string) => void;
    className: string;
    error?: string;
    placeholder?: string;
};

function TextAreaField({ label, id, value, onChange, className, error, placeholder }: TextAreaFieldProps) {
    return (
        <div className="space-y-2">
            <label htmlFor={id} className="text-sm font-semibold text-black">
                {label}
            </label>
            <textarea
                id={id}
                name={id}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={className}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
                placeholder={placeholder}
                required
            />
            {error && (
                <p id={`${id}-error`} className="text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}