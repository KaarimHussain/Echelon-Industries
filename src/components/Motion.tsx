import { useEffect, useRef, type ReactNode } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/*
 * Everything here animates only opacity, translate and scale through CSS, so the browser
 * can run it off the main thread and scrolling stays smooth on slow devices.
 */

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/** Fades and lifts its content in once, when it scrolls into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const shown = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}s` }}
            className={cn("transition-[opacity,translate] duration-700", EASE, !shown && "translate-y-8 opacity-0", className)}
        >
            {children}
        </div>
    );
}

/** Wipes an image open once, then drifts it slightly as the page scrolls (see .parallax-image). */
export function ImageReveal({ src, srcSet, sizes, alt, className, delay = 0 }: { src: string; srcSet?: string; sizes?: string; alt: string; className?: string; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const shown = useInView(ref, { once: true, amount: 0.15 });
    // The frame and the image slide in opposite directions, which reads as a wipe.
    const slide = cn("transition-[translate] duration-1000", EASE);
    const style = { transitionDelay: `${delay}s` };

    return (
        <div ref={ref} className={cn("relative overflow-clip", className)}>
            <div style={style} className={cn("absolute inset-0 overflow-clip", slide, !shown && "-translate-x-full")}>
                <div style={style} className={cn("h-full w-full", slide, !shown && "translate-x-full")}>
                    <img src={src} srcSet={srcSet} sizes={sizes} alt={alt} loading="lazy" decoding="async" className="parallax-image h-full w-full object-cover" />
                </div>
            </div>
        </div>
    );
}

/** Counts up to a number the first time it is seen. */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const reduced = useReducedMotion();

    useEffect(() => {
        if (!inView) return;
        // Writes the text directly so React does not re-render on every frame.
        const controls = animate(0, to, {
            duration: reduced ? 0 : 1.6,
            ease: "easeOut",
            onUpdate: (value) => {
                if (ref.current) ref.current.textContent = `${Math.round(value)}${suffix}`;
            },
        });
        return () => controls.stop();
    }, [inView, reduced, suffix, to]);

    // The final number is in the markup so search engines and visitors without JavaScript see it.
    return <span ref={ref} className="tabular-nums">{`${to}${suffix}`}</span>;
}
