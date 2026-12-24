import Seo from "@/components/Seo";
import CustomHero from "@/components/CustomHero";
import ContactHero from "@/assets/imgs/Contact/Hero.webp";
import Partners from "@/components/Partners";
import ContactUs from "@/components/ContactUs";
import OurBrands from "@/components/Brands";
import Divider from "@/components/Divider";

export default function ContactUsPage() {
    return (
        <>
            <Seo
                title="Contact Echelon Industries | Fire & Lift Quotes in Karachi"
                description="Call +92 21 358 01075 or visit our office in DHA Phase II Ext, Karachi. Request a quote for fire fighting, lifts, HVACR or pipework."
                path="/contact"
                schemaType="ContactPage"
            />

            <CustomHero
                title="Get In Touch With"
                highlightWord="Us"
                description="Ask a question or request a quote for fire fighting, lifts, HVACR or pipework anywhere in Pakistan."
                backgroundImage={ContactHero}
                showButton={false}
            />
            <Divider />
            <Partners />
            <OurBrands />
            <ContactUs />
        </>
    );
}
