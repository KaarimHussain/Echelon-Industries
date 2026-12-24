import EchIndusButton from "@/components/Button";
import Seo from "@/components/Seo";

export default function NotFound() {
    return (
        <>
            <Seo title="Page not found | Echelon Industries" description="This page does not exist." path="/404" noindex />
            <section className="flex min-h-[80vh] w-full items-center bg-white pt-24">
                <div className="container mx-auto page-gutter">
                    <p className="text-8xl font-black tracking-tighter text-primary md:text-[10rem] md:leading-none">404</p>
                    <h1 className="mt-4 text-4xl font-bold tracking-tight text-secondary md:text-6xl">We couldn't find that page</h1>
                    <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-muted-foreground">The link may be old or mistyped. Browse our products, or tell us what you were looking for.</p>
                    <div className="mt-9 flex flex-wrap gap-4">
                        <EchIndusButton text="See Our Products" to="/products" />
                        <EchIndusButton variant="dark" text="Contact Us" to="/contact" />
                    </div>
                </div>
            </section>
        </>
    );
}
