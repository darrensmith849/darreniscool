import type { Metadata } from "next";
import SectionHeading from "@/components/shared/SectionHeading";
import CTABanner from "@/components/sections/CTABanner";
import { articles } from "@/lib/data/siteData";

export const metadata: Metadata = {
    title: "Resources & Articles",
    description:
        "Thought leadership from Darren and 2KO Business Consulting. Articles on Lean Six Sigma, operational excellence, leadership, and faith at work.",
};

const categoryColors: Record<string, string> = {
    "Lean Six Sigma": "bg-primary/10 text-primary",
    Leadership: "bg-gold/10 text-gold",
    "Faith & Work": "bg-lavender text-primary-dark",
    "Process Improvement": "bg-green-50 text-green-700",
};

function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

export default function ResourcesPage() {
    return (
        <>
            {/* ─── PAGE HEADER ───────────────────────────────────────────── */}
            <section className="relative gradient-purple pt-40 pb-24 overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
                <div className="container-max relative">
                    <span className="inline-flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-5">
                        <span className="w-8 h-px bg-gold" />
                        Thought Leadership
                    </span>
                    <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white max-w-2xl leading-tight mb-4">
                        Insights to Transform Your Thinking
                    </h1>
                    <p className="font-inter text-white/70 text-xl max-w-xl leading-relaxed">
                        Articles, reflections, and practical wisdom on operational excellence, leadership, and the integration of faith and work.
                    </p>
                </div>
            </section>

            {/* ─── ARTICLES GRID ─────────────────────────────────────────── */}
            <section className="section-padding bg-lavender/20">
                <div className="container-max">
                    <SectionHeading
                        label="Latest Articles"
                        title="Fresh"
                        titleHighlight="Perspectives"
                        subtitle="Practical insights and reflective pieces from Darren and the 2KO team."
                        centered
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {articles.map((article, index) => (
                            <div
                                key={article.id}
                                className={`bg-white rounded-2xl overflow-hidden border border-lavender-dark hover:border-primary/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${index === 0 ? "md:col-span-2" : ""
                                    }`}
                            >
                                {/* Featured article layout */}
                                {index === 0 ? (
                                    <div className="flex flex-col md:flex-row">
                                        <div className="md:w-2/5 gradient-purple p-10 flex flex-col justify-center">
                                            <span
                                                className={`inline-block px-3 py-1 rounded-full text-xs font-inter font-semibold mb-4 bg-white/10 text-white`}
                                            >
                                                {article.category}
                                            </span>
                                            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-white leading-tight">
                                                {article.title}
                                            </h2>
                                        </div>
                                        <div className="md:w-3/5 p-8 flex flex-col justify-between">
                                            <p className="font-inter text-muted leading-relaxed mb-6">
                                                {article.excerpt}
                                            </p>
                                            <div className="flex items-center justify-between pt-4 border-t border-lavender-dark">
                                                <div className="flex items-center gap-3">
                                                    <p className="font-inter text-xs text-muted">{formatDate(article.date)}</p>
                                                    <span className="w-1 h-1 rounded-full bg-lavender-dark" />
                                                    <p className="font-inter text-xs text-muted">{article.readTime}</p>
                                                </div>
                                                <span className="font-inter text-sm font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all duration-200 cursor-pointer">
                                                    Read more
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                    </svg>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="p-7">
                                        <span
                                            className={`inline-block px-3 py-1 rounded-full text-xs font-inter font-semibold mb-4 ${categoryColors[article.category] ?? "bg-lavender text-primary"
                                                }`}
                                        >
                                            {article.category}
                                        </span>
                                        <h2 className="font-playfair text-xl font-bold text-charcoal mb-3 leading-snug">
                                            {article.title}
                                        </h2>
                                        <p className="font-inter text-sm text-muted leading-relaxed mb-5 line-clamp-3">
                                            {article.excerpt}
                                        </p>
                                        <div className="flex items-center justify-between pt-4 border-t border-lavender-dark">
                                            <div className="flex items-center gap-3">
                                                <p className="font-inter text-xs text-muted">{formatDate(article.date)}</p>
                                                <span className="w-1 h-1 rounded-full bg-lavender-dark" />
                                                <p className="font-inter text-xs text-muted">{article.readTime}</p>
                                            </div>
                                            <span className="font-inter text-sm font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all duration-200 cursor-pointer">
                                                Read
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── TOPICS ────────────────────────────────────────────────── */}
            <section className="py-16 bg-white border-t border-lavender-dark">
                <div className="container-max text-center">
                    <p className="font-inter text-sm text-muted mb-5">Topics we write about</p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {["Lean Six Sigma", "Operational Excellence", "Leadership", "Process Improvement", "Faith & Work", "Business Strategy", "Change Management", "Continuous Improvement"].map((topic) => (
                            <span
                                key={topic}
                                className="px-4 py-2 rounded-full border border-lavender-dark text-charcoal font-inter text-sm hover:border-primary hover:text-primary hover:bg-lavender cursor-pointer transition-all duration-200"
                            >
                                {topic}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <CTABanner
                title="Want Darren to Speak or Write for You?"
                subtitle="Darren is available for keynotes, workshop facilitation, and guest articles. Let's connect."
                primaryLabel="Get in Touch"
                secondaryLabel="View Services"
            />
        </>
    );
}
