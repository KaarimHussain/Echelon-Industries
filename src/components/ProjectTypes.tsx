import { Link } from "react-router-dom";
import { categoryPath } from "@/data/ProductCategories";
import EchIndusButton from "./Button";
import { Photo, Section } from "./Page";

interface ProjectType {
    title: string;
    image: string;
    imageAlt: string;
    text: string;
    buildings: string[];
    /** Link text, and the name of the range in ProductCategories. */
    systems: [label: string, category: string][];
    /** Finished projects of this type, from src/data/Projects.ts. */
    completed: string[];
    action: string;
}

const residential: ProjectType = {
    title: "Residential",
    image: "/OurProjects/Project-Avenair-Lahore.png",
    imageAlt: "The Avenair apartment building in Lahore, fitted with Volkslift lifts",
    text: "Quiet lifts, early fire warning and reliable pipework for the places people live.",
    buildings: ["Apartment buildings", "Houses and villas", "Housing schemes"],
    systems: [
        ["Home and passenger lifts", "Lifts and Elevators"],
        ["Fire alarms", "Fire Detection & Alarm System"],
        ["Fire extinguishers", "Fire Extinguishers"],
        ["Water and drainage pipes", "MS Pipes"],
    ],
    completed: ["The Avenair, Lahore"],
    action: "Plan a residential project",
};

const commercial: ProjectType = {
    title: "Commercial",
    image: "/OurProjects/Project-Dolmen-Mall.png",
    imageAlt: "Dolmen Mall and its towers in Karachi, supplied with fire protection systems",
    text: "Complete fire protection, lifts and ducting for buildings that stay open to the public.",
    buildings: ["Shopping malls", "Offices and towers", "Banks and head offices"],
    systems: [
        ["Sprinklers", "Automatic Sprinklers"],
        ["Fire pumps", "Fire Pumps"],
        ["Fire alarms", "Fire Detection & Alarm System"],
        ["Passenger and freight lifts", "Lifts and Elevators"],
    ],
    completed: ["Dolmen Mall, Karachi", "Luckyone Mall, Karachi", "Centre Point Tower BAHL", "C5 Maakson, Islamabad"],
    action: "Plan a commercial project",
};

/** The two kinds of building project we take on, side by side. */
export default function ProjectTypes() {
    return (
        <Section title="Residential and Commercial Projects" intro="We work on homes and apartment buildings, and on offices, malls and other public buildings." tinted>
            <div className="grid gap-8 lg:grid-cols-2">
                {[residential, commercial].map((type) => (
                    <article key={type.title} className="flex flex-col border border-border bg-white">
                        <h3 className="bg-secondary px-5 py-4 text-2xl text-white">{type.title}</h3>
                        <div className="flex grow flex-col p-5">
                            <Photo src={type.image} alt={type.imageAlt} className="aspect-[16/10]" />
                            <p className="mt-5">{type.text}</p>
                            <div className="mt-5 grid gap-6 sm:grid-cols-2">
                                <div>
                                    <h4 className="font-bold">Buildings</h4>
                                    <ul className="mt-1 list-disc pl-6">{type.buildings.map((building) => <li key={building}>{building}</li>)}</ul>
                                </div>
                                <div>
                                    <h4 className="font-bold">What we install</h4>
                                    <ul className="mt-1">{type.systems.map(([label, category]) => <li key={label} className="py-1"><Link to={categoryPath(category)} className="text-link">{label}</Link></li>)}</ul>
                                </div>
                            </div>
                            <h4 className="mt-5 font-bold">Completed projects</h4>
                            <ul className="mt-1 list-disc pl-6">{type.completed.map((project) => <li key={project}>{project}</li>)}</ul>
                            <div className="mt-auto pt-6"><EchIndusButton text={type.action} /></div>
                        </div>
                    </article>
                ))}
            </div>
        </Section>
    );
}
