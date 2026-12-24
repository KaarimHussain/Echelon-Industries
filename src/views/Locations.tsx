import HeroImage from "@/assets/imgs/OurProjects/hero.webp";
import ContactUs from "@/components/ContactUs";
import Coverage from "@/components/Coverage";
import CustomHero from "@/components/CustomHero";
import Divider from "@/components/Divider";
import Seo from "@/components/Seo";
import { locations } from "@/data/Locations";
import { itemList } from "@/lib/seo";

const breadcrumbs = [{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }];

export default function LocationsPage() {
    return (
        <>
            <Seo
                title="Fire Fighting & Lift Services Across Pakistan | Echelon"
                description="We supply and install fire fighting systems, lifts and HVACR in Karachi, Lahore, Islamabad, Peshawar, Quetta and other cities in Pakistan."
                path="/locations"
                schemaType="CollectionPage"
                breadcrumbs={breadcrumbs}
                schema={[itemList("Cities served", locations.map(({ city, slug }) => ({ name: city, url: `/locations/${slug}` })))]}
            />
            <CustomHero
                title="Where we work"
                highlightWord="work"
                description="Based in Karachi, with completed projects in five cities and work across Pakistan."
                backgroundImage={HeroImage}
                breadcrumbs={breadcrumbs}
            />
            <Divider bottombox />
            <Coverage />
            <ContactUs />
        </>
    );
}
