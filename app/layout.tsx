import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

const siteTitle = "Las Garner Enterprise | Strategy Consultancy";
const siteDescription =
    "Las Garner Enterprise partners with founders, SMEs, and leaders to design innovation, marketing, and business strategies that move with confidence.";

export const metadata: Metadata = {
    title: siteTitle,
    description: siteDescription,
    metadataBase: new URL("https://www.lasgarner.com"),
    openGraph: {
        title: siteTitle,
        description: siteDescription,
        url: "https://www.lasgarner.com",
        siteName: "Las Garner Enterprise",
        locale: "en_US",
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: siteTitle,
        description: siteDescription
    }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${manrope.variable} ${playfair.variable}`}>
            <body className="font-sans">
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
