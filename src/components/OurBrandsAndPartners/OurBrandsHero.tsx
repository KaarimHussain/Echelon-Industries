import HeroImage from "@/assets/imgs/OurBrandsAndPartners/Hero.webp";
import HeroShell, { Highlight } from "@/components/HeroShell";

export default function OurBrandsHero() {
    return (
        <HeroShell
            image={HeroImage}
            lines={["Our brands", <>and <Highlight>partners</Highlight></>]}
            description="Lifeco, Volkslift, ElevateX, Tyco, Mueller and more: the manufacturers behind our fire, lift and piping systems."
        />
    );
}
