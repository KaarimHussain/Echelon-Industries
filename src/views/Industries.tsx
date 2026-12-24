import { Link } from "react-router-dom";
import HeroImage from "@/assets/imgs/OurBrandsAndPartners/Hero.webp";
import ContactUs from "@/components/ContactUs";
import CustomHero from "@/components/CustomHero";
import Divider from "@/components/Divider";
import { ImageReveal, Reveal } from "@/components/Motion";
import Seo from "@/components/Seo";
import { industries, industryPhoto } from "@/data/Industries";
import { categoryPath } from "@/data/ProductCategories";
import { itemList } from "@/lib/seo";

const breadcrumbs = [{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }];

export default function IndustriesPage() {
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
            <CustomHero
                title="Industries we serve"
                highlightWord="serve"
                description="Every building carries a different fire, lift and cooling risk. Find yours below."
                backgroundImage={HeroImage}
                breadcrumbs={breadcrumbs}
            />
            <Divider bottombox />
            <section className="w-full bg-white py-20 md:py-28">
                <div className="container mx-auto page-gutter">
                    <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
                        {industries.map(({ slug, title, imageAlt, text, systems }, index) => (
                            <article key={slug} id={slug} className="scroll-mt-28">
                                <ImageReveal {...industryPhoto(slug)} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" alt={imageAlt} delay={(index % 3) * 0.1} className="aspect-[4/3]" />
                                <Reveal>
                                    <h2 className="mt-6 text-2xl font-bold tracking-tight text-secondary md:text-3xl">{title}</h2>
                                    <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
                                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                                        {systems.map((system) => (
                                            <li key={system}>
                                                <Link to={categoryPath(system)} className="font-semibold text-primary-deep underline decoration-primary decoration-2 underline-offset-4 hover:text-secondary">{system}</Link>
                                            </li>
                                        ))}
                                    </ul>
                                </Reveal>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            <ContactUs />
        </>
    );
}
