interface ScriptureQuoteProps {
    verse: string;
    reference: string;
    light?: boolean;
    centered?: boolean;
}

export default function ScriptureQuote({
    verse,
    reference,
    light = false,
    centered = false,
}: ScriptureQuoteProps) {
    return (
        <blockquote
            className={`relative ${centered ? "text-center" : ""} pl-${centered ? "0" : "6"}`}
        >
            {!centered && (
                <span
                    className="absolute left-0 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-gold to-gold-light"
                    aria-hidden="true"
                />
            )}
            {centered && (
                <span
                    className="block text-gold text-5xl font-cormorant mb-2 leading-none"
                    aria-hidden="true"
                >
                    &ldquo;
                </span>
            )}
            <p
                className={`font-cormorant italic text-xl md:text-2xl leading-relaxed mb-3 ${light ? "text-white/90" : "text-charcoal"
                    }`}
            >
                {!centered && <span className="text-gold mr-1">&ldquo;</span>}
                {verse}
                {!centered && <span className="text-gold ml-1">&rdquo;</span>}
            </p>
            <cite
                className={`font-inter text-sm not-italic font-medium ${light ? "text-gold-light" : "text-gold"
                    }`}
            >
                — {reference}
            </cite>
        </blockquote>
    );
}
