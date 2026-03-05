"use client";

interface SectionHeadingProps {
    label?: string;
    title: string;
    titleHighlight?: string;
    subtitle?: string;
    centered?: boolean;
    light?: boolean;
}

export default function SectionHeading({
    label,
    title,
    titleHighlight,
    subtitle,
    centered = false,
    light = false,
}: SectionHeadingProps) {
    return (
        <div className={`mb-12 ${centered ? "text-center" : ""}`}>
            {label && (
                <span
                    className={`inline-flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-[0.2em] mb-4 ${light ? "text-gold-light" : "text-primary"
                        }`}
                >
                    <span className={`w-8 h-px ${light ? "bg-gold-light" : "bg-primary"}`} />
                    {label}
                    <span className={`w-8 h-px ${light ? "bg-gold-light" : "bg-primary"}`} />
                </span>
            )}
            <h2
                className={`font-playfair text-4xl md:text-5xl font-bold leading-tight mb-4 ${light ? "text-white" : "text-charcoal"
                    }`}
            >
                {title}{" "}
                {titleHighlight && (
                    <span className="gradient-text">{titleHighlight}</span>
                )}
            </h2>
            <div className={`gold-divider mb-4 ${centered ? "mx-auto" : ""}`} />
            {subtitle && (
                <p
                    className={`font-inter text-lg leading-relaxed max-w-2xl ${centered ? "mx-auto" : ""
                        } ${light ? "text-white/70" : "text-muted"}`}
                >
                    {subtitle}
                </p>
            )}
        </div>
    );
}
