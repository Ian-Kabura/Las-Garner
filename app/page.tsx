import type { Metadata } from "next";
import HomePageClient from "./HomePageClient";

export const metadata: Metadata = {
    title: "Las Garner Enterprise | Strategy, Structured for Scale",
    description:
        "Strategy consultancy delivering disciplined growth systems, accountable marketing, and resilient operating models for leaders.",
    openGraph: {
        title: "Las Garner Enterprise | Strategy, Structured for Scale",
        description:
            "Strategy consultancy delivering disciplined growth systems, accountable marketing, and resilient operating models for leaders.",
        url: "https://www.lasgarner.com"
    }
};

export default function HomePage() {
    return <HomePageClient />;
}
