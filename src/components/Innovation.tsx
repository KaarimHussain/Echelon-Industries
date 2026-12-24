import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ImageReveal, Reveal } from "@/components/Motion";
import InnovationCard1 from "@/assets/imgs/Innovation.webp"
import InnovationCard2 from "@/assets/imgs/Innovation1.webp"
import InnovationCard3 from "@/assets/imgs/HVACProject.webp"

const InnovationCards = [
    {
        title: "Fire Fighting Systems",
        description: "Detection, sprinklers, pumps and suppression that work as one system and meet international safety standards.",
        image: InnovationCard1,
    },
    {
        title: "Industrial Automation",
        description: "Controls that keep production steady, cut downtime and reduce risk on the floor.",
        image: InnovationCard2,
    },
    {
        title: "HVACR Engineering",
        description: "Efficient cooling and refrigeration that improves air quality and lowers running costs.",
        image: InnovationCard3,
    },
];

const [leadCard, ...supportingCards] = InnovationCards;

function LearnMore() {
    return (
        <Link to="/products" className="mt-5 group inline-flex items-center gap-2 border-b-2 border-primary pb-1 text-base font-semibold text-primary-deep transition-colors hover:text-secondary md:text-lg">
            See Products <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1.5" />
        </Link>
    );
}

export default function Innovation() {
    return (
        <section className="w-full bg-white pb-20 pt-4 md:pb-32 md:pt-8">
            <div className="container mx-auto page-gutter">
                <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <p className="mb-3 text-lg font-semibold text-primary-deep">Solutions</p>
                        <h2 className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-tight text-secondary md:text-6xl">
                            Fire, automation and HVACR engineering
                        </h2>
                    </div>
                    <Link to="/products" className="shrink-0 self-start md:self-auto group inline-flex items-center gap-2 border-b-2 border-primary pb-1 text-base font-semibold text-primary-deep transition-colors hover:text-secondary md:text-lg">
                        See Our Products <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>
                </Reveal>

                <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
                    <article className="lg:col-span-6">
                        <ImageReveal src={leadCard.image} alt={leadCard.title} className="h-80 md:h-[520px]" />
                        <Reveal>
                            <h3 className="mt-7 text-3xl font-bold tracking-tight text-secondary">{leadCard.title}</h3>
                            <p className="mt-3 max-w-[60ch] leading-relaxed text-muted-foreground">{leadCard.description}</p>
                            <LearnMore />
                        </Reveal>
                    </article>
                    <div className="grid content-between gap-12 lg:col-span-6">
                        {supportingCards.map((card, index) => (
                            <article key={card.title} className="grid gap-6 md:grid-cols-2 md:gap-8">
                                <ImageReveal src={card.image} alt={card.title} delay={0.1 * (index + 1)} className="h-72 md:h-full md:min-h-80" />
                                <Reveal className="self-center">
                                    <h3 className="text-2xl font-bold tracking-tight text-secondary">{card.title}</h3>
                                    <p className="mt-3 leading-relaxed text-muted-foreground">{card.description}</p>
                                    <LearnMore />
                                </Reveal>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
