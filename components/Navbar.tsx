"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./Button";
import clsx from "clsx";

const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/process", label: "Process" },
    { href: "/contact", label: "Contact" }
];

export function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-gray-100 sticky-blur">
            <div className="container-wide flex items-center justify-between py-4">
                <div className="flex items-center gap-3">
                    <Image
                        src="/images/logo1.jpeg"
                        alt="Las Garner Enterprise logo"
                        width={48}
                        height={48}
                        className="h-10 w-10 rounded-full border border-brand-gold object-cover"
                        priority
                    />
                    <div>
                        <Link href="/" className="text-lg font-semibold text-brand-navy">
                            Las Garner Enterprise
                        </Link>
                    </div>
                </div>

                <nav className="hidden items-center gap-7 md:flex">
                    {links.map((link) => (
                        <Link key={link.href} href={link.href} className="text-sm font-medium text-gray-600 hover:text-brand-azure">
                            {link.label}
                        </Link>
                    ))}
                    <Button href="/contact" variant="primary" className="px-4 py-2.5 text-sm">
                        Book a Strategy Call
                    </Button>
                </nav>

                <button
                    type="button"
                    className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-brand-navy"
                    onClick={() => setOpen((prev) => !prev)}
                    aria-label="Toggle navigation"
                >
                    <span className="sr-only">Toggle menu</span>
                    <div className="space-y-1.5">
                        <span className="block h-0.5 w-6 bg-brand-navy" />
                        <span className="block h-0.5 w-6 bg-brand-navy" />
                        <span className="block h-0.5 w-6 bg-brand-navy" />
                    </div>
                </button>
            </div>

            <div
                className={clsx(
                    "md:hidden border-t border-gray-100 bg-white transition-all duration-200",
                    open ? "max-h-96 opacity-100" : "max-h-0 overflow-hidden opacity-0"
                )}
            >
                <div className="container-wide flex flex-col gap-4 py-4">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-gray-600 hover:text-brand-azure"
                            onClick={() => setOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Button href="/contact" variant="primary" className="w-full justify-center px-4 py-2.5 text-sm">
                        Book a Strategy Call
                    </Button>
                </div>
            </div>
        </header>
    );
}
