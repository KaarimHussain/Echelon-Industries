import ProjectTypes from "@/components/ProjectTypes";
import Seo from "@/components/Seo";
import Coverage from "@/components/Coverage";
import { projects } from "@/data/Projects";
import { itemList } from "@/lib/seo";
import ContactUs from "@/components/ContactUs";
import Divider from "@/components/Divider";
import CompanyProjects from "@/components/OurProjects/CompanyProjects";
import OurProjectsHero from "@/components/OurProjects/OurProjectsHero";

export default function OurProjects() {
    return (
        <>
            <Seo
                title="Fire Protection & Lift Projects in Pakistan | Echelon Industries"
                description="Completed fire protection, lift, ducting and drainage projects, including Dolmen Mall, Luckyone Mall and Aga Khan University Hospital."
                path="/projects"
                schemaType="CollectionPage"
                schema={[itemList("Completed projects", projects.map(({ title, image }) => ({ name: title, image })))]}
            />

            <OurProjectsHero />
            <Divider bottombox />
            <CompanyProjects />
            <ProjectTypes />
            <Coverage />
            <ContactUs />
        </>
    );
}
