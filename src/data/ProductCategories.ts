export interface ProductCategory {
    /** Matches the category field in ProductListingData. */
    name: string;
    slug: string;
    /** Name used in page titles and headings. */
    label: string;
    summary: string;
}

export const productCategories: ProductCategory[] = [
    { name: "Fire Pumps", slug: "fire-pumps", label: "Fire Pumps", summary: "Split case, end suction, vertical turbine and custom fire pumps for buildings, plants and tank farms." },
    { name: "Automatic Sprinklers", slug: "automatic-sprinklers", label: "Automatic Fire Sprinklers", summary: "Pendent, upright, concealed and sidewall sprinklers, plus water spray nozzles and fittings." },
    { name: "Fire Cabinets & Fire Hoses", slug: "fire-cabinets-and-hoses", label: "Fire Cabinets & Hoses", summary: "Hose and hydrant cabinets, hose reels, racks and nozzles for fast first response." },
    { name: "Fire Extinguishers", slug: "fire-extinguishers", label: "Fire Extinguishers", summary: "Foam, dry powder, CO2, wet chemical and clean agent extinguishers for every class of fire." },
    { name: "Valves", slug: "valves", label: "Fire Fighting Valves", summary: "Gate, butterfly, check, hydrant, alarm and pressure relief valves for fire and water lines." },
    { name: "Fire Detection & Alarm System", slug: "fire-alarm-systems", label: "Fire Alarm Systems", summary: "Addressable and conventional fire alarm systems, smoke and LPG detectors, and test kits." },
    { name: "Fire Doors", slug: "fire-doors", label: "Fire Rated Doors", summary: "Fire rated doors that hold back flame, heat and smoke and keep escape routes safe." },
    { name: "Extinguishing System", slug: "fire-suppression-systems", label: "Fire Suppression Systems", summary: "HFC227ea, FK5112 and CO2 gas suppression for server rooms, control rooms and plant." },
    { name: "Foam System Equipment", slug: "foam-systems", label: "Foam Fire Fighting Systems", summary: "Bladder tanks, monitors, deluge valves and foam sprinklers for flammable liquid risks." },
    { name: "Lifts and Elevators", slug: "lifts-and-elevators", label: "Lifts & Elevators", summary: "Passenger, panoramic, hospital bed, home, car and freight lifts, plus escalators." },
    { name: "Personal Protective Equipment", slug: "personal-protective-equipment", label: "Personal Protective Equipment", summary: "Helmets, eyewear, turnout gear, harnesses, gloves and safety footwear for site teams." },
    { name: "MS Pipes", slug: "ms-pipes", label: "MS, GI & uPVC Pipes", summary: "MS, GI, uPVC and PPRC pipes and fittings for fire, HVAC, plumbing and drainage lines." },
];

export const categoryPath = (name: string) => {
    const category = productCategories.find((item) => item.name === name);
    return category ? `/products/${category.slug}` : "/products";
};
