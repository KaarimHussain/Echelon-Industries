import { useEffect, useRef } from "react";

const scrollBehavior = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

/** Index of the item nearest the middle of a sideways strip. */
export function centredItem(strip: HTMLElement): number {
    const middle = strip.scrollLeft + strip.clientWidth / 2;
    const distances = [...strip.children].map((item) => {
        const { offsetLeft, offsetWidth } = item as HTMLElement;
        return Math.abs(offsetLeft - strip.offsetLeft + offsetWidth / 2 - middle);
    });
    return distances.indexOf(Math.min(...distances));
}

/** Slides a strip until the given item is in the middle. */
export function scrollToItem(strip: HTMLElement, index: number) {
    const item = strip.children[Math.max(0, Math.min(index, strip.children.length - 1))] as HTMLElement;
    strip.scrollTo({
        left: item.offsetLeft - strip.offsetLeft - (strip.clientWidth - item.offsetWidth) / 2,
        behavior: scrollBehavior(),
    });
}

/**
 * Lets a mouse drag a sideways strip, the way a finger already can.
 * Strips that snap settle on a card when released. Touch keeps the browser's own scrolling.
 */
export function useDragScroll<T extends HTMLElement>() {
    const ref = useRef<T>(null);

    useEffect(() => {
        const strip = ref.current;
        if (!strip) return;

        let startX = 0;
        let startLeft = 0;
        let startItem = 0;
        let dragging = false;
        let snaps = false;
        let restore = 0;

        const restoreSnap = () => {
            window.clearTimeout(restore);
            strip.style.scrollSnapType = "";
        };

        const move = (event: PointerEvent) => {
            const distance = event.clientX - startX;
            // A small wobble is still a click.
            if (!dragging && Math.abs(distance) < 6) return;
            if (!dragging) {
                dragging = true;
                restoreSnap();
                snaps = getComputedStyle(strip).scrollSnapType !== "none";
                strip.style.scrollSnapType = "none";
                strip.style.cursor = "grabbing";
                strip.style.userSelect = "none";
            }
            strip.scrollLeft = startLeft - distance;
        };

        const stop = (event: PointerEvent) => {
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", stop);
            window.removeEventListener("pointercancel", stop);
            if (!dragging) return;
            strip.style.cursor = "";
            strip.style.userSelect = "";
            // The click that follows a drag is ignored below, so the flag clears just after it.
            window.setTimeout(() => { dragging = false; });

            if (!snaps) return;
            const distance = event.clientX - startX;
            let item = centredItem(strip);
            if (item === startItem && Math.abs(distance) > 40) item += distance < 0 ? 1 : -1;
            scrollToItem(strip, item);
            // Snapping returns once the slide has finished, otherwise it would cut the slide short.
            restore = window.setTimeout(restoreSnap, 700);
        };

        const start = (event: PointerEvent) => {
            if (event.pointerType !== "mouse" || event.button !== 0 || strip.scrollWidth <= strip.clientWidth) return;
            startX = event.clientX;
            startLeft = strip.scrollLeft;
            startItem = centredItem(strip);
            window.addEventListener("pointermove", move);
            window.addEventListener("pointerup", stop);
            window.addEventListener("pointercancel", stop);
        };

        const ignoreClick = (event: MouseEvent) => {
            if (!dragging) return;
            event.preventDefault();
            event.stopPropagation();
        };
        // Stops the browser from picking up links and pictures instead.
        const ignoreNativeDrag = (event: DragEvent) => event.preventDefault();

        strip.addEventListener("pointerdown", start);
        strip.addEventListener("click", ignoreClick, true);
        strip.addEventListener("dragstart", ignoreNativeDrag);
        return () => {
            window.clearTimeout(restore);
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", stop);
            window.removeEventListener("pointercancel", stop);
            strip.removeEventListener("pointerdown", start);
            strip.removeEventListener("click", ignoreClick, true);
            strip.removeEventListener("dragstart", ignoreNativeDrag);
        };
    }, []);

    return ref;
}
