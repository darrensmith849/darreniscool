import Link from "next/link";
import Image from "next/image";

const footerLinks = {
    Services: [
        { href: "/services#lean-six-sigma", label: "Lean Six Sigma Training" },
        { href: "/services#process-improvement", label: "Process Improvement" },
        { href: "/services#operational-excellence", label: "Operational Excellence" },
        { href: "/services#leadership", label: "Leadership Development" },
        { href: "/services#systems", label: "Systems & Automation" },
    ],
    Company: [
        { href: "/about", label: "About Darren" },
        { href: "/faith", label: "Faith & Philosophy" },
        { href: "/impact", label: "Impact" },
        { href: "/resources", label: "Resources" },
        { href: "/contact", label: "Contact" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-charcoal text-white">
            {/* Main footer */}
            <div className="container-max py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand column */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-3 mb-6 group">
                            <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-primary/20 border border-primary/30 flex items-center justify-center">
                                <Image
                                    src="/logo-2ko.png"
                                    alt="2KO Logo"
                                    width={40}
                                    height={40}
                                    className="object-contain scale-90"
                                />
                            </div>
                            <div>
                                <span className="font-playfair font-bold text-xl text-white">2KO</span>
                                <span className="block text-xs font-inter tracking-widest uppercase text-white/50">
                                    Business Consulting
                                </span>
                            </div>
                        </Link>

                        <p className="font-inter text-white/70 text-sm leading-relaxed max-w-sm mb-6">
                            Empowering organisations through operational excellence, Lean Six
                            Sigma expertise, and purpose-driven leadership. Business
                            transformation grounded in integrity.
                        </p>

                        {/* Scripture tagline */}
                        <p className="font-cormorant italic text-gold-light text-base">
                            &ldquo;Whatever you do, work at it with all your heart.&rdquo;
                        </p>
                        <p className="font-inter text-xs text-white/40 mt-1">— Colossians 3:23</p>

                        {/* Social icons */}
                        <div className="flex items-center gap-4 mt-6">
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-primary transition-colors flex items-center justify-center group"
                                aria-label="LinkedIn"
                            >
                                <svg className="w-4 h-4 fill-white/70 group-hover:fill-white" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Links columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="font-inter font-semibold text-sm uppercase tracking-widest text-gold mb-5">
                                {title}
                            </h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="font-inter text-sm text-white/60 hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/10">
                <div className="container-max py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="font-inter text-xs text-white/40">
                        © {new Date().getFullYear()} 2KO Business Consulting. All rights reserved.
                    </p>
                    <p className="font-cormorant italic text-gold/60 text-sm">
                        Excellence with Integrity
                    </p>
                </div>
            </div>
        </footer>
    );
}
