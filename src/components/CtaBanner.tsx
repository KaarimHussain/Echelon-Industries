import { Phone } from "lucide-react";
import CtaImage from "@/assets/imgs/Innovation.webp";
import EchIndusButton from "./Button";
import { PhoneNumber } from "./Content";
import { ImageReveal, Reveal } from "./Motion";

interface CtaBannerProps {
    title?: string;
    text?: string;
}

/** Full-width green call to action with a photo cut in on the right. */
export default function CtaBanner({
    title = "Planning a fire safety or HVACR project?",
    text = "Tell us about the building and what you need. Our team will recommend the right system and prepare a quote.",
}: CtaBannerProps) {
    return (
        <section className="relative w-full overflow-clip bg-primary">
            <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[42%]">
                <ImageReveal src={CtaImage} alt="" className="h-60 w-full md:h-80 lg:h-full lg:[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]" />
            </div>
            <div className="container relative mx-auto page-gutter py-16 md:py-24">
                <Reveal className="lg:w-[54%]">
                    <h2 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-secondary md:text-6xl">{title}</h2>
                    <p className="mt-5 max-w-[52ch] text-lg font-medium leading-relaxed text-secondary">{text}</p>
                    <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                        <EchIndusButton variant="dark" />
                        <a href={`tel:${PhoneNumber.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 text-lg font-bold text-secondary underline-offset-8 hover:underline">
                            <Phone className="size-5" /> {PhoneNumber}
                        </a>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
