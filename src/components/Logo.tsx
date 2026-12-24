import { MARK_PATHS, WORDMARK_PATHS } from "@/lib/logo-paths";
import { cn } from "@/lib/utils";

interface LogoProps {
    /** "light" sits on photos and navy, "dark" sits on white. */
    variant?: "light" | "dark";
    tagline?: boolean;
    className?: string;
}

const variants = {
    light: { word: "fill-white", sub: "fill-white" },
    dark: { word: "fill-secondary", sub: "fill-primary-deep" },
};

export default function Logo({ variant = "dark", tagline = false, className }: LogoProps) {
    const colors = variants[variant];
    const textClass = "font-montserrat font-bold";

    return (
        <svg
            viewBox={tagline ? "0 0 1612 346" : "140 0 1472 264"}
            className={cn("block w-auto", className)}
            role="img"
            aria-label="Echelon Industries"
        >
            <g
                className="fill-primary"
                transform={tagline ? "translate(0 -24) scale(6.25)" : "translate(140 -10) scale(4.6)"}
            >
                {MARK_PATHS.map((d) => <path key={d} d={d} />)}
            </g>
            <g className={colors.word}>
                {WORDMARK_PATHS.map((d) => <path key={d} d={d} fillRule="evenodd" />)}
            </g>
            <text x="482" y="252" fontSize="94" textLength="1128" lengthAdjust="spacing" className={cn(textClass, colors.sub)}>
                INDUSTRIES
            </text>
            {tagline && (
                <text x="482" y="321" fontSize="52" textLength="1128" lengthAdjust="spacing" className={cn(textClass, variant === "light" ? "fill-primary" : "fill-secondary")}>
                    POWERING PROJECTS FORWARD
                </text>
            )}
        </svg>
    );
}
