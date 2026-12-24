import HeroImage from "@/assets/imgs/hero-background.webp";
import AboutUs from "@/components/AboutUs";
import EchIndusButton, { CallButton } from "@/components/Button";
import ContactUs from "@/components/ContactUs";
import Coverage from "@/components/Coverage";
import CtaBanner from "@/components/CtaBanner";
import Industries from "@/components/Industries";
import { PageHeader } from "@/components/Page";
import Partners from "@/components/Partners";
import ProjectTypes from "@/components/ProjectTypes";
import Seo from "@/components/Seo";
import Services from "@/components/Services";
import Systems from "@/components/Systems";
import VideoPreview from "@/components/VideoPreview";

export default function Home() {
    return (
        <>
            <Seo
                title="Fire Fighting Systems & Lifts in Pakistan | Echelon Industries"
                description="Fire fighting systems, lifts, HVACR and pipework for buildings and factories in Karachi, Lahore, Islamabad and across Pakistan. Request a quote."
                path="/"
            />
            <PageHeader
                title="Fire Fighting Systems and Lifts in Pakistan"
                text="We supply and install fire fighting systems, lifts, HVACR and pipework for buildings and factories across Pakistan."
                image={HeroImage}
                imageAlt="Looking up through a tall lift shaft"
            >
                <CallButton />
                <EchIndusButton variant="plain" />
            </PageHeader>
            <Services />
            <AboutUs />
            <Systems />
            <ProjectTypes />
            <Industries />
            <Partners />
            <VideoPreview />
            <Coverage />
            <CtaBanner />
            <ContactUs />
        </>
    );
}
