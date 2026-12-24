import { useRef } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface DividerProps {
    /** Adds a white block that cuts up into the section above. */
    upperbox?: boolean;
    /** Adds a block that drops into the section below. */
    bottombox?: boolean;
    /** Shorter version, without the block at the far end. */
    variant?: boolean;
    /** Places the blocks on the left instead of the right. */
    onStart?: boolean;
}

/** Solid brand-colour blocks stepping between two sections. */
export default function Divider({ upperbox, bottombox, variant, onStart }: DividerProps = {}) {
    const ref = useRef<HTMLDivElement>(null);
    const shown = useInView(ref, { once: true });
    const blocks = [
        { show: true, position: "left-0 top-0", color: "bg-secondary" },
        { show: upperbox, position: "left-1/3 -top-20", color: "bg-white" },
        { show: bottombox, position: "left-1/3 top-20", color: variant ? "bg-primary" : "bg-secondary" },
        { show: !variant, position: "left-2/3 top-0", color: "bg-primary" },
    ].filter((block) => block.show);

    return (
        <div ref={ref} aria-hidden="true" className="pointer-events-none relative hidden h-20 w-full bg-white lg:block">
            <div className={cn("absolute inset-y-0 z-10 w-[18%]", onStart ? "left-0" : "right-0")}>
                {blocks.map((block, index) => (
                    <div
                        key={block.position}
                        style={{ transitionDelay: `${index * 0.12}s` }}
                        className={cn("absolute h-20 w-1/3 origin-top transition-[scale] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", !shown && "scale-y-0", block.position, block.color)}
                    />
                ))}
            </div>
        </div>
    );
}
