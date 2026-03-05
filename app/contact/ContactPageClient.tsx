"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

const serviceOptions = [
    "Lean Six Sigma Training",
    "Business Process Improvement",
    "Operational Excellence Consulting",
    "Leadership Development",
    "Systems & Automation",
    "Not sure yet",
];

const contactInfo = [
    {
        icon: "📧",
        label: "Email",
        value: "hello@2ko.co.uk",
        href: "mailto:hello@2ko.co.uk",
    },
    {
        icon: "💼",
        label: "LinkedIn",
        value: "Connect with Darren",
        href: "https://linkedin.com",
    },
];

export default function ContactPageClient() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        organisation: "",
        service: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        // Form submission placeholder — wire to Formspree/Resend/etc in production
        setSubmitted(true);
    };

    return (
        <>
            {/* ─── PAGE HEADER ───────────────────────────────────────────── */}
            <section className="relative gradient-purple pt-40 pb-24 overflow-hidden">
                <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary/20 blur-3xl opacity-50" />
                <div className="container-max relative">
                    <span className="inline-flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-5">
                        <span className="w-8 h-px bg-gold" />
                        Get In Touch
                    </span>
                    <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white max-w-2xl leading-tight mb-4">
                        Let&rsquo;s Start a Conversation
                    </h1>
                    <p className="font-inter text-white/70 text-xl max-w-xl leading-relaxed">
                        Whether you have a clear brief or just an idea you&apos;d like to explore — Darren would love to hear from you.
                    </p>
                </div>
            </section>

            {/* ─── CONTACT CONTENT ───────────────────────────────────────── */}
            <section className="section-padding bg-lavender/20">
                <div className="container-max">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Sidebar info */}
                        <div className="lg:col-span-1">
                            <h2 className="font-playfair text-2xl font-bold text-charcoal mb-6">
                                Contact Details
                            </h2>

                            <div className="space-y-4 mb-10">
                                {contactInfo.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        target={item.href.startsWith("http") ? "_blank" : undefined}
                                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                        className="flex items-center gap-4 bg-white rounded-xl p-4 border border-lavender-dark hover:border-primary/30 hover:shadow-sm transition-all duration-200 group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-lavender flex items-center justify-center text-xl group-hover:bg-primary/10 transition-colors">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <p className="font-inter text-xs text-muted mb-0.5">{item.label}</p>
                                            <p className="font-inter text-sm font-semibold text-charcoal group-hover:text-primary transition-colors">
                                                {item.value}
                                            </p>
                                        </div>
                                    </a>
                                ))}
                            </div>

                            {/* What to expect */}
                            <div className="bg-white rounded-2xl p-6 border border-lavender-dark">
                                <h3 className="font-playfair text-lg font-bold text-charcoal mb-4">
                                    What to Expect
                                </h3>
                                <ul className="space-y-3">
                                    {[
                                        "Response within 1 business day",
                                        "A no-pressure discovery conversation",
                                        "Honest advice about whether we're the right fit",
                                        "A tailored proposal if we decide to work together",
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="mt-0.5 w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center text-[10px] text-primary flex-shrink-0">
                                                ✓
                                            </span>
                                            <p className="font-inter text-sm text-muted">{item}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Contact form */}
                        <div className="lg:col-span-2">
                            {submitted ? (
                                <div className="bg-white rounded-2xl p-12 border border-lavender-dark text-center shadow-sm">
                                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-3xl mx-auto mb-6">
                                        ✉️
                                    </div>
                                    <h2 className="font-playfair text-3xl font-bold text-charcoal mb-4">
                                        Message Received
                                    </h2>
                                    <p className="font-inter text-muted leading-relaxed mb-8 max-w-md mx-auto">
                                        Thank you for reaching out. Darren will review your message and be in touch within one business day.
                                    </p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-inter font-semibold text-sm hover:bg-primary-dark transition-colors"
                                    >
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <form
                                    onSubmit={handleSubmit}
                                    className="bg-white rounded-2xl p-8 border border-lavender-dark shadow-sm"
                                >
                                    <h2 className="font-playfair text-2xl font-bold text-charcoal mb-6">
                                        Send a Message
                                    </h2>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                                        {/* Name */}
                                        <div>
                                            <label className="block font-inter text-sm font-medium text-charcoal mb-1.5">
                                                Full Name <span className="text-primary">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full px-4 py-3 rounded-lg border border-lavender-dark bg-lavender/20 font-inter text-sm text-charcoal placeholder:text-muted/50 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                                                placeholder="Your name"
                                            />
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label className="block font-inter text-sm font-medium text-charcoal mb-1.5">
                                                Email Address <span className="text-primary">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                required
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full px-4 py-3 rounded-lg border border-lavender-dark bg-lavender/20 font-inter text-sm text-charcoal placeholder:text-muted/50 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                                                placeholder="you@company.com"
                                            />
                                        </div>
                                    </div>

                                    {/* Organisation */}
                                    <div className="mb-5">
                                        <label className="block font-inter text-sm font-medium text-charcoal mb-1.5">
                                            Organisation
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.organisation}
                                            onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                                            className="w-full px-4 py-3 rounded-lg border border-lavender-dark bg-lavender/20 font-inter text-sm text-charcoal placeholder:text-muted/50 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                                            placeholder="Your company or organisation"
                                        />
                                    </div>

                                    {/* Service interest */}
                                    <div className="mb-5">
                                        <label className="block font-inter text-sm font-medium text-charcoal mb-1.5">
                                            Area of Interest
                                        </label>
                                        <select
                                            value={formData.service}
                                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                            className="w-full px-4 py-3 rounded-lg border border-lavender-dark bg-lavender/20 font-inter text-sm text-charcoal focus:outline-none focus:border-primary focus:bg-white transition-colors appearance-none"
                                        >
                                            <option value="">Select a service area...</option>
                                            {serviceOptions.map((s) => (
                                                <option key={s} value={s}>{s}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Message */}
                                    <div className="mb-7">
                                        <label className="block font-inter text-sm font-medium text-charcoal mb-1.5">
                                            Message <span className="text-primary">*</span>
                                        </label>
                                        <textarea
                                            required
                                            rows={5}
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full px-4 py-3 rounded-lg border border-lavender-dark bg-lavender/20 font-inter text-sm text-charcoal placeholder:text-muted/50 focus:outline-none focus:border-primary focus:bg-white transition-colors resize-none"
                                            placeholder="Tell us about your organisation and what you're hoping to achieve..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-primary text-white rounded-lg font-inter font-semibold text-sm hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300"
                                    >
                                        Send Message
                                    </button>

                                    <p className="font-inter text-xs text-muted text-center mt-4">
                                        Your information is kept private and will never be shared.
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
