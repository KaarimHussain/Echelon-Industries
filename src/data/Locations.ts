export interface Location {
    city: string;
    slug: string;
    province: string;
    /** Short line for cards and page descriptions. */
    summary: string;
    intro: string;
    image: string;
    imageAlt: string;
}

/** Cities with completed projects. Each one has its own page. */
export const locations: Location[] = [
    {
        city: "Karachi",
        slug: "karachi",
        province: "Sindh",
        summary: "Our head office, and projects from Luckyone Mall to Dolmen Mall.",
        intro: "Karachi is our home base. From our office in DHA Phase II Extension we have supplied fire protection for Luckyone Mall and Dolmen Mall, lifts for Dental Care Orthodontics, and ducting for a city office complex.",
        image: "/OurProjects/Project-Dolmen-Mall.png",
        imageAlt: "Dolmen Mall and the surrounding towers in Karachi",
    },
    {
        city: "Lahore",
        slug: "lahore",
        province: "Punjab",
        summary: "Volkslift lifts at The Avenair apartments.",
        intro: "In Lahore we supplied the Volkslift vertical transportation system for The Avenair. We quote fire fighting, lift and HVACR work for apartments, offices, hospitals and factories across the city.",
        image: "/OurProjects/Project-Avenair-Lahore.png",
        imageAlt: "The Avenair apartment building in Lahore",
    },
    {
        city: "Islamabad",
        slug: "islamabad",
        province: "Islamabad Capital Territory",
        summary: "Volkslift lifts at C5 Maakson, Gulberg Greens.",
        intro: "In Islamabad we supplied the Volkslift vertical transportation system for C5 Maakson in Gulberg Greens. We also take on fire fighting, lift and HVACR projects in neighbouring Rawalpindi.",
        image: "/OurProjects/Project-C5-Maakson.png",
        imageAlt: "C5 Maakson office tower in Gulberg Greens, Islamabad",
    },
    {
        city: "Peshawar",
        slug: "peshawar",
        province: "Khyber Pakhtunkhwa",
        summary: "Volkslift lifts at Hayatabad Medical Complex.",
        intro: "In Peshawar we supplied the Volkslift vertical transportation system for Hayatabad Medical Complex. We quote hospital lifts, fire fighting systems and pipework for sites across the city.",
        image: "/OurProjects/Project-Hayatabad-Medical.webp",
        imageAlt: "Entrance of a medical building in Hayatabad, Peshawar",
    },
    {
        city: "Quetta",
        slug: "quetta",
        province: "Balochistan",
        summary: "H3 Hammer drainage material for Martin Dow.",
        intro: "In Quetta we supplied H3 Hammer drainage material for Martin Dow. We quote drainage, pipework, fire fighting and lift projects for factories and buildings across the city.",
        image: "/OurProjects/Project-Martin-Dow.png",
        imageAlt: "Martin Dow facility in Quetta",
    },
];

/** Served on request. They get no page of their own until there is a project to show. */
export const otherCities = ["Rawalpindi", "Faisalabad", "Multan", "Hyderabad", "Sialkot", "Gujranwala", "Sargodha", "Bahawalpur", "Sukkur"];

export const allCities = [...locations.map((item) => item.city), ...otherCities];
