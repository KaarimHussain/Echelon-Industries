import HeroImage from "@/assets/imgs/About/Hero-Bg.webp";
import StoryImage1 from "@/assets/imgs/About/AboutOurCompany1.webp";
import StoryImage2 from "@/assets/imgs/About/AboutOurCompany2.webp";
import OurCompanyEmployee from "@/components/AboutUs/OurCompanyEmployee";
import OurBrands from "@/components/Brands";
import EchIndusButton from "@/components/Button";
import ContactUs from "@/components/ContactUs";
import { PageHeader, Photo, Section } from "@/components/Page";
import Partners from "@/components/Partners";
import Seo from "@/components/Seo";
import Systems from "@/components/Systems";

const statements = [
    { title: "Our Mission", text: "To deliver reliable engineering that makes buildings safer and work better." },
    { title: "Our Vision", text: "To lead engineering in Pakistan through technology, integrity and sustainable growth." },
];

export default function AboutUs() {
    return (
        <>
            <Seo
                title="About Echelon Industries | Engineering Company in Karachi"
                description="Meet the Karachi team behind fire protection, lift and HVACR projects for hospitals, malls, factories and offices across Pakistan."
                path="/about"
                schemaType="AboutPage"
            />
            <PageHeader
                title="About Echelon Industries"
                text="A Karachi engineering company for fire protection, lifts, HVACR and industrial safety."
                image={HeroImage}
                trail={[{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }]}
            />
            <Section title="The Story Behind the Name">
                <div className="grid gap-10 lg:grid-cols-[3fr_2fr]">
                    <div className="max-w-[68ch] space-y-5">
                        <p className="text-xl leading-relaxed">Echelon Industries is a Karachi engineering company specialising in fire fighting systems, elevators, escalators and building services across Pakistan.</p>
                        <p>We manage each project from design and supply to installation, modernisation and maintenance, working with international manufacturers. Our work covers hospitals, hotels, residential towers, factories and government buildings.</p>
                        <p>Clients include Aga Khan University Hospital, Shaukat Khanum Hospital and Bahria Town.</p>
                        <div className="flex flex-wrap gap-4 pt-2">
                            <EchIndusButton variant="plain" to="/company-profile" text="Read Our Company Profile" />
                            <EchIndusButton variant="plain" to="/projects" text="See Our Projects" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
                        <Photo src={StoryImage1} alt="Industrial elevator system" className="aspect-[4/3]" />
                        <Photo src={StoryImage2} alt="Fire safety equipment" className="aspect-[4/3]" />
                    </div>
                </div>
            </Section>
            <Section title="Our Mission and Vision" tinted>
                <div className="grid gap-6 md:grid-cols-2">
                    {statements.map(({ title, text }) => (
                        <div key={title} className="border border-border border-t-8 border-t-primary-deep bg-white p-6">
                            <h3 className="text-2xl">{title}</h3>
                            <p className="mt-3 text-xl leading-relaxed">{text}</p>
                        </div>
                    ))}
                </div>
            </Section>
            <OurCompanyEmployee />
            <Partners />
            <OurBrands />
            <Systems />
            <ContactUs />
        </>
    );
}
