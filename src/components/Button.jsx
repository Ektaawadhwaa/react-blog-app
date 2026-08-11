export default function Button({
    children,
    type = "button",
    variant = "primary",
    size = "md",
    className = "",
    disabled = false,
    ...props
}) {
    const base =
        "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";

    const sizes = {
        sm: "px-3.5 py-1.5 text-sm",
        md: "px-5 py-2.5 text-sm",
        lg: "px-6 py-3 text-base",
    };

    const variants = {
        primary:
            "bg-pine text-white border border-pine hover:bg-pine-bright hover:border-pine-bright shadow-sm hover:shadow-md",

        secondary:
            "bg-cream text-ink border border-hairline hover:bg-paper-dim hover:border-ink-faint",

        ghost:
            "bg-transparent text-ink border border-transparent hover:bg-paper-dim",

        danger:
            "bg-cream text-danger border border-danger/40 hover:bg-danger/10 hover:border-danger",
    };

    return (
        <button
            type={type}
            disabled={disabled}
            className={`${base} ${sizes[size] || sizes.md} ${variants[variant] || variants.primary} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}