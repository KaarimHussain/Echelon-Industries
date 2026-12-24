import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CountUp, ImageReveal, Reveal } from "@/components/Motion";
import { cn } from "@/lib/utils";
import FireImage from "@/assets/imgs/ProjectCard1.webp";
import ElevatorImage from "@/assets/imgs/ProjectCard.webp";
import HvacrImage from "@/assets/imgs/About/Hero-Bg.webp";
import DrainageImage from "@/assets/imgs/ProjectCard2.webp";

const ProjectsData = [
    {
        title: "Fire Fighting Systems",
        description: "Hydrants, sprinklers, pumps and alarms, installed and maintained.",
        image: FireImage
    },
    {
        title: "Lifts and Elevators",
        description: "Passenger, panoramic and freight lifts for new and existing buildings.",
        image: ElevatorImage
    },
    {
        title: "HVACR Systems",
        description: "Cooling, heating and refrigeration that holds temperature and saves energy.",
        image: HvacrImage
    },
    {
        title: "Drainage Systems",
        description: "Drainage material that keeps water moving and floors dry.",
        image: DrainageImage
    },
]

// Wide and narrow tiles alternate so the two rows interlock.
const TILE_SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function Projects() {
    return (
        <section className="w-full bg-surface py-20 md:py-28">
            <div className="container mx-auto page-gutter">
                <div className="mb-14 flex flex-col justify-between gap-10 md:flex-row md:items-end">
                    <Reveal>
                        <p className="mb-3 text-lg font-semibold text-primary-deep">What we deliver</p>
                        <h2 className="max-w-xl text-balance text-4xl font-bold leading-[1.05] tracking-tight text-secondary md:text-6xl">
                            Building systems, delivered end to end
                        </h2>
                        <Link to="/projects" className="mt-7 group inline-flex items-center gap-2 border-b-2 border-primary pb-1 text-base font-semibold text-primary-deep transition-colors hover:text-secondary md:text-lg">
                            See Our Projects <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                        </Link>
                    </Reveal>
                    <Reveal delay={0.15} className="flex items-end gap-4">
                        <p className="text-7xl font-black leading-[0.8] tracking-tighter text-primary md:text-9xl"><CountUp to={250} suffix="+" /></p>
                        <p className="font-bold leading-tight text-secondary">Completed<br />Projects</p>
                    </Reveal>
                </div>

                <div className="grid gap-4 lg:grid-cols-12">
                    {ProjectsData.map((project, index) => (
                        <article
                            key={project.title}
                            className={cn("group relative h-[420px] overflow-hidden bg-secondary md:h-[460px]", TILE_SPANS[index])}
                        >
                            <ImageReveal src={project.image} alt={project.title} delay={(index % 2) * 0.12} className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" />
                            <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-secondary via-secondary/75 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                                <span className="mb-4 block h-1 w-14 origin-left bg-primary transition-transform duration-500 group-hover:scale-x-[2]" />
                                <h3 className="max-w-md text-2xl font-bold leading-tight text-white md:text-3xl">{project.title}</h3>
                                <p className="mt-3 max-w-lg leading-relaxed text-white">{project.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
