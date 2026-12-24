import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/Motion";
import { locations, otherCities } from "@/data/Locations";
import { cityPoints, MAP_HEIGHT, MAP_OUTLINE, MAP_WIDTH } from "@/data/PakistanMap";
import { cn } from "@/lib/utils";

const position = (city: string) => ({
    left: `${(cityPoints[city].x / MAP_WIDTH) * 100}%`,
    top: `${(cityPoints[city].y / MAP_HEIGHT) * 100}%`,
});

// Rawalpindi touches Islamabad at this scale, so the two share one marker.
const dotCities = otherCities.filter((city) => city !== "Rawalpindi");

/** Map of the cities we work in. Cities with finished projects get a check badge and link to their own page. */
export default function Coverage() {
    const [active, setActive] = useState<string | null>(null);
    const highlight = (city: string) => ({
        onMouseEnter: () => setActive(city),
        onMouseLeave: () => setActive(null),
        onFocus: () => setActive(city),
        onBlur: () => setActive(null),
    });

    return (
        <section className="w-full bg-surface py-20 md:py-28">
            <div className="container mx-auto page-gutter">
                <Reveal className="mb-14">
                    <p className="mb-3 text-lg font-semibold text-primary-deep">Where we work</p>
                    <h2 className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-tight text-secondary md:text-6xl">
                        From Karachi to Islamabad, Lahore and beyond
                    </h2>
                </Reveal>

                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <Reveal className="lg:col-span-7">
                        <div className="relative" style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }}>
                            <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
                                <defs>
                                    <pattern id="map-dots" width="16" height="16" patternUnits="userSpaceOnUse">
                                        <circle cx="8" cy="8" r="2" className="fill-primary-deep" fillOpacity="0.45" />
                                    </pattern>
                                </defs>
                                <path d={MAP_OUTLINE} transform="translate(-8 14)" className="fill-primary-deep" />
                                <path d={MAP_OUTLINE} className="fill-primary" />
                                <path d={MAP_OUTLINE} fill="url(#map-dots)" />
                            </svg>

                            {dotCities.map((city) => (
                                <span key={city} style={position(city)} className="absolute" aria-hidden="true">
                                    <span className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary ring-2 ring-white md:size-2.5" />
                                    <span className={cn("absolute top-0 hidden whitespace-nowrap text-sm font-semibold leading-none text-secondary md:block lg:hidden xl:block", city === "Sialkot" ? "-translate-y-[85%]" : "-translate-y-1/2", cityPoints[city].label === "left" ? "right-3" : "left-3")}>
                                        {city}
                                    </span>
                                </span>
                            ))}

                            {locations.map(({ city, slug }, index) => (
                                <Link
                                    key={slug}
                                    to={`/locations/${slug}`}
                                    style={position(city)}
                                    className="group absolute z-10 outline-none"
                                    // The list beside the map has the same links, so keyboards and screen readers use that one.
                                    tabIndex={-1}
                                    aria-hidden="true"
                                    {...highlight(city)}
                                >
                                    <span style={{ animationDelay: `${index * 0.4}s` }} className="map-pulse absolute -left-3.5 -top-3.5 size-7 rounded-full bg-white md:-left-4 md:-top-4 md:size-8" />
                                    <span className={cn("absolute -left-3.5 -top-3.5 flex size-7 items-center justify-center rounded-full border-2 border-white bg-secondary text-primary transition-[scale] duration-300 md:-left-4 md:-top-4 md:size-8", active === city && "scale-125")}>
                                        <Check className="size-4" strokeWidth={3.5} />
                                    </span>
                                    <span className={cn("absolute top-0 -translate-y-1/2 whitespace-nowrap bg-white px-2 py-1 text-sm font-bold leading-none text-secondary md:text-lg md:leading-none", cityPoints[city].label === "left" ? "right-5 text-right md:right-6" : "left-5 md:left-6")}>
                                        {city}
                                        {city === "Islamabad" && <span className="mt-1 hidden text-sm font-semibold leading-none md:block">and Rawalpindi</span>}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </Reveal>

                    <Reveal delay={0.1} className="lg:col-span-5">
                        <ul className="border-t border-border">
                            {locations.map(({ city, slug, summary }) => (
                                <li key={slug} className="border-b border-border">
                                    <Link
                                        to={`/locations/${slug}`}
                                        className={cn("group flex items-center gap-4 px-3 py-5 outline-none transition-colors duration-200 focus-visible:ring-4 focus-visible:ring-primary", active === city && "bg-white")}
                                        {...highlight(city)}
                                    >
                                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-secondary">
                                            <Check className="size-4" strokeWidth={3.5} aria-hidden="true" />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block text-xl font-bold text-secondary">{city}</span>
                                            <span className="mt-0.5 block leading-relaxed text-muted-foreground">{summary}</span>
                                        </span>
                                        <ArrowRight className="size-5 shrink-0 text-primary-deep transition-[translate] duration-300 group-hover:translate-x-1" aria-hidden="true" />
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <h3 className="mt-8 flex items-center gap-3 text-lg font-bold text-secondary">
                            <span className="size-2.5 rounded-full bg-secondary" aria-hidden="true" />
                            We also serve
                        </h3>
                        <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{otherCities.join(", ")} and nearby industrial areas.</p>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
