import { useEffect, useState, type RefObject } from "react";
import { useInView } from "framer-motion";

const SETTLE_MS = 250;

/**
 * True once the element is on screen and the page has stopped scrolling.
 * Use it to load heavy embeds without interrupting a scroll in progress.
 */
export function useSettledInView(ref: RefObject<Element | null>) {
    const inView = useInView(ref, { amount: 0.25 });
    const [settled, setSettled] = useState(false);

    useEffect(() => {
        if (!inView || settled) return;
        let timer = window.setTimeout(() => setSettled(true), SETTLE_MS);
        const restart = () => {
            window.clearTimeout(timer);
            timer = window.setTimeout(() => setSettled(true), SETTLE_MS);
        };
        window.addEventListener("scroll", restart, { passive: true });
        return () => {
            window.clearTimeout(timer);
            window.removeEventListener("scroll", restart);
        };
    }, [inView, settled]);

    return { inView, settled };
}
