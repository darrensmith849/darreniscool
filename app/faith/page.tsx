import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";
import ScriptureQuote from "@/components/shared/ScriptureQuote";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
    title: "Faith & Philosophy",
    description:
        "Explore how Darren's Christian faith shapes his approach to leadership, business, and consulting. Integrity, stewardship, and excellence rooted in purpose.",
};

const pillars = [
    {
        title: "Integrity",
        icon: "⚖️",
        scripture: { verse: "The integrity of the upright guides them.", reference: "Proverbs 11:3" },
        body: "Integrity is not a business strategy — it is a way of being. In every engagement, Darren commits to honesty, transparency, and doing right even when it is difficult. Clients don't just get advice; they get a consultant they can trust completely.",
    },
    {
        title: "Stewardship",
        icon: "🌿",
        scripture: { verse: "Now it is required that those who have been given a trust must prove faithful.", reference: "1 Corinthians 4:2" },
        body: "Every client relationship represents a trust. Stewardship means treating your resources, your people, your time, and your reputation as gifts to be managed with care. 2KO approaches every engagement with that sense of sacred responsibility.",
    },
    {
        title: "Service",
        icon: "🤲",
        scripture: { verse: "Whoever wants to become great among you must be your servant.", reference: "Matthew 20:26" },
        body: "The most effective leaders are those who see leadership as service. Darren's entire philosophy is built on servant leadership — empowering others, putting the team first, and measuring success by the growth of those around you.",
    },
    {
        title: "Excellence",
        icon: "✨",
        scripture: { verse: "Whatever you do, work at it with all your heart, as working for the Lord.", reference: "Colossians 3:23" },
        body: "Excellence is not perfectionism — it is the commitment to give your best in everything. For Darren, operational excellence is not just a professional discipline; it is a personal conviction that every task deserves our full effort.",
    },
];

export default function FaithPage() {
    return (
        <>
            {/* ─── PAGE HEADER ───────────────────────────────────────────── */}
            <section className="relative gradient-purple pt-40 pb-24 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-5">
                    <span className="font-cormorant text-[30rem] font-bold text-white select-none">✝</span>
                </div>
                <div className="container-max relative">
                    <span className="inline-flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-5">
                        <span className="w-8 h-px bg-gold" />
                        Faith & Philosophy
                    </span>
                    <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white max-w-2xl leading-tight mb-4">
                        Where Business Meets Purpose
                    </h1>
                    <p className="font-inter text-white/70 text-xl max-w-xl leading-relaxed">
                        Darren&apos;s Christian faith is not separate from his professional life — it is the very foundation of how he leads, consults, and serves.
                    </p>
                </div>
            </section>

            {/* ─── INTRO ─────────────────────────────────────────────────── */}
            <section className="section-padding bg-white">
                <div className="container-max">
                    <div className="max-w-3xl mx-auto">
                        <SectionHeading
                            label="A Foundation, Not a Formula"
                            title="Faith That"
                            titleHighlight="Shapes Everything"
                        />

                        <div className="space-y-5 font-inter text-muted leading-relaxed text-lg mb-10">
                            <p>
                                In a world that often separates professional identity from personal conviction,
                                Darren takes a different path. His Christian faith is not a weekend pursuit kept
                                separate from the boardroom — it is the lens through which he sees every client,
                                every challenge, and every decision.
                            </p>
                            <p>
                                This is not about imposing faith on others. It is about the quality of
                                character that faith produces: the patience to listen well, the courage to
                                speak truth, the humility to keep learning, and the conviction that how we
                                treat people always matters.
                            </p>
                            <p>
                                The result is a consulting practice built on something deeper than frameworks
                                and methodologies. It is built on the belief that work is meaningful, that
                                people matter, and that excellence — true excellence — requires the whole person.
                            </p>
                        </div>

                        <div className="bg-charcoal rounded-2xl p-10">
                            <ScriptureQuote
                                verse="And whatever you do, whether in word or deed, do it all in the name of the Lord Jesus, giving thanks to God the Father through him."
                                reference="Colossians 3:17"
                                light
                                centered
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── FOUR PILLARS ──────────────────────────────────────────── */}
            <section className="section-padding bg-lavender/20">
                <div className="container-max">
                    <SectionHeading
                        label="Core Pillars"
                        title="Values That"
                        titleHighlight="Drive the Work"
                        subtitle="These are not aspirational words on a wall. They are the non-negotiable commitments that shape every engagement."
                        centered
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {pillars.map((pillar) => (
                            <div
                                key={pillar.title}
                                className="bg-white rounded-2xl p-8 border border-lavender-dark hover:border-primary/20 hover:shadow-md transition-all duration-300"
                            >
                                <div className="flex items-start gap-5 mb-6">
                                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-2xl flex-shrink-0">
                                        {pillar.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-playfair text-2xl font-bold text-charcoal mb-1">
                                            {pillar.title}
                                        </h3>
                                        <div className="gold-divider" />
                                    </div>
                                </div>

                                <p className="font-inter text-muted leading-relaxed mb-6">{pillar.body}</p>

                                <div className="bg-gold-pale rounded-xl p-5">
                                    <ScriptureQuote
                                        verse={pillar.scripture.verse}
                                        reference={pillar.scripture.reference}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── FAITH AT WORK ─────────────────────────────────────────── */}
            <section className="section-padding bg-white">
                <div className="container-max">
                    <div className="max-w-3xl mx-auto">
                        <SectionHeading
                            label="Practical Faith"
                            title="What This Looks"
                            titleHighlight="Like in Practice"
                        />

                        <div className="space-y-6 mb-12">
                            {[
                                {
                                    title: "Honest conversations, even difficult ones",
                                    desc: "Faith gives Darren the courage to tell clients what they need to hear, not just what they want to hear. Honest feedback, delivered with care, leads to real change.",
                                },
                                {
                                    title: "Confidence without arrogance",
                                    desc: "Professional confidence grounded in humility. Darren brings deep expertise but maintains a learner's posture — always listening, always adapting.",
                                },
                                {
                                    title: "Genuine care for people, not just outcomes",
                                    desc: "The people doing the work matter as much as the results they produce. Every 2KO engagement involves investing in the wellbeing and development of the people involved.",
                                },
                                {
                                    title: "Long-term thinking over short-term gains",
                                    desc: "Sustainable transformation over quick wins. Building something that lasts, even when the longer road is harder.",
                                },
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-5 p-6 rounded-xl bg-lavender/20 hover:bg-lavender/40 transition-colors duration-200">
                                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-inter font-bold text-sm flex-shrink-0 mt-0.5">
                                        {i + 1}
                                    </div>
                                    <div>
                                        <h3 className="font-playfair text-lg font-bold text-charcoal mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="font-inter text-muted text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="text-center">
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-2 text-primary font-inter font-semibold text-sm hover:gap-3 transition-all duration-300"
                            >
                                Read more about Darren
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <CTABanner
                title="Partner With a Consultant of Character"
                subtitle="When integrity and expertise meet, extraordinary things happen. Let's build something exceptional together."
                primaryLabel="Start the Conversation"
            />
        </>
    );
}
