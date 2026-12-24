import { Link } from "react-router-dom";
import AboutUsImage from "@/assets/imgs/AboutUsBackground.webp";
import { ImageReveal, Reveal } from "@/components/Motion";

const points = [
    { title: "Core Focus", text: "Fire safety, lifts, HVACR and automation." },
    { title: "Expert Delivery", text: "Design, supply, installation and maintenance by one team." },
    { title: "Consultative Approach", text: "We work with you from concept to commissioning." },
    { title: "Quality Commitment", text: "Equipment from established international manufacturers." },
];

export default function AboutUs() {
    return (
        <section className="w-full bg-white py-20 md:py-28">
            <div className="container mx-auto grid page-gutter lg:grid-cols-12 lg:items-center">
                <ImageReveal
                    src={AboutUsImage}
                    alt="Pipework inside an industrial plant room"
                    className="h-72 md:h-[440px] lg:col-start-1 lg:col-end-9 lg:row-start-1 lg:h-[640px]"
                />
                <Reveal delay={0.25} className="relative z-10 mx-4 -mt-14 bg-secondary p-8 md:mx-10 md:p-12 lg:col-start-7 lg:col-end-13 lg:row-start-1 lg:mx-0 lg:mt-0">
                    <span className="absolute -top-2 left-0 h-2 w-1/3 bg-primary" />
                    <h2 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">Why clients choose Echelon Industries</h2>
                    <dl className="mt-8 divide-y divide-white/20 border-y border-white/20">
                        {points.map((point) => (
                            <div key={point.title} className="grid gap-1 py-4 md:grid-cols-[11rem_1fr] md:gap-6">
                                <dt className="font-bold text-primary">{point.title}</dt>
                                <dd className="leading-relaxed text-white">{point.text}</dd>
                            </div>
                        ))}
                    </dl>
                    <Link to="/about" className="mt-8 inline-block bg-primary px-7 py-3.5 font-bold text-secondary transition-colors duration-300 hover:bg-white hover:text-secondary active:translate-y-px">
                        About Our Company
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}
