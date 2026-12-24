import HeroImage from "@/assets/imgs/About/Hero-Bg.webp";
import HeroShell, { Highlight } from "@/components/HeroShell";
import type { Crumb } from "@/lib/seo";

interface CustomHeroProps {
    title: string;
    /** Word that gets the green underline. Added to the end when the title does not contain it. */
    highlightWord: string;
    description: string;
    backgroundImage?: string;
    showButton?: boolean;
    breadcrumbs?: Crumb[];
}

export default function CustomHero({
    title,
    highlightWord,
    description,
    backgroundImage = HeroImage,
    showButton = true,
    breadcrumbs,
}: CustomHeroProps) {
    const [before, after = ""] = title.split(highlightWord);

    return (
        <HeroShell
            image={backgroundImage}
            lines={[<>{before.trimEnd()} <Highlight>{highlightWord}</Highlight>{after}</>]}
            description={description}
            showButtons={showButton}
            breadcrumbs={breadcrumbs}
        />
    );
}
