import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
    title: "About | Las Garner Enterprise",
    description: "Learn how Las Garner Enterprise blends strategy, design, and advisory to guide leaders with clarity."
};

export default function AboutPage() {
    return <AboutPageClient />;
}
