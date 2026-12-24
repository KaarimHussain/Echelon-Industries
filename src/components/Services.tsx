import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/Motion";
import { centredItem, scrollToItem, useDragScroll } from "@/hooks/use-drag-scroll";
import { cn } from "@/lib/utils";
import CardImage1 from "@/assets/imgs/Services-Image-Card.webp";
import CardImage2 from "@/assets/imgs/Services-Image-Card2.webp";
import CardImage3 from "@/assets/imgs/Services-Image-Card4.webp";
import CardImage4 from "@/assets/imgs/Services-Image-Card5.webp";
import CardImage5 from "@/assets/imgs/Services-Image-Card6.webp";
import CardImage6 from "@/assets/imgs/Services-Image-Card7.webp";
import CardImage7 from "@/assets/imgs/Services-Image-Card8.webp";

const servicesData = [
    {
        title: "Fire Fighting",
        description: "Sprinklers, hydrants, fire pumps, alarms and extinguishers, designed to NFPA standards.",
        image: CardImage1
    },
    {
        title: "Elevators",
        description: "Passenger, freight and hospital lifts, supplied, installed and maintained.",
        image: CardImage2
    },
    {
        title: "Insulation",
        description: "Insulation for pipes, ducts and tanks that cuts energy loss and protects workers.",
        image: CardImage3
    },
    {
        title: "MS Pipes",
        description: "Mild steel pipe for fire, HVAC, plumbing and process lines, in a full range of sizes.",
        image: CardImage4
    },
    {
        title: "Copper Tubes & Pipes",
        description: "Copper tube for HVAC, refrigeration, plumbing and gas lines.",
        image: CardImage5
    },
    {
        title: "Valves",
        description: "Gate, globe, check, butterfly and ball valves for reliable flow control.",
        image: CardImage6
    },
    {
        title: "Pumps & Motors",
        description: "Industrial pumps and electric motors, selected, installed and serviced.",
        image: CardImage7
    },
];


export default function Services() {
    const [active, setActive] = useState(0);
    const strip = useDragScroll<HTMLDivElement>();
    const [card, setCard] = useState(0);

    return (
        <section className="w-full bg-surface py-20 md:py-28">
            <div className="container mx-auto page-gutter">
                <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-6">
                        <p className="mb-3 text-lg font-semibold text-primary-deep">Services</p>
                        <h2 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-secondary md:text-6xl">
                            Fire fighting, lift and HVACR services in Pakistan
                        </h2>
                    </div>
                    <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg lg:col-span-5 lg:col-start-8">
                        <p>One team for design, supply, installation and maintenance, so your building has a single point of contact from drawing to handover.</p>
                        <Link to="/projects" className="group inline-flex items-center gap-2 border-b-2 border-primary pb-1 text-base font-semibold text-primary-deep transition-colors hover:text-secondary md:text-lg">
                            See Our Projects <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                        </Link>
                    </div>
                </Reveal>

                {/* Desktop: panels open on hover, focus or click */}
                <Reveal delay={0.1} className="mt-16 hidden h-[560px] gap-2 lg:flex">
                    {servicesData.map((service, index) => {
                        const open = active === index;
                        return (
                            <button
                                key={service.title}
                                type="button"
                                aria-expanded={open}
                                onMouseMove={() => setActive(index)}
                                onFocus={() => setActive(index)}
                                onClick={() => setActive(index)}
                                className={cn(
                                    "relative min-w-0 cursor-pointer overflow-hidden contain-layout contain-paint bg-secondary text-left outline-none transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-4 focus-visible:ring-primary",
                                    open ? "grow-[7]" : "grow",
                                )}
                                style={{ flexBasis: 0 }}
                            >
                                <img src={service.image} alt="" loading="lazy" decoding="async" className="absolute left-1/2 top-0 h-full w-[640px] max-w-none -translate-x-1/2 object-cover" />
                                <span className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-secondary to-transparent" />
                                <span className={cn("absolute bottom-6 left-1/2 whitespace-nowrap text-lg font-bold text-white transition-opacity duration-300 [writing-mode:vertical-rl] -translate-x-1/2 rotate-180", open ? "opacity-0" : "opacity-100 delay-200")}>
                                    {service.title}
                                </span>
                                <span className={cn("absolute bottom-0 left-0 block w-[480px] p-8 transition-[opacity,translate] duration-500", open ? "translate-y-0 opacity-100 delay-200" : "translate-y-4 opacity-0")}>
                                    <span className="mb-4 block h-1 w-14 bg-primary" />
                                    <span className="block text-3xl font-bold text-white">{service.title}</span>
                                    <span className="mt-3 block text-base leading-relaxed text-white">{service.description}</span>
                                </span>
                            </button>
                        );
                    })}
                </Reveal>
            </div>

            {/* Mobile and tablet: swipe, drag or use the arrows */}
            <div
                ref={strip}
                onScroll={(event) => setCard(centredItem(event.currentTarget))}
                className="mt-12 flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:px-10 lg:hidden"
            >
                {servicesData.map((service) => (
                    <article key={service.title} className="w-[82%] max-w-sm shrink-0 snap-center bg-white">
                        <img src={service.image} alt="" loading="lazy" decoding="async" className="h-64 w-full object-cover" />
                        <div className="border-t-4 border-primary p-6">
                            <h3 className="text-2xl font-bold text-secondary">{service.title}</h3>
                            <p className="mt-2 leading-relaxed text-muted-foreground">{service.description}</p>
                        </div>
                    </article>
                ))}
            </div>
            <div className="container mx-auto mt-4 flex items-center justify-between page-gutter lg:hidden">
                <p className="font-semibold tabular-nums text-secondary">{card + 1} of {servicesData.length}</p>
                <div className="flex gap-2">
                        <button
                            type="button"
                            aria-label="Previous service"
                            disabled={card === 0}
                            onClick={() => strip.current && scrollToItem(strip.current, card - 1)}
                            className="flex size-12 cursor-pointer items-center justify-center bg-secondary text-white outline-none transition-colors hover:bg-primary hover:text-secondary focus-visible:ring-4 focus-visible:ring-primary disabled:cursor-default disabled:bg-border disabled:text-muted-foreground"
                        >
                            <ArrowLeft className="size-5" aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            aria-label="Next service"
                            disabled={card === servicesData.length - 1}
                            onClick={() => strip.current && scrollToItem(strip.current, card + 1)}
                            className="flex size-12 cursor-pointer items-center justify-center bg-secondary text-white outline-none transition-colors hover:bg-primary hover:text-secondary focus-visible:ring-4 focus-visible:ring-primary disabled:cursor-default disabled:bg-border disabled:text-muted-foreground"
                        >
                            <ArrowRight className="size-5" aria-hidden="true" />
                        </button>
                </div>
            </div>
        </section>
    );
}
