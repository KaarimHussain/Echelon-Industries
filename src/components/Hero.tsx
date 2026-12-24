import HeroShell, { Highlight } from "./HeroShell";
import HeroBg from "@/assets/imgs/hero-background.webp";

export default function Hero() {
    return (
        <HeroShell
            tall
            image={HeroBg}
            video="https://cdn.echelonindustries.net/cdn/videos/c6b81233db5a9405_1775695564.mp4"
            lines={["Complete solution", <>of <Highlight>fire fighting</Highlight></>, "systems"]}
            description="Fire fighting systems, lifts, HVACR and pipework, supplied and installed for buildings and factories across Pakistan."
        />
    );
}
