import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/Motion";
import { industries, industryPhoto } from "@/data/Industries";
import { categoryPath } from "@/data/ProductCategories";
import { useDragScroll } from "@/hooks/use-drag-scroll";
import { cn } from "@/lib/utils";

export default function Industries() {
    const strip = useDragScroll<HTMLDivElement>();
    const [active, setActive] = useState(0);
    const current = industries[active];

    const section = useRef<HTMLElement>(null);
    const photos = useRef<(HTMLImageElement | null)[]>([]);
    const latest = useRef(0);
    // The photos start loading shortly before the section scrolls into view.
    const near = useInView(section, { once: true, margin: "800px 0px" });
    const [photo, setPhoto] = useState<{ shown: number; previous: number | null }>({ shown: 0, previous: null });

    const choose = (index: number) => {
        setActive(index);
        latest.current = index;
        // The old photo stays until the new one is ready, so nothing blank or half loaded slides in.
        const show = () => {
            if (latest.current !== index) return;
            setPhoto((now) => (now.shown === index ? now : { shown: index, previous: now.shown }));
        };
        const image = photos.current[index];
        if (image) image.decode().then(show, show);
        else show();
    };

    return (
        <section ref={section} className="w-full bg-white py-20 md:py-28">
            <div className="container mx-auto page-gutter">
                <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <p className="mb-3 text-lg font-semibold text-primary-deep">Industries</p>
                        <h2 className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-tight text-secondary md:text-6xl">
                            Industries we serve across Pakistan
                        </h2>
                    </div>
                    <Link to="/industries" className="shrink-0 self-start md:self-auto group inline-flex items-center gap-2 border-b-2 border-primary pb-1 text-base font-semibold text-primary-deep transition-colors hover:text-secondary md:text-lg">
                        See All Industries <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>
                </Reveal>

                <Reveal delay={0.1} className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-12">
                    {/* A swipeable strip on phones, so the photo stays in view while choosing */}
                    <div ref={strip} className="relative -mx-5 flex min-w-0 gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:-mx-10 md:px-10 lg:col-span-4 lg:mx-0 lg:grid lg:content-start lg:gap-0 lg:self-start lg:overflow-visible lg:px-0">
                        {/* Desktop highlight. The rows are equally tall, so it moves by whole rows. */}
                        <span
                            aria-hidden="true"
                            style={{ height: `${100 / industries.length}%`, translate: `0 ${active * 100}%` }}
                            className="absolute inset-x-0 top-0 hidden bg-secondary transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:block"
                        />
                        {industries.map(({ slug, title, icon: Icon }, index) => (
                            <button
                                key={slug}
                                type="button"
                                aria-pressed={index === active}
                                onClick={() => choose(index)}
                                className={cn(
                                    "relative flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap border border-border px-4 py-3 text-left text-lg lg:border-x-0 lg:border-t-0 lg:py-4 font-bold outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-primary",
                                    index === active ? "bg-secondary text-white lg:bg-transparent" : "text-secondary hover:text-primary-deep",
                                )}
                            >
                                <Icon className={cn("relative size-5 shrink-0", index === active && "text-primary")} />
                                <span className="relative">{title}</span>
                            </button>
                        ))}
                    </div>

                    <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-8 lg:self-start">
                        <div className="relative aspect-[4/3] overflow-hidden bg-secondary md:aspect-[16/9]">
                            {industries.map(({ slug, imageAlt }, index) => {
                                const isShown = index === photo.shown;
                                // Only the first photo is in the page until the section is close.
                                if (!near && !isShown) return null;
                                const isSliding = isShown && photo.previous !== null;
                                return (
                                    <div
                                        key={slug}
                                        aria-hidden={!isShown}
                                        className={cn("absolute inset-0 overflow-hidden", isShown ? "z-10" : index !== photo.previous && "invisible", isSliding && "photo-slide")}
                                    >
                                        <img
                                            ref={(element) => { photos.current[index] = element; }}
                                            {...industryPhoto(slug)}
                                            sizes="(min-width: 1024px) 60vw, 100vw"
                                            alt={imageAlt}
                                            decoding="async"
                                            loading={near ? "eager" : "lazy"}
                                            fetchPriority={isShown ? "auto" : "low"}
                                            data-current={isShown || undefined}
                                            className={cn("h-full w-full object-cover", isSliding && "photo-slide-inner")}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1.6fr]">
                            <h3 className="text-3xl font-bold leading-tight text-secondary">{current.title}</h3>
                            <div>
                                <p className="text-lg leading-relaxed text-muted-foreground">{current.text}</p>
                                <ul className="mt-5 flex flex-wrap gap-2">
                                    {current.systems.map((system) => (
                                        <li key={system}>
                                            <Link to={categoryPath(system)} className="block border border-border px-4 py-2 font-semibold text-secondary transition-colors hover:border-primary hover:text-primary-deep">
                                                {system}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
