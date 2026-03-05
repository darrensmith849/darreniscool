import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";
import ScriptureQuote from "@/components/shared/ScriptureQuote";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
    title: "About Darren",
    description:
        "Learn about Darren — Lean Six Sigma expert, operational excellence consultant, and purpose-driven business leader with over 15 years of transformative experience.",
};

const credentials = [
    { title: "Lean Six Sigma Master Black Belt", body: "Fully accredited MBB practitioner with extensive training and deployment experience across multiple sectors." },
    { title: "Operational Excellence Specialist", body: "Deep expertise in deploying OpEx frameworks, structured problem solving, and continuous improvement cultures." },
    { title: "Leadership Coach & Facilitator", body: "Experienced in coaching senior leaders and facilitating high-performance team development programmes." },
    { title: "Business Systems Architect", body: "Skilled in designing and implementing scalable business systems, workflow automation, and process infrastructure." },
];

const values = [
    { icon: "🤝", label: "Integrity", desc: "We do what we say and say what we mean. Always." },
    { icon: "🏆", label: "Excellence", desc: "Good enough is never the standard. We pursue exceptional." },
    { icon: "🙏", label: "Service", desc: "Leadership is about serving others, not being served." },
    { icon: "🌱", label: "Stewardship", desc: "We take responsibility for the resources, people, and trust entrusted to us." },
];

export default function AboutPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": ["Person", "Organization"],
        name: "Darren",
        jobTitle: "Founder & Principal Consultant",
        worksFor: {
            "@type": "Organization",
            name: "2KO Business Consulting",
        },
        url: "https://2ko.co.uk/about",
        description: "Lean Six Sigma Master Black Belt and Operational Excellence Consultant.",
        knowsAbout: [
            "Lean Six Sigma",
            "Operational Excellence",
            "Process Improvement",
            "Leadership Development",
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {/* ─── PAGE HEADER ───────────────────────────────────────────── */}
            <section className="relative gradient-purple pt-40 pb-24 overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/20 blur-3xl opacity-50" />
                <div className="container-max relative">
                    <span className="inline-flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-5">
                        <span className="w-8 h-px bg-gold" />
                        About Darren
                    </span>
                    <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white max-w-2xl leading-tight mb-4">
                        The Person Behind the Practice
                    </h1>
                    <p className="font-inter text-white/70 text-xl max-w-xl">
                        Consultant. Coach. Leader. Believer.
                    </p>
                </div>
            </section>

            {/* ─── BIO ───────────────────────────────────────────────────── */}
            <section className="section-padding bg-white">
                <div className="container-max">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        {/* Image column */}
                        <div className="relative sticky top-28">
                            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] max-w-md">
                                <Image
                                    src="/darren-profile.png"
                                    alt="Darren — Business Consultant"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-5 border border-lavender-dark">
                                <p className="font-inter text-xs text-muted mb-1">Total Experience</p>
                                <p className="font-playfair font-bold text-charcoal text-lg">15+ Years</p>
                                <p className="font-inter text-xs text-muted">Across 8+ industries</p>
                            </div>
                        </div>

                        {/* Content column */}
                        <div>
                            <SectionHeading
                                label="My Story"
                                title="Built on"
                                titleHighlight="Purpose"
                            />

                            <div className="space-y-5 font-inter text-muted leading-relaxed mb-10">
                                <p>
                                    Darren is the founder of 2KO Business Consulting — a consultancy born out of a
                                    conviction that business can be both excellent and ethical. With over 15 years
                                    of experience spanning healthcare, financial services, manufacturing, and the
                                    public sector, Darren has developed a reputation for delivering results that
                                    last.
                                </p>
                                <p>
                                    His journey into Lean Six Sigma began early in his career, when he saw
                                    first-hand how poor processes were costing organisations not just money, but
                                    the confidence of the people working within them. That insight shaped
                                    everything: the belief that operational excellence is ultimately an act of
                                    care — for customers, for colleagues, and for the communities organisations serve.
                                </p>
                                <p>
                                    Darren brings a rare combination of technical rigour and genuine warmth to
                                    every engagement. He doesn&apos;t just implement frameworks — he builds capability.
                                    He doesn&apos;t just identify problems — he develops the people who can solve them.
                                </p>
                                <p>
                                    His Christian faith is not a footnote to his professional life — it is its
                                    foundation. Integrity, stewardship, and service are not values he adopted
                                    from a management textbook; they emerge from a deeply held conviction about
                                    what it means to be a leader.
                                </p>
                            </div>

                            <div className="bg-lavender rounded-xl p-6 mb-8">
                                <ScriptureQuote
                                    verse="For we are God's handiwork, created in Christ Jesus to do good works, which God prepared in advance for us to do."
                                    reference="Ephesians 2:10"
                                />
                            </div>

                            <Link
                                href="/faith"
                                className="inline-flex items-center gap-2 text-primary font-inter font-semibold text-sm hover:gap-3 transition-all duration-300"
                            >
                                Read about Darren&apos;s faith and philosophy
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── CREDENTIALS ───────────────────────────────────────────── */}
            <section className="section-padding bg-lavender/30">
                <div className="container-max">
                    <SectionHeading
                        label="Credentials"
                        title="Expertise You"
                        titleHighlight="Can Trust"
                        subtitle="A proven track record backed by recognised qualifications and real-world results across multiple industries."
                        centered
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {credentials.map((c) => (
                            <div
                                key={c.title}
                                className="bg-white rounded-2xl p-6 border border-lavender-dark hover:border-primary/30 hover:shadow-md transition-all duration-300"
                            >
                                <div className="w-2 h-8 rounded-full bg-gradient-to-b from-primary to-gold mb-4" />
                                <h3 className="font-playfair text-lg font-bold text-charcoal mb-2">{c.title}</h3>
                                <p className="font-inter text-sm text-muted leading-relaxed">{c.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── CORE VALUES ───────────────────────────────────────────── */}
            <section className="section-padding bg-white">
                <div className="container-max">
                    <SectionHeading
                        label="Core Values"
                        title="What Guides"
                        titleHighlight="Everything"
                        centered
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((v) => (
                            <div
                                key={v.label}
                                className="text-center p-8 rounded-2xl bg-lavender/30 hover:bg-lavender hover:shadow-sm transition-all duration-300"
                            >
                                <div className="text-4xl mb-4">{v.icon}</div>
                                <h3 className="font-playfair text-xl font-bold text-charcoal mb-2">{v.label}</h3>
                                <p className="font-inter text-sm text-muted">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTABanner
                title="Work With a Consultant Who Truly Cares"
                subtitle="Darren brings expertise and genuine commitment to every engagement. Let's talk about your organisation's goals."
            />
        </>
    );
}
