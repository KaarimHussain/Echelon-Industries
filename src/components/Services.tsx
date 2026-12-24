import { Link } from "react-router-dom";
import { categoryPath } from "@/data/ProductCategories";
import { CallButton } from "./Button";
import { Photo, Section } from "./Page";
import FireImage from "@/assets/imgs/Services-Image-Card.webp";
import LiftImage from "@/assets/imgs/Services-Image-Card2.webp";
import InsulationImage from "@/assets/imgs/Services-Image-Card4.webp";
import PipeImage from "@/assets/imgs/Services-Image-Card5.webp";
import CopperImage from "@/assets/imgs/Services-Image-Card6.webp";
import ValveImage from "@/assets/imgs/Services-Image-Card7.webp";
import PumpImage from "@/assets/imgs/Services-Image-Card8.webp";

const services = [
    { title: "Fire Fighting", text: "Sprinklers, hydrants, fire pumps, alarms and extinguishers, designed to NFPA standards.", image: FireImage, link: "/products", linkText: "See fire fighting products" },
    { title: "Lifts and Elevators", text: "Passenger, freight and hospital lifts, supplied, installed and maintained.", image: LiftImage, link: categoryPath("Lifts and Elevators"), linkText: "See lifts" },
    { title: "Insulation", text: "Insulation for pipes, ducts and tanks that cuts energy loss and protects workers.", image: InsulationImage, link: "/contact", linkText: "Ask about insulation" },
    { title: "MS Pipes", text: "Mild steel pipe for fire, HVAC, plumbing and process lines, in a full range of sizes.", image: PipeImage, link: categoryPath("MS Pipes"), linkText: "See pipes" },
    { title: "Copper Tubes and Pipes", text: "Copper tube for HVAC, refrigeration, plumbing and gas lines.", image: CopperImage, link: "/contact", linkText: "Ask about copper pipes" },
    { title: "Valves", text: "Gate, globe, check, butterfly and ball valves for reliable flow control.", image: ValveImage, link: categoryPath("Valves"), linkText: "See valves" },
    { title: "Pumps and Motors", text: "Industrial pumps and electric motors, selected, installed and serviced.", image: PumpImage, link: categoryPath("Fire Pumps"), linkText: "See pumps" },
];

export default function Services() {
    return (
        <Section
            title="Fire Fighting, Lift and HVACR Services"
            intro="One team for design, supply, installation and maintenance, so your building has a single point of contact from drawing to handover."
        >
            <ul className="grid gap-6 lg:grid-cols-2">
                {services.map((service) => (
                    <li key={service.title} className="grid gap-5 border border-border bg-white p-4 sm:grid-cols-[11rem_1fr]">
                        <Photo src={service.image} alt="" className="h-48 sm:h-full sm:max-h-52" />
                        <div>
                            <h3 className="text-2xl">{service.title}</h3>
                            <p className="mt-2">{service.text}</p>
                            <Link to={service.link} className="text-link mt-3 inline-block py-1">{service.linkText}</Link>
                        </div>
                    </li>
                ))}
                <li className="flex flex-col items-start justify-center gap-4 border-4 border-double border-primary-deep bg-surface p-6">
                    <h3 className="text-2xl">Not sure what you need?</h3>
                    <p>Call us and describe your building. We will tell you what it needs.</p>
                    <CallButton />
                </li>
            </ul>
        </Section>
    );
}
