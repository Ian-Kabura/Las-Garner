"use client";

import { FormEvent, useState } from "react";
import { Button } from "./Button";

export type FormState = {
    name: string;
    email: string;
    organization: string;
    inquiryType: string;
    message: string;
};

const initialState: FormState = {
    name: "",
    email: "",
    organization: "",
    inquiryType: "Consultation",
    message: ""
};

export function ContactForm() {
    const [form, setForm] = useState<FormState>(initialState);
    const [errors, setErrors] = useState<Partial<FormState>>({});
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        const nextErrors: Partial<FormState> = {};
        if (!form.name.trim()) nextErrors.name = "Name is required";
        if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Valid email is required";
        if (!form.organization.trim()) nextErrors.organization = "Organization is required";
        if (!form.message.trim()) nextErrors.message = "Message is required";
        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!validate()) return;
        setSubmitted(true);
        setForm(initialState);
    };

    return (
        <form onSubmit={onSubmit} className="card-surface space-y-6" noValidate>
            <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-brand-navy">Name</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        className="w-full rounded-lg border border-gray-200 px-3 py-3 focus:border-brand-azure focus:outline-none"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                    />
                    {errors.name && <p className="text-xs text-red-600">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-brand-navy">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className="w-full rounded-lg border border-gray-200 px-3 py-3 focus:border-brand-azure focus:outline-none"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                    />
                    {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
                </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                    <label htmlFor="organization" className="text-sm font-semibold text-brand-navy">Organization</label>
                    <input
                        id="organization"
                        name="organization"
                        type="text"
                        className="w-full rounded-lg border border-gray-200 px-3 py-3 focus:border-brand-azure focus:outline-none"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        required
                    />
                    {errors.organization && <p className="text-xs text-red-600">{errors.organization}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="inquiryType" className="text-sm font-semibold text-brand-navy">Inquiry Type</label>
                    <select
                        id="inquiryType"
                        name="inquiryType"
                        className="w-full rounded-lg border border-gray-200 px-3 py-3 focus:border-brand-azure focus:outline-none"
                        value={form.inquiryType}
                        onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                    >
                        <option>Consultation</option>
                        <option>Project inquiry</option>
                        <option>Partnership</option>
                        <option>Speaking</option>
                    </select>
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-brand-navy">Message</label>
                <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full rounded-lg border border-gray-200 px-3 py-3 focus:border-brand-azure focus:outline-none"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                />
                {errors.message && <p className="text-xs text-red-600">{errors.message}</p>}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit">Submit request</Button>
                {submitted && <p className="text-sm text-green-700">Thank you. We will respond within one business day.</p>}
            </div>
        </form>
    );
}
