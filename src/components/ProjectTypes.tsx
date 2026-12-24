import { ArrowRight, Building2, Check, House, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { ImageReveal, Reveal } from "@/components/Motion";
import { categoryPath } from "@/data/ProductCategories";

interface ProjectType {
    title: string;
    icon: LucideIcon;
    image: string;
    imageAlt: string;
    text: string;
    buildings: string[];
    /** Link text, and the name of the range in ProductCategories. */
    systems: [label: string, category: string][];
    /** Finished projects of this type, from src/data/Projects.ts. */
    completed: string[];
    action: string;
}

const residential: ProjectType = {
    title: "Residential",
    icon: House,
    image: "/OurProjects/Project-Avenair-Lahore.png",
    imageAlt: "The Avenair apartment building in Lahore, fitted with Volkslift lifts",
    text: "Quiet lifts, early fire warning and reliable pipework for the places people live.",
    buildings: ["Apartment buildings", "Houses and villas", "Housing schemes"],
    systems: [
        ["Home and passenger lifts", "Lifts and Elevators"],
        ["Fire alarms", "Fire Detection & Alarm System"],
        ["Fire extinguishers", "Fire Extinguishers"],
        ["Water and drainage pipes", "MS Pipes"],
    ],
    completed: ["The Avenair, Lahore"],
    action: "Plan a residential project",
};

const commercial: ProjectType = {
    title: "Commercial",
    icon: Building2,
    image: "/OurProjects/Project-Dolmen-Mall.png",
    imageAlt: "Dolmen Mall and its towers in Karachi, supplied with fire protection systems",
    text: "Complete fire protection, lifts and ducting for buildings that stay open to the public.",
    buildings: ["Shopping malls", "Offices and towers", "Banks and head offices"],
    systems: [
        ["Sprinklers", "Automatic Sprinklers"],
        ["Fire pumps", "Fire Pumps"],
        ["Fire alarms", "Fire Detection & Alarm System"],
        ["Passenger and freight lifts", "Lifts and Elevators"],
    ],
    completed: ["Dolmen Mall, Karachi", "Luckyone Mall, Karachi", "Centre Point Tower BAHL", "C5 Maakson, Islamabad"],
    action: "Plan a commercial project",
};

function ProjectTypeBlock({ type }: { type: ProjectType }) {
    const Icon = type.icon;

    return (
        <article className="group">
            <div className="relative">
                <ImageReveal src={type.image} alt={type.imageAlt} className="aspect-[4/3] w-full bg-surface" />
                {/* The title block steps out of the photo's lower edge */}
                <div className="absolute -bottom-px left-0 flex items-center gap-4 bg-white pr-8 pt-5">
                    <span className="flex size-14 items-center justify-center bg-primary text-secondary transition-colors duration-300 group-hover:bg-secondary group-hover:text-primary">
                        <Icon className="size-7" aria-hidden="true" />
                    </span>
                    <h3 className="text-3xl font-bold tracking-tight text-secondary md:text-4xl">{type.title}</h3>
                </div>
            </div>

            <Reveal className="pt-6">
                <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">{type.text}</p>

                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                    {type.buildings.map((building) => (
                        <li key={building} className="flex items-center gap-2 font-semibold text-secondary">
                            <Check className="size-5 shrink-0 text-primary-deep" strokeWidth={3} aria-hidden="true" />
                            {building}
                        </li>
                    ))}
                </ul>

                <dl className="mt-8 grid gap-8 border-t border-border pt-7 sm:grid-cols-2">
                    <div>
                        <dt className="font-bold text-secondary">What we install</dt>
                        {type.systems.map(([label, category]) => (
                            <dd key={label} className="mt-2.5">
                                <Link to={categoryPath(category)} className="text-primary-deep underline decoration-primary underline-offset-4 outline-none transition-colors hover:text-secondary focus-visible:ring-4 focus-visible:ring-primary">
                                    {label}
                                </Link>
                            </dd>
                        ))}
                    </div>
                    <div>
                        <dt className="font-bold text-secondary">Completed</dt>
                        {type.completed.map((project) => (
                            <dd key={project} className="mt-2.5 text-muted-foreground">{project}</dd>
                        ))}
                    </div>
                </dl>

                <Link to="/contact" className="group/link mt-8 inline-flex items-center gap-2 border-b-2 border-primary pb-1 text-lg font-semibold text-primary-deep outline-none transition-colors hover:text-secondary focus-visible:ring-4 focus-visible:ring-primary">
                    {type.action}
                    <ArrowRight className="size-5 transition-[translate] duration-300 group-hover/link:translate-x-1.5" aria-hidden="true" />
                </Link>
            </Reveal>
        </article>
    );
}

/** The two kinds of building project we take on. The heading shares a column with the first, so the two sit staggered. */
export default function ProjectTypes() {
    return (
        <section className="w-full bg-white py-20 md:py-28">
            <div className="container mx-auto grid gap-20 page-gutter lg:grid-cols-2 lg:gap-16 xl:gap-24">
                <div>
                    <Reveal className="mb-14 lg:mb-20">
                        <p className="mb-3 text-lg font-semibold text-primary-deep">Who we build for</p>
                        <h2 className="max-w-xl text-balance text-4xl font-bold leading-[1.05] tracking-tight text-secondary md:text-6xl">
                            Residential and commercial projects
                        </h2>
                    </Reveal>
                    <ProjectTypeBlock type={residential} />
                </div>
                <ProjectTypeBlock type={commercial} />
            </div>
        </section>
    );
}
