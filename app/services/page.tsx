import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";
import ServiceCard from "@/components/sections/ServiceCard";
import CTABanner from "@/components/sections/CTABanner";
import { services } from "@/lib/data/siteData";

export const metadata: Metadata = {
    title: "Services",
    description:
        "Explore 2KO's full range of services including Lean Six Sigma training, business process improvement, operational excellence consulting, leadership development, and systems automation.",
};

const categories = ["All", "Training", "Consulting", "Development", "Technology"];

export default function ServicesPage() {
    return (
        <>
            {/* ─── PAGE HEADER ───────────────────────────────────────────── */}
            <section className="relative gradient-purple pt-40 pb-24 overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold/10 blur-3xl" />
                <div className="container-max relative">
                    <span className="inline-flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-5">
                        <span className="w-8 h-px bg-gold" />
                        What We Offer
                    </span>
                    <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white max-w-2xl leading-tight mb-4">
                        Services Designed for Lasting Transformation
                    </h1>
                    <p className="font-inter text-white/70 text-xl max-w-xl leading-relaxed">
                        Every engagement is tailored. Every solution is grounded in proven methodology and genuine care for your organisation.
                    </p>
                </div>
            </section>

            {/* ─── WHY CHOOSE 2KO ────────────────────────────────────────── */}
            <section className="py-16 bg-white border-b border-lavender-dark">
                <div className="container-max">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { icon: "🎖️", label: "Accredited", desc: "Internationally recognised qualifications" },
                            { icon: "🔬", label: "Methodology-Led", desc: "Proven frameworks, not guesswork" },
                            { icon: "🤝", label: "People-First", desc: "We build capability, not dependency" },
                            { icon: "📈", label: "Results-Oriented", desc: "Measured outcomes every time" },
                        ].map((item) => (
                            <div key={item.label} className="text-center">
                                <div className="text-3xl mb-3">{item.icon}</div>
                                <h3 className="font-inter font-bold text-charcoal text-sm mb-1">{item.label}</h3>
                                <p className="font-inter text-xs text-muted">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── ALL SERVICES ──────────────────────────────────────────── */}
            <section className="section-padding bg-lavender/20">
                <div className="container-max">
                    <SectionHeading
                        label="Our Services"
                        title="How We"
                        titleHighlight="Help You Grow"
                        subtitle="From individual training to organisation-wide transformation, we have a service for every stage of your excellence journey."
                        centered
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, index) => (
                            <div key={service.id} id={service.id}>
                                <ServiceCard
                                    {...service}
                                    variant={index === 2 ? "featured" : "default"}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── PROCESS ───────────────────────────────────────────────── */}
            <section className="section-padding bg-white">
                <div className="container-max">
                    <SectionHeading
                        label="How We Work"
                        title="Our"
                        titleHighlight="Engagement Process"
                        subtitle="Every partnership begins the same way — with listening. Here's what to expect when you work with 2KO."
                        centered
                    />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                        {/* Connecting line */}
                        <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-lavender-dark" />

                        {[
                            { step: "01", title: "Discover", desc: "We listen deeply to understand your challenges, context, and aspirations." },
                            { step: "02", title: "Diagnose", desc: "We analyse processes, systems, and data to identify root causes and opportunities." },
                            { step: "03", title: "Design", desc: "Together we co-create a tailored roadmap aligned to your goals and capacity." },
                            { step: "04", title: "Deliver", desc: "We implement, support, and embed changes for sustainable transformation." },
                        ].map((phase) => (
                            <div key={phase.step} className="relative text-center">
                                <div className="w-16 h-16 rounded-full bg-white border-2 border-primary flex items-center justify-center mx-auto mb-5 relative z-10 shadow-sm">
                                    <span className="font-inter font-bold text-primary text-sm">{phase.step}</span>
                                </div>
                                <h3 className="font-playfair text-lg font-bold text-charcoal mb-2">{phase.title}</h3>
                                <p className="font-inter text-sm text-muted leading-relaxed">{phase.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SECTORS ───────────────────────────────────────────────── */}
            <section className="section-padding bg-lavender/20">
                <div className="container-max">
                    <SectionHeading
                        label="Sectors"
                        title="Industries We"
                        titleHighlight="Serve"
                        centered
                    />
                    <div className="flex flex-wrap justify-center gap-3">
                        {[
                            "Healthcare", "Financial Services", "Manufacturing", "Public Sector",
                            "Logistics & Supply Chain", "Higher Education", "Technology", "Professional Services",
                        ].map((sector) => (
                            <span
                                key={sector}
                                className="px-5 py-2.5 rounded-full border border-lavender-dark bg-white text-charcoal font-inter text-sm font-medium hover:border-primary hover:text-primary hover:bg-lavender transition-all duration-200 cursor-default"
                            >
                                {sector}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <CTABanner
                title="Ready to Start Your Transformation?"
                subtitle="Tell us about your goals and we'll design a solution that fits your organisation perfectly."
                primaryLabel="Book a Discovery Call"
                secondaryLabel="View Our Impact"
                secondaryHref="/impact"
            />
        </>
    );
}
