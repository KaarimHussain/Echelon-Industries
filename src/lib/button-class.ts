import { cn } from "@/lib/utils";

/** Shared look of every large button. "light" is for navy backgrounds. */
export const buttonClass = (variant: "solid" | "plain" | "light" = "solid", className?: string) => cn(
    "inline-flex min-h-14 cursor-pointer items-center justify-center gap-3 border-2 px-4 py-3 sm:px-6 text-center text-lg font-bold leading-snug",
    variant === "solid" && "border-primary-deep bg-primary-deep text-white hover:border-secondary hover:bg-secondary",
    variant === "plain" && "border-secondary bg-white text-secondary hover:bg-secondary hover:text-white",
    variant === "light" && "border-white bg-white text-secondary hover:bg-surface",
    className,
);
