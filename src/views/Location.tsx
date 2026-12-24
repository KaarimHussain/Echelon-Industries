import { ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import HeroImage from "@/assets/imgs/OurProjects/hero.webp";
import ContactUs from "@/components/ContactUs";
import CustomHero from "@/components/CustomHero";
import Divider from "@/components/Divider";
import { ImageReveal, Reveal } from "@/components/Motion";
import Seo from "@/components/Seo";
import { locations } from "@/data/Locations";
import { categoryPath } from "@/data/ProductCategories";
import { projects } from "@/data/Projects";
import { publisherRef } from "@/lib/seo";
import NotFound from "@/views/NotFound";

const services = [
    { name: "Fire fighting systems", text: "Pumps, sprinklers, hydrants and valves", to: categoryPath("Fire Pumps") },
    { name: "Fire alarm systems", text: "Addressable and conventional panels", to: categoryPath("Fire Detection & Alarm System") },
    { name: "Lifts and elevators", text: "Passenger, bed, car and freight lifts", to: categoryPath("Lifts and Elevators") },
    { name: "Pipes and drainage", text: "MS, GI, uPVC and PPRC pipework", to: categoryPath("MS Pipes") },
];

export default function LocationPage() {
    const { city: slug } = useParams();
    const location = locations.find((item) => item.slug === slug);
    if (!location) return <NotFound />;

    const { city, province, intro, image, imageAlt } = location;
    const path = `/locations/${slug}`;
    const cityProjects = projects.filter((project) => project.city === city);
    const breadcrumbs = [{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }, { name: city, path }];

    return (
        <>
            <Seo
                title={`Fire Fighting & Lifts in ${city} | Echelon Industries`}
                description={`Fire fighting systems, lifts, HVACR and pipework in ${city}. ${location.summary} Request a quote.`}
                path={path}
                image={image}
                breadcrumbs={breadcrumbs}
                schema={[{
                    "@type": "Service",
                    name: `Fire fighting, lift and HVACR services in ${city}`,
                    provider: publisherRef,
                    areaServed: { "@type": "City", name: city, containedInPlace: { "@type": "AdministrativeArea", name: province } },
                }]}
            />
            <CustomHero
                title={`Fire fighting and lifts in ${city}`}
                highlightWord={city}
                description={location.summary}
                backgroundImage={HeroImage}
                breadcrumbs={breadcrumbs}
            />
            <Divider bottombox />

            <section className="w-full bg-white py-20 md:py-28">
                <div className="container mx-auto grid gap-12 page-gutter lg:grid-cols-12">
                    <ImageReveal src={image} alt={imageAlt} className="h-72 md:h-[480px] lg:col-span-6" />
                    <Reveal className="lg:col-span-6 lg:self-center">
                        <h2 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-secondary md:text-5xl">Our work in {city}</h2>
                        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{intro}</p>
                        <ul className="mt-8 border-t border-border">
                            {services.map((service) => (
                                <li key={service.name} className="border-b border-border">
                                    <Link to={service.to} className="group flex items-center justify-between gap-4 py-4 text-secondary transition-colors hover:text-primary-deep">
                                        <span><span className="block text-lg font-bold">{service.name}</span><span className="text-muted-foreground">{service.text}</span></span>
                                        <ArrowRight className="size-5 shrink-0 text-primary-deep transition-[translate] duration-300 group-hover:translate-x-1" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </section>

            <section className="w-full bg-surface py-20 md:py-28">
                <div className="container mx-auto page-gutter">
                    <h2 className="mb-12 text-4xl font-bold tracking-tight text-secondary md:text-5xl">Projects in {city}</h2>
                    <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                        {cityProjects.map((project) => (
                            <article key={project.title}>
                                <ImageReveal src={project.image} alt={`${project.title}: ${project.product.toLowerCase()}`} className="aspect-[4/3]" />
                                <h3 className="mt-5 text-2xl font-bold leading-tight text-secondary">{project.title}</h3>
                                <p className="mt-2 text-muted-foreground">{project.product}{project.brand && ` by ${project.brand}`}</p>
                            </article>
                        ))}
                    </div>
                    <nav aria-label="Other cities" className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-8 text-lg">
                        <span className="font-bold text-secondary">Other cities</span>
                        {locations.filter((item) => item.city !== city).map((item) => (
                            <Link key={item.slug} to={`/locations/${item.slug}`} className="font-semibold text-primary-deep underline decoration-primary decoration-2 underline-offset-4 hover:text-secondary">{item.city}</Link>
                        ))}
                    </nav>
                </div>
            </section>
            <ContactUs />
        </>
    );
}
