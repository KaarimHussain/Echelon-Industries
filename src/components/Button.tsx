import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface EchIndusButtonProps {
    text?: string;
    to?: string;
    icon?: LucideIcon;
    /** "solid" is the main action. "outline" is a second choice on dark backgrounds. */
    variant?: "solid" | "outline" | "dark";
    className?: string;
}

const variants = {
    solid: { button: "bg-primary text-secondary hover:text-secondary", tile: "bg-white" },
    outline: { button: "text-white ring-2 ring-inset ring-white hover:text-secondary", tile: "bg-white" },
    dark: { button: "bg-secondary text-white hover:text-secondary", tile: "bg-white" },
};

/** Main call-to-action link. A panel sweeps across it on hover. */
export default function EchIndusButton({
    text = "Request a Quote",
    to = "/contact",
    icon: Icon = ArrowUpRight,
    variant = "solid",
    className,
}: EchIndusButtonProps) {
    const styles = variants[variant];

    return (
        <Link
            to={to}
            className={cn(
                "group/cta relative inline-flex h-14 items-center gap-3 overflow-hidden px-7 text-lg font-bold outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-white active:translate-y-px",
                styles.button,
                className,
            )}
        >
            <span className={cn("absolute inset-0 origin-left scale-x-0 transition-[scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:scale-x-100", styles.tile)} />
            <span className="relative">{text}</span>
            <Icon className="relative size-5 transition-[rotate] duration-300 group-hover/cta:rotate-45" />
        </Link>
    );
}
