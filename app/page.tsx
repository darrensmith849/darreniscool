import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";
import ScriptureQuote from "@/components/shared/ScriptureQuote";
import ServiceCard from "@/components/sections/ServiceCard";
import TestimonialCard from "@/components/sections/TestimonialCard";
import CTABanner from "@/components/sections/CTABanner";
import { services, testimonials, stats } from "@/lib/data/siteData";

export const metadata: Metadata = {
  title: "2KO Business Consulting | Business Excellence. Purpose Driven.",
  description:
    "Darren and 2KO Business Consulting help organisations achieve operational excellence through Lean Six Sigma, process improvement, and purpose-driven leadership.",
};

export default function Home() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/hero-bg.png"
            alt="Abstract professional background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 rounded-full bg-gold/10 blur-2xl" />

        <div className="container-max relative pt-24 pb-16">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-6">
              <span className="w-8 h-px bg-gold" />
              2KO Business Consulting
            </span>

            <h1 className="font-playfair text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
              Business{" "}
              <span className="text-primary-light">Excellence.</span>
              <br />
              Purpose{" "}
              <span className="bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                Driven.
              </span>
            </h1>

            <p className="font-inter text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl mb-10">
              Helping organisations achieve lasting transformation through Lean
              Six Sigma expertise, operational excellence, and leadership
              grounded in integrity.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-lg font-inter font-semibold hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                Explore Services
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-lg font-inter font-semibold hover:border-white hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300"
              >
                About Darren
              </Link>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <p className="font-playfair text-3xl font-bold text-white mb-1">
                    {stat.value}
                  </p>
                  <p className="font-inter text-sm text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="font-inter text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </section>

      {/* ─── WHO IS DARREN ────────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] max-w-md mx-auto lg:mx-0">
                <Image
                  src="/darren-profile.png"
                  alt="Darren — Business Consultant & Lean Six Sigma Expert"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Decorative card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-5 border border-lavender-dark max-w-[200px]">
                <p className="font-inter text-xs text-muted mb-1">Certified</p>
                <p className="font-playfair font-bold text-charcoal text-sm">
                  Lean Six Sigma Black Belt
                </p>
                <div className="mt-2 w-full h-1 rounded-full bg-gradient-to-r from-primary to-gold" />
              </div>
              {/* Accent square */}
              <div className="absolute -top-6 -left-6 w-32 h-32 rounded-2xl bg-lavender -z-10" />
            </div>

            {/* Content */}
            <div>
              <SectionHeading
                label="About Darren"
                title="A Consultant Who"
                titleHighlight="Delivers Results"
                subtitle="With over 15 years of experience in operational excellence and business transformation, Darren brings deep expertise, principled leadership, and a genuine passion for seeing organisations and people thrive."
              />

              <div className="space-y-4 mb-8">
                {[
                  "Lean Six Sigma Master Black Belt practitioner",
                  "Trusted by 60+ organisations across multiple sectors",
                  "Renowned for integrity-first, results-focused consulting",
                  "Leadership grounded in faith and servant leadership",
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-primary text-xs font-bold">✓</span>
                    </div>
                    <p className="font-inter text-charcoal text-sm">{point}</p>
                  </div>
                ))}
              </div>

              <div className="mb-8">
                <ScriptureQuote
                  verse="Commit to the Lord whatever you do, and he will establish your plans."
                  reference="Proverbs 16:3"
                />
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-primary font-inter font-semibold text-sm hover:gap-3 transition-all duration-300"
              >
                Read Darren&apos;s full story
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES OVERVIEW ────────────────────────────────────────── */}
      <section className="section-padding bg-lavender/30">
        <div className="container-max">
          <SectionHeading
            label="What We Do"
            title="Services Built for"
            titleHighlight="Real Impact"
            subtitle="Comprehensive consulting and training services designed to transform how your organisation thinks, operates, and leads."
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                {...service}
                variant={index === 2 ? "featured" : "default"}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white rounded-lg font-inter font-semibold text-sm hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              View All Services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeading
            label="Client Stories"
            title="Trusted by"
            titleHighlight="Leaders"
            subtitle="Hear from the organisations and individuals who have partnered with Darren to drive meaningful change."
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAITH / PHILOSOPHY TEASER ────────────────────────────────── */}
      <section className="section-padding gradient-purple relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
        <div className="container-max relative">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-6">
              <span className="w-8 h-px bg-gold" />
              Faith & Philosophy
              <span className="w-8 h-px bg-gold" />
            </span>

            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Excellence and Integrity{" "}
              <span className="bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                Are Not Separate
              </span>
            </h2>

            <p className="font-inter text-white/70 text-lg leading-relaxed mb-10">
              Darren&apos;s approach to business is shaped by his Christian faith —
              not as a label, but as a foundation. Integrity in every
              engagement. Service as a calling. Excellence as worship.
            </p>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-10">
              <ScriptureQuote
                verse="And whatever you do, whether in word or deed, do it all in the name of the Lord Jesus, giving thanks to God the Father through him."
                reference="Colossians 3:17"
                light
                centered
              />
            </div>

            <Link
              href="/faith"
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-gold text-gold rounded-lg font-inter font-semibold hover:bg-gold hover:text-white hover:-translate-y-0.5 transition-all duration-300"
            >
              Explore Faith & Philosophy
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ───────────────────────────────────────────────── */}
      <CTABanner />
    </>
  );
}
