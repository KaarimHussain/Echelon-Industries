import { useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import HeroImage from "@/assets/imgs/Products/Products-Hero.webp";
import AboutUs from "@/components/AboutUs";
import EchIndusButton, { CallButton } from "@/components/Button";
import { buttonClass } from "@/lib/button-class";
import ContactUs from "@/components/ContactUs";
import CtaBanner from "@/components/CtaBanner";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHeader, Photo, Section } from "@/components/Page";
import Seo from "@/components/Seo";
import Systems from "@/components/Systems";
import { categoryPath, productCategories, type ProductCategory } from "@/data/ProductCategories";
import { productsData } from "@/data/ProductListingData";
import { itemList } from "@/lib/seo";
import NotFound from "@/views/NotFound";

const productsIn = (category: ProductCategory) => productsData.filter((item) => item.category === category.name);

function CategoryPage({ category }: { category: ProductCategory }) {
    const [chosen, setChosen] = useState("");
    const products = productsIn(category);
    const breadcrumbs = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: category.label, path: `/products/${category.slug}` },
    ];

    const askAbout = (product: string) => {
        setChosen(product);
        document.getElementById("ask")?.scrollIntoView();
        document.getElementById("enquiry-name")?.focus({ preventScroll: true });
    };

    return (
        <>
            <Seo
                title={`${category.label} in Pakistan | Echelon Industries`}
                description={`${category.summary} Supplied across Pakistan. Request a quote.`}
                path={`/products/${category.slug}`}
                schemaType="CollectionPage"
                breadcrumbs={breadcrumbs}
                schema={[itemList(category.label, products.map(({ name, image }) => ({ name, image })))]}
            />
            <PageHeader title={category.label} text={category.summary} trail={breadcrumbs}>
                <CallButton />
            </PageHeader>
            <Section title={`${category.name}: All Products`} intro="Press “Ask for a price” under any product to write to us about it.">
                <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {products.map((product) => (
                        <li key={product.id} className="flex flex-col border border-border bg-white p-4">
                            <Photo src={product.image} alt={product.name} contain className="h-60" />
                            <h3 className="mt-4 text-2xl">{product.name}</h3>
                            <p className="mb-5 mt-2">{product.description}</p>
                            <button type="button" onClick={() => askAbout(product.name)} aria-label={`Ask for a price: ${product.name}`} className={buttonClass("plain", "mt-auto w-full")}>Ask for a price</button>
                        </li>
                    ))}
                </ul>
            </Section>
            <Section id="ask" title="Ask for a Price or a Datasheet" tinted>
                <div className="max-w-3xl border border-border bg-white p-5 md:p-8">
                    <EnquiryForm products={products.map(({ name }) => name)} product={chosen} onProductChange={setChosen} />
                </div>
            </Section>
            <Section title="Other Product Ranges">
                <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                    {productCategories.filter((item) => item !== category).map((item) => (
                        <li key={item.slug} className="border-b border-border py-2"><Link to={`/products/${item.slug}`} className="text-link inline-block py-1">{item.label}</Link></li>
                    ))}
                </ul>
            </Section>
            <CtaBanner title={`Need ${category.name === "MS Pipes" ? category.label : category.label.toLowerCase()} for a project?`} />
        </>
    );
}

export default function Products() {
    const { category: slug } = useParams();
    const [searchParams] = useSearchParams();
    const oldCategory = searchParams.get("category");

    // Links from before categories had their own pages, such as /products?category=Valves.
    if (!slug && oldCategory) return <Navigate to={categoryPath(oldCategory)} replace />;

    const category = productCategories.find((item) => item.slug === slug);
    if (slug && !category) return <NotFound />;
    if (category) return <CategoryPage key={category.slug} category={category} />;

    return (
        <>
            <Seo
                title="Fire Fighting, Lift & Pipe Products | Echelon Industries"
                description="Fire pumps, sprinklers, valves, extinguishers, alarms, fire doors, lifts, PPE and pipes, supplied across Pakistan. Browse 12 product ranges."
                path="/products"
                schemaType="CollectionPage"
                schema={[itemList("Product ranges", productCategories.map(({ label, slug: path }) => ({ name: label, url: `/products/${path}` })))]}
            />
            <PageHeader
                title="Fire, Lift and Pipe Products"
                text="Twelve product ranges for fire protection, lifts, safety gear and pipework, supplied across Pakistan."
                image={HeroImage}
                trail={[{ name: "Home", path: "/" }, { name: "Products", path: "/products" }]}
            >
                <CallButton />
                <EchIndusButton variant="plain" to="/projects" text="See Our Projects" />
            </PageHeader>
            <Section title="Choose a Product Range">
                <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {productCategories.map((item) => {
                        const range = productsIn(item);
                        return (
                            <li key={item.slug} className="flex flex-col border border-border bg-white p-4">
                                <Photo src={range[0].image} alt="" contain className="h-52" />
                                <h3 className="mt-4 text-2xl">{item.label}</h3>
                                <p className="mb-5 mt-2">{item.summary}</p>
                                <EchIndusButton variant="plain" to={`/products/${item.slug}`} text={`See ${range.length} Products`} className="mt-auto w-full" />
                            </li>
                        );
                    })}
                </ul>
            </Section>
            <AboutUs />
            <Systems />
            <ContactUs />
        </>
    );
}
