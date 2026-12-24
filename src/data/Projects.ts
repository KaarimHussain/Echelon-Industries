export interface Project {
    title: string;
    image: string;
    product: string;
    /** Set only where the project name states the city. */
    city?: string;
    consultant?: string;
    contractor?: string;
    brand?: string;
}

export const projects: Project[] = [
    {
        title: "Dental Care Orthodontics, Karachi",
        city: "Karachi",
        image: "/OurProjects/Project-Dental-Care-Orthodontics.webp",
        product: "Vertical Transportation System",
        consultant: "MB Associates",
        brand: "ElevateX"
    },
    {
        title: "Nixor College",
        image: "/OurProjects/Project-Nixor-College.png",
        product: "Vertical Transportation System",
        contractor: "Principal Builders",
        brand: "ElevateX"
    },
    {
        title: "The Citizens Foundation Head Office",
        image: "/OurProjects/Project-Citizens-Foundation.png",
        product: "Vertical Transportation System",
        consultant: "MB Associates",
        brand: "ElevateX"
    },
    {
        title: "Fluid Technology International Vey",
        image: "/OurProjects/Project-Fluid-Technology.png",
        product: "Vertical Transportation System",
        brand: "ElevateX"
    },
    {
        title: "Office Complex Karachi",
        city: "Karachi",
        image: "/OurProjects/Project-Office-Complex-Karachi.png",
        product: "Ducting and Accessories"
    },
    {
        title: "Aga Khan University Hospital",
        image: "/OurProjects/Project-Aga-Khan-Hospital.webp",
        product: "Drainage Material",
        brand: "H3 Hammer"
    },
    {
        title: "Martin Dow, Quetta",
        city: "Quetta",
        image: "/OurProjects/Project-Martin-Dow.png",
        product: "Drainage Material",
        brand: "H3 Hammer"
    },
    {
        title: "Memon Medical Institute Hospital",
        image: "/OurProjects/Project-Memon-Medical.png",
        product: "Drainage Materials",
        brand: "H3 Hammer"
    },
    {
        title: "Administration Building Karachi",
        city: "Karachi",
        image: "/OurProjects/Administration Building Karachi.webp",
        product: "Fire Protection Material, Vertical Transportation System",
        consultant: "WASO",
        brand: "Lifeco-Uk, Volkslift"
    },
    {
        title: "Luckyone Mall, Karachi",
        city: "Karachi",
        image: "/OurProjects/Project-Luckyone-Mall.webp",
        product: "Fire Protection System",
        contractor: "Tungsten Bond",
        brand: "Lifeco-Uk"
    },
    {
        title: "Dolmen Mall, Karachi",
        city: "Karachi",
        image: "/OurProjects/Project-Dolmen-Mall.png",
        product: "Fire Protection System",
        contractor: "360 Engineering",
        brand: "Lifeco-Uk"
    },
    {
        title: "Pakistan Reinsurance Limited",
        image: "/OurProjects/Project-Pakistan-Reinsurance.png",
        product: "Fire Protection System",
        brand: "Lifeco-Uk"
    },
    {
        title: "Centre Point Tower BAHL",
        image: "/OurProjects/Project-Centre-Point-Tower.webp",
        product: "Fire Protection System",
        contractor: "Prime Engineering",
        brand: "Lifeco-Uk"
    },
    {
        title: "C5 Maakson, Gulberg Greens, Islamabad",
        city: "Islamabad",
        image: "/OurProjects/Project-C5-Maakson.png",
        product: "Vertical Transportation System",
        brand: "Volkslift"
    },
    {
        title: "Hayatabad Medical Complex, Peshawar",
        city: "Peshawar",
        image: "/OurProjects/Project-Hayatabad-Medical.webp",
        product: "Vertical Transportation System",
        brand: "Volkslift"
    },
    {
        title: "The Avenair, Lahore",
        city: "Lahore",
        image: "/OurProjects/Project-Avenair-Lahore.png",
        product: "Vertical Transportation System",
        brand: "Volkslift"
    }
];
