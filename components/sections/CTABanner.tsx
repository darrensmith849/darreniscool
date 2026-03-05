import Link from "next/link";

interface CTABannerProps {
    title?: string;
    subtitle?: string;
    primaryLabel?: string;
    primaryHref?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
}

export default function CTABanner({
    title = "Ready to Transform Your Business?",
    subtitle = "Let's work together to build an organisation that operates with excellence, integrity, and purpose.",
    primaryLabel = "Work With Darren",
    primaryHref = "/contact",
    secondaryLabel = "Explore Services",
    secondaryHref = "/services",
}: CTABannerProps) {
    return (
        <section className="relative overflow-hidden gradient-purple py-24">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-primary/20 blur-3xl -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-gold/10 blur-3xl translate-y-1/2 -translate-x-1/3" />

            <div className="container-max relative text-center">
                <span className="inline-block font-inter text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-5">
                    Get Started
                </span>
                <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-5 max-w-3xl mx-auto leading-tight">
                    {title}
                </h2>
                <p className="font-inter text-white/70 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                    {subtitle}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href={primaryHref}
                        className="px-8 py-4 bg-gold text-white rounded-lg font-inter font-semibold hover:bg-gold-light hover:shadow-lg hover:shadow-gold/30 hover:-translate-y-0.5 transition-all duration-300"
                    >
                        {primaryLabel}
                    </Link>
                    <Link
                        href={secondaryHref}
                        className="px-8 py-4 border-2 border-white/30 text-white rounded-lg font-inter font-semibold hover:border-white hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300"
                    >
                        {secondaryLabel}
                    </Link>
                </div>
            </div>
        </section>
    );
}
