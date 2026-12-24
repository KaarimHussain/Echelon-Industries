import Seo from "@/components/Seo";
import OurBrands from "@/components/Brands";
import ContactUs from "@/components/ContactUs";
import Divider from "@/components/Divider";
import Innovation from "@/components/Innovation";
import OurBrandsHero from "@/components/OurBrandsAndPartners/OurBrandsHero";
import Partners from "@/components/Partners";

export default function OurBrandsAndPartners() {
    return (
        <>
            <Seo
                title="Fire, Lift & Piping Brands We Supply | Echelon Industries"
                description="Lifeco, Volkslift, ElevateX, Tyco, Mueller and other manufacturers we supply for fire protection, lift and piping projects in Pakistan."
                path="/brands"
            />

            <OurBrandsHero />
            <Divider bottombox />
            <Partners />
            <OurBrands />
            <Innovation />
            <ContactUs />
        </>
    );
}
