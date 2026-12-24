import { useEffect, useRef, type ReactNode } from "react";
import { preload } from "react-dom";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "framer-motion";
import EchIndusButton from "./Button";
import { MARK_PATHS } from "@/lib/logo-paths";
import type { Crumb } from "@/lib/seo";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Green underline used on the key word of every hero headline. */
export function Highlight({ children }: { children: ReactNode }) {
    return (
        <span className="relative inline-block font-montserrat">
            {children}
            <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-1.5 origin-left bg-primary md:-bottom-2 md:h-2.5"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
            />
        </span>
    );
}

interface HeroShellProps {
    /** Each entry is one headline line. */
    lines: ReactNode[];
    description: ReactNode;
    image: string;
    video?: string;
    showButtons?: boolean;
    secondaryAction?: { text: string; to: string };
    tall?: boolean;
    /** Trail above the headline. The last entry is the current page. */
    breadcrumbs?: Crumb[];
}

/** Full-bleed hero shared by every page: the photo drifts on scroll and the headline rises line by line. */
export default function HeroShell({ lines, description, image, video, showButtons = true, secondaryAction = { text: "See Our Products", to: "/products" }, tall = false, breadcrumbs }: HeroShellProps) {
    const ref = useRef<HTMLElement>(null);
    const reduced = useReducedMotion();
    const videoRef = useRef<HTMLVideoElement>(null);
    const inView = useInView(ref);

    // The hero photo is the largest thing on screen, so ask for it before anything else.
    preload(image, { as: "image", fetchPriority: "high" });

    // Decoding video nobody can see is the biggest cost while scrolling the rest of the page.
    useEffect(() => {
        const element = videoRef.current;
        if (!element) return;
        if (inView && !reduced) element.play().catch(() => { /* Autoplay blocked: the poster stays visible. */ });
        else element.pause();
    }, [inView, reduced]);

    return (
        <section ref={ref} className={`relative flex w-full items-end overflow-clip bg-secondary ${tall ? "min-h-dvh" : "min-h-[78vh]"}`}>
            <div className="hero-media absolute inset-0">
                {video ? (
                    <video ref={videoRef} muted loop playsInline poster={image} className="h-full w-full object-cover">
                        <source src={video} type="video/mp4" />
                    </video>
                ) : (
                    <img src={image} alt="" fetchPriority="high" className="h-full w-full object-cover" />
                )}
            </div>

            {/* Darkens only where text sits, so the photo stays clear on the right. */}
            <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/75 to-secondary/10 max-lg:to-secondary/70" />
            <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-secondary/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-secondary/70 to-transparent" />

            <div className="container relative z-10 mx-auto grid items-end gap-10 page-gutter pb-16 pt-36 lg:grid-cols-12 lg:pb-28">
                <div className="lg:col-span-8">
                    {breadcrumbs && (
                        <nav aria-label="Breadcrumb" className="mb-6">
                            <ol className="flex flex-wrap gap-x-3 font-semibold text-white">
                                {breadcrumbs.map((crumb, index) => (
                                    <li key={crumb.path} className="flex gap-3">
                                        {index > 0 && <span aria-hidden="true" className="text-primary">/</span>}
                                        {index === breadcrumbs.length - 1
                                            ? <span aria-current="page">{crumb.name}</span>
                                            : <Link to={crumb.path} className="underline-offset-4 hover:text-primary hover:underline">{crumb.name}</Link>}
                                    </li>
                                ))}
                            </ol>
                        </nav>
                    )}
                    <h1 className="font-montserrat text-4xl font-extrabold uppercase leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                        {lines.map((line, index) => (
                            <span key={index} className="-mb-3 block text-balance overflow-hidden pb-3 font-montserrat md:-mb-4 md:pb-4">
                                <motion.span
                                    className="block font-montserrat"
                                    initial={{ y: "115%" }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 0.9, delay: 0.15 + index * 0.12, ease: EASE }}
                                >
                                    {line}
                                </motion.span>
                            </span>
                        ))}
                    </h1>
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
                    >
                        <p className="mt-8 max-w-[60ch] text-lg leading-relaxed text-white">{description}</p>
                        {showButtons && (
                            <div className="mt-9 flex flex-wrap gap-4">
                                <EchIndusButton />
                                <EchIndusButton variant="outline" {...secondaryAction} />
                            </div>
                        )}
                    </motion.div>
                </div>

                <svg viewBox="-1 2 64 59" fill="none" aria-hidden="true" className="hidden w-full max-w-64 justify-self-end lg:col-span-4 lg:block lg:-translate-y-6">
                    {MARK_PATHS.map((d, index) => (
                        <motion.path
                            key={d}
                            d={d}
                            className="stroke-primary"
                            strokeWidth={0.7}
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.6, delay: 0.5 + index * 0.25, ease: "easeInOut" }}
                        />
                    ))}
                </svg>
            </div>
        </section>
    );
}
