import HeroImage from "@/assets/imgs/OurProjects/hero.webp";
import HeroShell, { Highlight } from "@/components/HeroShell";

export default function OurProjectsHero() {
    return (
        <HeroShell
            image={HeroImage}
            lines={["Delivering excellence", <>across <Highlight>every</Highlight></>, "project"]}
            description="Fire protection, lift, ducting and drainage projects for hospitals, malls, colleges and offices across Pakistan."
        />
    );
}
