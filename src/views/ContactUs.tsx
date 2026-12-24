import HeroImage from "@/assets/imgs/Contact/Hero.webp";
import OurBrands from "@/components/Brands";
import { CallButton } from "@/components/Button";
import ContactUs from "@/components/ContactUs";
import { PageHeader } from "@/components/Page";
import Partners from "@/components/Partners";
import Seo from "@/components/Seo";

export default function ContactUsPage() {
    return (
        <>
            <Seo
                title="Contact Echelon Industries | Fire & Lift Quotes in Karachi"
                description="Call +92 21 358 01075 or visit our office in DHA Phase II Ext, Karachi. Request a quote for fire fighting, lifts, HVACR or pipework."
                path="/contact"
                schemaType="ContactPage"
            />
            <PageHeader
                title="Get in Touch With Us"
                text="Ask a question or request a quote for fire fighting, lifts, HVACR or pipework anywhere in Pakistan."
                image={HeroImage}
                trail={[{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact" }]}
            >
                <CallButton />
            </PageHeader>
            <ContactUs />
            <Partners />
            <OurBrands />
        </>
    );
}
