import HeroImage from "@/assets/imgs/OurProjects/hero.webp";
import ContactUs from "@/components/ContactUs";
import Coverage from "@/components/Coverage";
import { PageHeader, Section } from "@/components/Page";
import ProjectList from "@/components/ProjectList";
import ProjectTypes from "@/components/ProjectTypes";
import Seo from "@/components/Seo";
import { projects } from "@/data/Projects";
import { itemList } from "@/lib/seo";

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
            <PageHeader
                title="Our Completed Projects"
                text="Fire protection, lift, ducting and drainage projects for hospitals, malls, colleges and offices across Pakistan."
                image={HeroImage}
                trail={[{ name: "Home", path: "/" }, { name: "Our Projects", path: "/projects" }]}
            />
            <Section title="Our Key Projects"><ProjectList projects={projects} /></Section>
            <ProjectTypes />
            <Coverage />
            <ContactUs />
        </>
    );
}
