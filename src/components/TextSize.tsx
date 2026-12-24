import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const SIZES = [
    { value: "normal", label: "Normal text size", className: "text-base" },
    { value: "large", label: "Large text size", className: "text-xl" },
    { value: "largest", label: "Largest text size", className: "text-2xl" },
] as const;

const CHANGED = "text-size-changed";

function subscribe(onChange: () => void) {
    window.addEventListener(CHANGED, onChange);
    return () => window.removeEventListener(CHANGED, onChange);
}

// index.html sets data-text from the saved choice before the page is drawn. The sizes are in index.css.
const current = () => document.documentElement.dataset.text ?? "normal";

function choose(size: string) {
    document.documentElement.dataset.text = size;
    try {
        localStorage.setItem("text-size", size);
    } catch {
        // Storage can be switched off. The size still changes for this visit.
    }
    window.dispatchEvent(new Event(CHANGED));
}

export default function TextSize() {
    const size = useSyncExternalStore(subscribe, current, () => "normal");

    return (
        <div role="group" aria-label="Text size" className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-bold">Text size:</span>
            {SIZES.map(({ value, label, className }) => (
                <button
                    key={value}
                    type="button"
                    aria-label={label}
                    aria-pressed={size === value}
                    onClick={() => choose(value)}
                    className={cn(
                        "flex size-12 cursor-pointer items-center justify-center border-2 border-secondary font-bold leading-none",
                        className,
                        size === value ? "bg-secondary text-white" : "bg-white text-secondary hover:bg-surface",
                    )}
                >
                    A
                </button>
            ))}
        </div>
    );
}
