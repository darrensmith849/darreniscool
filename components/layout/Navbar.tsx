"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Darren" },
    { href: "/services", label: "Services" },
    { href: "/faith", label: "Faith & Philosophy" },
    { href: "/impact", label: "Impact" },
    { href: "/resources", label: "Resources" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-lavender-dark"
                    : "bg-transparent"
                }`}
        >
            <div className="container-max flex items-center justify-between h-20">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-primary flex items-center justify-center">
                        <Image
                            src="/logo-2ko.png"
                            alt="2KO Logo"
                            width={40}
                            height={40}
                            className="object-contain scale-90"
                        />
                    </div>
                    <div>
                        <span
                            className={`font-playfair font-bold text-xl tracking-tight transition-colors ${scrolled ? "text-charcoal" : "text-white"
                                }`}
                        >
                            2KO
                        </span>
                        <span
                            className={`block text-xs font-inter tracking-widest uppercase transition-colors ${scrolled ? "text-muted" : "text-white/70"
                                }`}
                        >
                            Business Consulting
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`font-inter text-sm font-medium transition-colors relative group ${pathname === link.href
                                    ? "text-primary"
                                    : scrolled
                                        ? "text-charcoal hover:text-primary"
                                        : "text-white/90 hover:text-white"
                                }`}
                        >
                            {link.label}
                            <span
                                className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                                    }`}
                            />
                        </Link>
                    ))}
                </nav>

                {/* CTA Button */}
                <div className="hidden lg:block">
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg font-inter font-semibold text-sm hover:bg-primary-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5"
                    >
                        Work With Darren
                    </Link>
                </div>

                {/* Mobile menu button */}
                <button
                    className="lg:hidden p-2 rounded-lg"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <div className="flex flex-col gap-1.5">
                        <span
                            className={`block h-0.5 w-6 transition-all duration-300 ${scrolled ? "bg-charcoal" : "bg-white"
                                } ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
                        />
                        <span
                            className={`block h-0.5 w-6 transition-all duration-300 ${scrolled ? "bg-charcoal" : "bg-white"
                                } ${menuOpen ? "opacity-0" : ""}`}
                        />
                        <span
                            className={`block h-0.5 w-6 transition-all duration-300 ${scrolled ? "bg-charcoal" : "bg-white"
                                } ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
                        />
                    </div>
                </button>
            </div>

            {/* Mobile menu */}
            <div
                className={`lg:hidden bg-white border-t border-lavender-dark transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-screen py-4" : "max-h-0"
                    }`}
            >
                <div className="container-max flex flex-col gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className={`py-3 px-4 rounded-lg font-inter text-sm font-medium transition-colors ${pathname === link.href
                                    ? "bg-lavender text-primary"
                                    : "text-charcoal hover:bg-lavender hover:text-primary"
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        onClick={() => setMenuOpen(false)}
                        className="mt-2 py-3 px-4 bg-primary text-white rounded-lg font-inter font-semibold text-sm text-center hover:bg-primary-dark transition-colors"
                    >
                        Work With Darren
                    </Link>
                </div>
            </div>
        </header>
    );
}
