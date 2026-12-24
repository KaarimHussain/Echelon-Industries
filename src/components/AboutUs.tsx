import AboutUsImage from "@/assets/imgs/AboutUsBackground.webp";
import EchIndusButton from "./Button";
import { Photo, Section } from "./Page";

const points = [
    { title: "Core Focus", text: "Fire safety, lifts, HVACR and automation." },
    { title: "Expert Delivery", text: "Design, supply, installation and maintenance by one team." },
    { title: "Consultative Approach", text: "We work with you from concept to commissioning." },
    { title: "Quality Commitment", text: "Equipment from established international manufacturers." },
    { title: "Experience", text: "More than 250 completed projects. In business since 2020." },
];

export default function AboutUs() {
    return (
        <Section title="Why Clients Choose Echelon Industries" tinted>
            <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
                <Photo src={AboutUsImage} alt="Pipework inside an industrial plant room" className="h-64 lg:h-full lg:max-h-[30rem]" />
                <div>
                    <dl className="border-t border-border">
                        {points.map((point) => (
                            <div key={point.title} className="grid gap-x-6 border-b border-border py-4 md:grid-cols-[13rem_1fr]">
                                <dt className="font-bold">{point.title}</dt>
                                <dd>{point.text}</dd>
                            </div>
                        ))}
                    </dl>
                    <EchIndusButton variant="plain" to="/about" text="Read About Our Company" className="mt-7" />
                </div>
            </div>
        </Section>
    );
}
