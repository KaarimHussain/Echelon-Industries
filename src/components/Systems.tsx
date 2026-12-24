import { Link } from "react-router-dom";
import { categoryPath } from "@/data/ProductCategories";
import { Section } from "./Page";

const systems = [
    { title: "Fire Fighting Systems", text: "Hydrants, detection, sprinklers, pumps and suppression that work as one system and meet international safety standards. We install and maintain them.", link: "/products", linkText: "See products" },
    { title: "Lifts and Elevators", text: "Passenger, panoramic and freight lifts for new and existing buildings.", link: categoryPath("Lifts and Elevators"), linkText: "See lifts" },
    { title: "HVACR Systems", text: "Efficient cooling, heating and refrigeration that holds temperature, improves air quality and lowers running costs.", link: "/contact", linkText: "Ask about HVACR" },
    { title: "Drainage Systems", text: "Drainage material that keeps water moving and floors dry.", link: categoryPath("MS Pipes"), linkText: "See pipes" },
    { title: "Industrial Automation", text: "Controls that keep production steady, cut downtime and reduce risk on the floor.", link: "/contact", linkText: "Ask about automation" },
];

/** The systems we deliver, as a plain two-column list. */
export default function Systems() {
    return (
        <Section title="Building Systems, Delivered From Start to Finish">
            <dl className="border border-border">
                {systems.map((system) => (
                    <div key={system.title} className="grid gap-x-8 gap-y-2 border-b border-border p-5 last:border-b-0 even:bg-surface md:grid-cols-[17rem_1fr]">
                        <dt className="font-serif text-xl font-bold text-secondary">{system.title}</dt>
                        <dd>{system.text}<br /><Link to={system.link} className="text-link inline-block py-1.5">{system.linkText}</Link></dd>
                    </div>
                ))}
            </dl>
        </Section>
    );
}
