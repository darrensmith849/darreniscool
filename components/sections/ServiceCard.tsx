interface ServiceCardProps {
    icon: string;
    title: string;
    tagline: string;
    description: string;
    outcomes: string[];
    id: string;
    variant?: "default" | "featured";
}

export default function ServiceCard({
    icon,
    title,
    tagline,
    description,
    outcomes,
    id,
    variant = "default",
}: ServiceCardProps) {
    return (
        <div
            className={`group relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${variant === "featured"
                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                    : "bg-white border border-lavender-dark hover:border-primary/30 hover:shadow-primary/10"
                }`}
            id={id}
        >
            {/* Icon */}
            <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5 transition-transform duration-300 group-hover:scale-110 ${variant === "featured"
                        ? "bg-white/20"
                        : "bg-lavender group-hover:bg-primary/10"
                    }`}
            >
                {icon}
            </div>

            {/* Tag */}
            <span
                className={`inline-block font-inter text-xs font-semibold uppercase tracking-widest mb-2 ${variant === "featured" ? "text-gold-light" : "text-gold"
                    }`}
            >
                {tagline}
            </span>

            {/* Title */}
            <h3
                className={`font-playfair text-xl font-bold mb-3 ${variant === "featured" ? "text-white" : "text-charcoal"
                    }`}
            >
                {title}
            </h3>

            {/* Description */}
            <p
                className={`font-inter text-sm leading-relaxed mb-5 ${variant === "featured" ? "text-white/80" : "text-muted"
                    }`}
            >
                {description}
            </p>

            {/* Outcomes */}
            <ul className="space-y-2">
                {outcomes.map((outcome, index) => (
                    <li
                        key={index}
                        className={`flex items-start gap-2 font-inter text-sm ${variant === "featured" ? "text-white/70" : "text-muted"
                            }`}
                    >
                        <span
                            className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${variant === "featured"
                                    ? "bg-gold text-white"
                                    : "bg-primary/10 text-primary"
                                }`}
                        >
                            ✓
                        </span>
                        {outcome}
                    </li>
                ))}
            </ul>

            {/* Hover accent line */}
            <div
                className={`absolute bottom-0 left-6 right-6 h-0.5 rounded-full transition-all duration-300 ${variant === "featured"
                        ? "bg-gold opacity-60"
                        : "bg-primary scale-x-0 group-hover:scale-x-100"
                    }`}
            />
        </div>
    );
}
