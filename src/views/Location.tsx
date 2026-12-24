import { Link, useParams } from "react-router-dom";
import EchIndusButton, { CallButton } from "@/components/Button";
import ContactUs from "@/components/ContactUs";
import { PageHeader, Section } from "@/components/Page";
import ProjectList from "@/components/ProjectList";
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
    const breadcrumbs = [{ name: "Home", path: "/" }, { name: "Cities", path: "/locations" }, { name: city, path }];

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
            <PageHeader title={`Fire Fighting and Lifts in ${city}`} text={location.summary} image={image} imageAlt={imageAlt} trail={breadcrumbs}>
                <CallButton />
                <EchIndusButton variant="plain" />
            </PageHeader>
            <Section title={`Our Work in ${city}`} intro={intro}>
                <ul className="grid gap-4 md:grid-cols-2">
                    {services.map((service) => (
                        <li key={service.name} className="border border-border p-5">
                            <Link to={service.to} className="text-link inline-block py-1 text-xl">{service.name}</Link>
                            <p>{service.text}</p>
                        </li>
                    ))}
                </ul>
            </Section>
            <Section title={`Projects in ${city}`} tinted>
                <ProjectList projects={projects.filter((project) => project.city === city)} />
                <nav aria-label="Other cities" className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-2">
                    <span className="font-bold">Other cities:</span>
                    {locations.filter((item) => item.city !== city).map((item) => (
                        <Link key={item.slug} to={`/locations/${item.slug}`} className="text-link py-1">{item.city}</Link>
                    ))}
                </nav>
            </Section>
            <ContactUs />
        </>
    );
}
