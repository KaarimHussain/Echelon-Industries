import HeroImage from "@/assets/imgs/About/Hero-Bg.webp";
import HeroShell, { Highlight } from "@/components/HeroShell";

export default function AboutHero() {
    return (
        <HeroShell
            image={HeroImage}
            lines={["Engineering the", <>future <Highlight>with</Highlight></>, "purpose"]}
            description="A Karachi engineering company for fire protection, lifts, HVACR and industrial safety."
        />
    );
}
