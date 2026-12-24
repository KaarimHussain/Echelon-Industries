import {
    Building2, Factory, Fuel, GraduationCap, Hospital, Hotel, House, Landmark, Pill, Server, ShoppingBag, Snowflake, type LucideIcon,
} from "lucide-react";

const photoFiles = import.meta.glob<string>("@/assets/imgs/Industries/photos/*.webp", { eager: true, import: "default" });
const photoFile = (slug: string, width: number) => photoFiles[`/src/assets/imgs/Industries/photos/${slug}-${width}.webp`];

/** Each photo is saved as <slug>-640.webp and <slug>-1024.webp, and the browser takes the smallest that fits. */
export const industryPhoto = (slug: string) => ({
    src: photoFile(slug, 1024),
    srcSet: `${photoFile(slug, 640)} 640w, ${photoFile(slug, 1024)} 1024w`,
});

export interface Industry {
    slug: string;
    title: string;
    icon: LucideIcon;
    imageAlt: string;
    text: string;
    /** Names from ProductCategories. */
    systems: string[];
}

export const industries: Industry[] = [
    {
        slug: "factories-textile-mills",
        title: "Factories & Textile Mills",
        icon: Factory,
        imageAlt: "Automated production line inside a factory",
        text: "Hydrant networks, sprinklers and fire pumps sized for production halls, plus freight lifts and process pipework.",
        systems: ["Fire Pumps", "Automatic Sprinklers", "Valves"],
    },
    {
        slug: "commercial-buildings",
        title: "Commercial Buildings",
        icon: Building2,
        imageAlt: "Glass office towers seen from street level",
        text: "Fire alarms, sprinklers, passenger lifts and HVAC ducting for offices, banks and mixed-use towers.",
        systems: ["Fire Detection & Alarm System", "Automatic Sprinklers", "Lifts and Elevators"],
    },
    {
        slug: "hospitals",
        title: "Hospitals & Clinics",
        icon: Hospital,
        imageAlt: "Red brick hospital entrance",
        text: "Bed lifts, fire detection and drainage material for buildings where patients cannot be moved quickly.",
        systems: ["Lifts and Elevators", "Fire Detection & Alarm System", "Fire Doors"],
    },
    {
        slug: "shopping-malls",
        title: "Shopping Malls",
        icon: ShoppingBag,
        imageAlt: "Entrance of Luckyone Mall in Karachi",
        text: "Fire protection for crowded public floors, with escalators and panoramic lifts to keep visitors moving.",
        systems: ["Automatic Sprinklers", "Fire Cabinets & Fire Hoses", "Lifts and Elevators"],
    },
    {
        slug: "residential-towers",
        title: "Residential Towers",
        icon: House,
        imageAlt: "The Avenair apartment building in Lahore",
        text: "Passenger and car lifts, hose reels and fire doors for apartments and housing schemes.",
        systems: ["Lifts and Elevators", "Fire Cabinets & Fire Hoses", "Fire Doors"],
    },
    {
        slug: "hotels-restaurants",
        title: "Hotels & Restaurants",
        icon: Hotel,
        imageAlt: "Panoramic lift in a multi-storey atrium",
        text: "Concealed sprinklers for guest areas, wet chemical extinguishers for kitchens, and quiet guest lifts.",
        systems: ["Automatic Sprinklers", "Fire Extinguishers", "Lifts and Elevators"],
    },
    {
        slug: "schools-universities",
        title: "Schools & Universities",
        icon: GraduationCap,
        imageAlt: "Nixor College building",
        text: "Fire alarms, extinguishers and lifts that keep campuses safe and accessible.",
        systems: ["Fire Detection & Alarm System", "Fire Extinguishers", "Lifts and Elevators"],
    },
    {
        slug: "pharmaceutical-plants",
        title: "Pharmaceutical Plants",
        icon: Pill,
        imageAlt: "Martin Dow pharmaceutical facility",
        text: "Clean agent suppression, drainage material and HVACR for production and storage areas.",
        systems: ["Extinguishing System", "MS Pipes", "Personal Protective Equipment"],
    },
    {
        slug: "warehouses-cold-storage",
        title: "Warehouses & Cold Storage",
        icon: Snowflake,
        imageAlt: "Rooftop chillers on a large building at dusk",
        text: "Sprinklers and hydrants for high storage, with refrigeration, copper pipe and insulation for cold rooms.",
        systems: ["Automatic Sprinklers", "Fire Pumps", "MS Pipes"],
    },
    {
        slug: "government-buildings",
        title: "Government Buildings",
        icon: Landmark,
        imageAlt: "Pakistan Reinsurance office tower",
        text: "Fire protection and lift upgrades for public offices, from supply through to installation and maintenance.",
        systems: ["Fire Detection & Alarm System", "Fire Doors", "Lifts and Elevators"],
    },
    {
        slug: "oil-gas-fuel-storage",
        title: "Oil, Gas & Fuel Storage",
        icon: Fuel,
        imageAlt: "Dense pipework inside a process plant",
        text: "Foam systems, monitors, deluge valves and protective gear for flammable liquid risks.",
        systems: ["Foam System Equipment", "Valves", "Personal Protective Equipment"],
    },
    {
        slug: "data-centres-telecom",
        title: "Data Centres & Telecom",
        icon: Server,
        imageAlt: "Engineer walking between rows of plant equipment",
        text: "Gas suppression that leaves no residue on equipment, early detection and precise cooling.",
        systems: ["Extinguishing System", "Fire Detection & Alarm System", "Fire Extinguishers"],
    },
];
