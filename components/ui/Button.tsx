import Link from "next/link";

interface ButtonProps {
    href?: string;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "ghost" | "gold";
    size?: "sm" | "md" | "lg";
    children: React.ReactNode;
    className?: string;
    external?: boolean;
}

export default function Button({
    href,
    onClick,
    variant = "primary",
    size = "md",
    children,
    className = "",
    external = false,
}: ButtonProps) {
    const base =
        "inline-flex items-center gap-2 font-inter font-semibold rounded-lg transition-all duration-300 hover:-translate-y-0.5";

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base",
    };

    const variants = {
        primary:
            "bg-primary text-white hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/30",
        secondary:
            "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white",
        ghost:
            "bg-transparent text-white border-2 border-white/40 hover:border-white hover:bg-white/10",
        gold: "bg-gold text-white hover:bg-gold-light hover:shadow-lg hover:shadow-gold/30",
    };

    const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

    if (href) {
        return (
            <Link
                href={href}
                className={classes}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
                {children}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={classes}>
            {children}
        </button>
    );
}
