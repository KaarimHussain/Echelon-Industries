import HeroImage from "@/assets/imgs/Products/Products-Hero.webp";
import HeroShell, { Highlight } from "@/components/HeroShell";
import type { ProductCategory } from "@/data/ProductCategories";
import type { Crumb } from "@/lib/seo";

const secondaryAction = { text: "See Our Projects", to: "/projects" };

export default function ProductsHero({ category, breadcrumbs }: { category?: ProductCategory; breadcrumbs?: Crumb[] }) {
    if (category) {
        const words = category.label.split(" ");
        const last = words.pop();
        return (
            <HeroShell
                image={HeroImage}
                lines={[<>{words.join(" ")} <Highlight>{last}</Highlight></>]}
                description={category.summary}
                secondaryAction={secondaryAction}
                breadcrumbs={breadcrumbs}
            />
        );
    }

    return (
        <HeroShell
            image={HeroImage}
            lines={["Fire, lift and pipe", <Highlight>products</Highlight>]}
            description="Twelve product ranges for fire protection, lifts, safety gear and pipework, supplied across Pakistan."
            secondaryAction={secondaryAction}
        />
    );
}
