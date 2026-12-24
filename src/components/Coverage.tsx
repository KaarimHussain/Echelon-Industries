import { Link } from "react-router-dom";
import { locations, otherCities } from "@/data/Locations";
import { cityPoints, MAP_HEIGHT, MAP_OUTLINE, MAP_WIDTH } from "@/data/PakistanMap";
import { cn } from "@/lib/utils";
import { Section } from "./Page";

/** Plain map of the cities with finished projects, next to the same cities as a list of links. */
export default function Coverage() {
    return (
        <Section title="Where We Work" intro="Our head office is in Karachi. We have completed projects in five cities and we work across Pakistan." tinted>
            <div className="grid items-start gap-10 lg:grid-cols-2">
                <div className="relative w-full border border-border bg-white" style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }} role="img" aria-label={`Map of Pakistan showing ${locations.map(({ city }) => city).join(", ")}`}>
                    <svg viewBox={`-30 -30 ${MAP_WIDTH + 60} ${MAP_HEIGHT + 60}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
                        <path d={MAP_OUTLINE} className="fill-primary stroke-primary-deep" strokeWidth="4" />
                        {locations.map(({ city }) => {
                            const { x, y, label } = cityPoints[city];
                            return (
                                <g key={city}>
                                    <circle cx={x} cy={y} r="13" className="fill-secondary stroke-white" strokeWidth="5" />
                                    <text x={label === "left" ? x - 26 : x + 26} y={y + 15} textAnchor={label === "left" ? "end" : "start"} className={cn("fill-secondary font-bold")} fontSize="46" stroke="white" strokeWidth="9" paintOrder="stroke" strokeLinejoin="round">{city}</text>
                                </g>
                            );
                        })}
                    </svg>
                </div>
                <div>
                    <ul className="border-t border-border">
                        {locations.map(({ city, slug, summary }) => (
                            <li key={slug} className="border-b border-border py-4">
                                <Link to={`/locations/${slug}`} className="text-link inline-block py-1 font-serif text-2xl">{city}</Link>
                                <p>{summary}</p>
                            </li>
                        ))}
                    </ul>
                    <h3 className="mt-7 text-2xl">We also serve</h3>
                    <p className="mt-2">{otherCities.join(", ")} and nearby industrial areas.</p>
                </div>
            </div>
        </Section>
    );
}
