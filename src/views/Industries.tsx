import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import HeroImage from "@/assets/imgs/OurBrandsAndPartners/Hero.webp";
import ContactUs from "@/components/ContactUs";
import { PageHeader, Photo, Section } from "@/components/Page";
import Seo from "@/components/Seo";
import { industries, industryPhoto } from "@/data/Industries";
import { categoryPath } from "@/data/ProductCategories";
import { itemList } from "@/lib/seo";

const breadcrumbs = [{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }];

export default function IndustriesPage() {
    const { hash } = useLocation();

    // The home page links straight to one industry, such as /industries#hospitals.
    useEffect(() => {
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    }, [hash]);

    return (
        <>
            <Seo
                title="Industries We Serve in Pakistan | Echelon Industries"
                description="Fire fighting, lift and HVACR systems for factories, hospitals, malls, hotels, schools, warehouses, data centres and more across Pakistan."
                path="/industries"
                schemaType="CollectionPage"
                breadcrumbs={breadcrumbs}
                schema={[itemList("Industries served", industries.map(({ title, slug }) => ({ name: title, url: `/industries#${slug}` })))]}
            />
            <PageHeader
                title="Industries We Serve"
                text="Every building carries a different fire, lift and cooling risk. Find yours below."
                image={HeroImage}
                trail={breadcrumbs}
            />
            <Section title="Find Your Type of Building">
                <div className="grid gap-6 lg:grid-cols-2">
                    {industries.map(({ slug, title, imageAlt, text, systems }) => (
                        <article key={slug} id={slug} className="scroll-mt-4 border border-border bg-white p-4">
                            <Photo {...industryPhoto(slug)} sizes="(min-width: 1024px) 560px, 100vw" alt={imageAlt} className="aspect-[16/9]" />
                            <h3 className="mt-5 text-2xl">{title}</h3>
                            <p className="mt-2">{text}</p>
                            <p className="mt-4 font-bold">What we supply:</p>
                            <ul>
                                {systems.map((system) => <li key={system}><Link to={categoryPath(system)} className="text-link inline-block py-1">{system}</Link></li>)}
                            </ul>
                        </article>
                    ))}
                </div>
            </Section>
            <ContactUs />
        </>
    );
}
