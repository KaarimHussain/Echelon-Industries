import HeroImage from "@/assets/imgs/OurBrandsAndPartners/Hero.webp";
import OurBrands from "@/components/Brands";
import ContactUs from "@/components/ContactUs";
import { PageHeader } from "@/components/Page";
import Partners from "@/components/Partners";
import Seo from "@/components/Seo";
import Systems from "@/components/Systems";

export default function OurBrandsAndPartners() {
    return (
        <>
            <Seo
                title="Fire, Lift & Piping Brands We Supply | Echelon Industries"
                description="Lifeco, Volkslift, ElevateX, Tyco, Mueller and other manufacturers we supply for fire protection, lift and piping projects in Pakistan."
                path="/brands"
            />
            <PageHeader
                title="Our Brands and Partners"
                text="Lifeco, Volkslift, ElevateX, Tyco, Mueller and more: the manufacturers behind our fire, lift and piping systems."
                image={HeroImage}
                trail={[{ name: "Home", path: "/" }, { name: "Brands and Partners", path: "/brands" }]}
            />
            <OurBrands />
            <Partners />
            <Systems />
            <ContactUs />
        </>
    );
}
