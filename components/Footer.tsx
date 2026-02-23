import Link from "next/link";
import Image from "next/image";

export function Footer() {
    return (
        <footer className="mt-16 border-t border-gray-100 bg-gray-50 py-14">
            <div className="container-wide grid gap-12 md:grid-cols-2">
                <div className="space-y-4 max-w-xl">
                    <Image
                        src="/images/logo1.jpeg"
                        alt="Las Garner Enterprise logo"
                        width={48}
                        height={48}
                        className="h-10 w-10 rounded-full border border-brand-gold object-cover"
                    />
                    <p className="text-sm text-gray-600">
                        Strategy partners for leaders who want disciplined decisions, measurable outcomes, and calm execution.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-8 md:justify-self-end">
                    <div>
                        <h3 className="text-sm font-semibold text-brand-navy">Firm</h3>
                        <ul className="mt-3 space-y-2 text-sm text-gray-600">
                            <li><Link href="/about" className="hover:text-brand-azure">About</Link></li>
                            <li><Link href="/services" className="hover:text-brand-azure">Services</Link></li>
                            <li><Link href="/process" className="hover:text-brand-azure">Process</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-brand-navy">Contact</h3>
                        <ul className="mt-3 space-y-2 text-sm text-gray-600">
                            <li><a href="mailto:connectus@lasgarner.com" className="hover:text-brand-azure">connectus@lasgarner.com</a></li>
                            <li><a href="tel:+254746369044" className="hover:text-brand-azure">+254 746 369044</a></li>
                            <li>Global • Remote-first</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="container-wide mt-8 text-xs text-gray-500 flex flex-wrap items-center justify-between gap-2">
                <span>© 2025 Las Garner Enterprise. All rights reserved.</span>
                <div className="space-x-4">
                    <Link href="/privacy" className="hover:text-brand-azure">Privacy</Link>
                    <Link href="/terms" className="hover:text-brand-azure">Terms</Link>
                </div>
            </div>
        </footer>
    );
}
