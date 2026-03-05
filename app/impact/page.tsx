import type { Metadata } from "next";
import SectionHeading from "@/components/shared/SectionHeading";
import TestimonialCard from "@/components/sections/TestimonialCard";
import CTABanner from "@/components/sections/CTABanner";
import { caseStudies, testimonials, stats } from "@/lib/data/siteData";

export const metadata: Metadata = {
    title: "Impact & Case Studies",
    description:
        "Explore the real-world results delivered by 2KO Business Consulting — case studies, client outcomes, and measurable transformation across industries.",
};

const tagColors: Record<string, string> = {
    "Lean Six Sigma": "bg-primary/10 text-primary",
    "Systems & Automation": "bg-gold/10 text-gold",
    "Operational Excellence": "bg-green-50 text-green-700",
};

export default function ImpactPage() {
    return (
        <>
            {/* ─── PAGE HEADER ───────────────────────────────────────────── */}
            <section className="relative gradient-purple pt-40 pb-24 overflow-hidden">
                <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary/20 blur-3xl opacity-40" />
                <div className="container-max relative">
                    <span className="inline-flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-5">
                        <span className="w-8 h-px bg-gold" />
                        Proven Results
                    </span>
                    <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white max-w-2xl leading-tight mb-4">
                        Real Organisations. Real Results.
                    </h1>
                    <p className="font-inter text-white/70 text-xl max-w-xl leading-relaxed">
                        Transformation is not a theory — it is measurable. Here is what organisations have achieved with 2KO.
                    </p>
                </div>
            </section>

            {/* ─── STATS BAR ─────────────────────────────────────────────── */}
            <section className="bg-white border-b border-lavender-dark py-14">
                <div className="container-max">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {stats.map((stat) => (
                            <div key={stat.label}>
                                <p className="font-playfair text-4xl font-bold text-primary mb-1">{stat.value}</p>
                                <p className="font-inter text-sm text-muted">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── CASE STUDIES ──────────────────────────────────────────── */}
            <section className="section-padding bg-lavender/20">
                <div className="container-max">
                    <SectionHeading
                        label="Case Studies"
                        title="Transformation"
                        titleHighlight="In Action"
                        subtitle="A selection of outcomes achieved with our clients across diverse sectors."
                        centered
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {caseStudies.map((cs) => (
                            <div
                                key={cs.id}
                                className="bg-white rounded-2xl overflow-hidden border border-lavender-dark hover:border-primary/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                            >
                                {/* Industry header */}
                                <div className="gradient-purple p-5">
                                    <span
                                        className={`inline-block px-3 py-1 rounded-full text-xs font-inter font-semibold mb-3 ${tagColors[cs.tag] ?? "bg-white/20 text-white"
                                            } bg-white/10 text-white`}
                                    >
                                        {cs.tag}
                                    </span>
                                    <h3 className="font-playfair text-lg font-bold text-white">{cs.industry}</h3>
                                </div>

                                {/* Body */}
                                <div className="p-6 space-y-4">
                                    <div>
                                        <p className="font-inter text-xs font-semibold uppercase tracking-widest text-muted mb-1">Challenge</p>
                                        <p className="font-inter text-sm text-charcoal">{cs.challenge}</p>
                                    </div>
                                    <div>
                                        <p className="font-inter text-xs font-semibold uppercase tracking-widest text-muted mb-1">Approach</p>
                                        <p className="font-inter text-sm text-charcoal">{cs.approach}</p>
                                    </div>
                                    <div className="bg-lavender/40 rounded-xl px-4 py-3 border-l-4 border-primary">
                                        <p className="font-inter text-xs font-semibold uppercase tracking-widest text-primary mb-1">Outcome</p>
                                        <p className="font-playfair text-base font-bold text-charcoal">{cs.outcome}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── TESTIMONIALS ──────────────────────────────────────────── */}
            <section className="section-padding bg-white">
                <div className="container-max">
                    <SectionHeading
                        label="Client Voices"
                        title="What Our"
                        titleHighlight="Clients Say"
                        centered
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {testimonials.map((t) => (
                            <TestimonialCard key={t.id} {...t} />
                        ))}
                    </div>
                </div>
            </section>

            <CTABanner
                title="Your Organisation Could Be Next"
                subtitle="Let's discuss what transformation looks like for your specific context, challenges, and goals."
                primaryLabel="Book a Discovery Call"
            />
        </>
    );
}
