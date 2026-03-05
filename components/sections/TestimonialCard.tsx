interface TestimonialCardProps {
    quote: string;
    name: string;
    title: string;
    company: string;
}

export default function TestimonialCard({
    quote,
    name,
    title,
    company,
}: TestimonialCardProps) {
    return (
        <div className="bg-white rounded-2xl p-8 border border-lavender-dark shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 flex flex-col">
            {/* Stars */}
            <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-gold" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                ))}
            </div>

            {/* Quote */}
            <p className="font-cormorant italic text-lg text-charcoal leading-relaxed mb-6 flex-1">
                &ldquo;{quote}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-4 pt-4 border-t border-lavender-dark">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-inter font-bold text-sm">
                    {name[0]}
                </div>
                <div>
                    <p className="font-inter font-semibold text-charcoal text-sm">{name}</p>
                    <p className="font-inter text-xs text-muted">
                        {title} · {company}
                    </p>
                </div>
            </div>
        </div>
    );
}
