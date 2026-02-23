import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
    title: "Contact | Las Garner Enterprise",
    description: "Book a strategic consultation with Las Garner Enterprise. Structured, executive-grade, by appointment."
};

export default function ContactPage() {
    return <ContactPageClient />;
}
