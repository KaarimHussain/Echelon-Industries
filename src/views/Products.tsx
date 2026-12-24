import { useParams, useSearchParams, Navigate } from "react-router-dom";
import AboutUs from "@/components/AboutUs";
import ContactUs from "@/components/ContactUs";
import CtaBanner from "@/components/CtaBanner";
import Divider from "@/components/Divider";
import Innovation from "@/components/Innovation";
import ProductsHero from "@/components/Products/ProductsHero";
import ProductsListing from "@/components/Products/ProductsListing";
import Seo from "@/components/Seo";
import { categoryPath, productCategories } from "@/data/ProductCategories";
import { productsData } from "@/data/ProductListingData";
import { itemList } from "@/lib/seo";
import NotFound from "@/views/NotFound";

export default function Products() {
    const { category: slug } = useParams();
    const [searchParams] = useSearchParams();
    const oldCategory = searchParams.get("category");

    // Links from before categories had their own pages, such as /products?category=Valves.
    if (!slug && oldCategory) return <Navigate to={categoryPath(oldCategory)} replace />;

    const category = productCategories.find((item) => item.slug === slug);
    if (slug && !category) return <NotFound />;

    if (category) {
        const breadcrumbs = [
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: category.label, path: `/products/${category.slug}` },
        ];
        return (
            <>
                <Seo
                    title={`${category.label} in Pakistan | Echelon Industries`}
                    description={`${category.summary} Supplied across Pakistan. Request a quote.`}
                    path={`/products/${category.slug}`}
                    schemaType="CollectionPage"
                    breadcrumbs={breadcrumbs}
                    schema={[itemList(category.label, productsData.filter((item) => item.category === category.name).map(({ name, image }) => ({ name, image })))]}
                />
                <ProductsHero category={category} breadcrumbs={breadcrumbs} />
                <Divider />
                <ProductsListing category={category} />
                <CtaBanner title={`Need ${category.name === "MS Pipes" ? category.label : category.label.toLowerCase()} for a project?`} />
            </>
        );
    }

    return (
        <>
            <Seo
                title="Fire Fighting, Lift & Pipe Products | Echelon Industries"
                description="Fire pumps, sprinklers, valves, extinguishers, alarms, fire doors, lifts, PPE and pipes, supplied across Pakistan. Browse 12 product ranges."
                path="/products"
                schemaType="CollectionPage"
                schema={[itemList("Product ranges", productCategories.map(({ label, slug: path }) => ({ name: label, url: `/products/${path}` })))]}
            />
            <ProductsHero />
            <Divider />
            <ProductsListing />
            <Divider onStart bottombox variant />
            <AboutUs />
            <Innovation />
            <ContactUs />
        </>
    );
}
