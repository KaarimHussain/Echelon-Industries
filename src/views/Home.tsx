import Seo from "@/components/Seo";
import Coverage from "@/components/Coverage";
import AboutUs from "@/components/AboutUs";
import CtaBanner from "@/components/CtaBanner";
import ContactUs from "@/components/ContactUs";
import Divider from "@/components/Divider";
import Hero from "@/components/Hero";
import Industries from "@/components/Industries";
import Innovation from "@/components/Innovation";
import Partners from "@/components/Partners";
import ProjectTypes from "@/components/ProjectTypes";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import VideoPreview from "@/components/VideoPreview";

export default function Home() {
    return (
        <>
            <Seo
                title="Fire Fighting Systems & Lifts in Pakistan | Echelon Industries"
                description="Fire fighting systems, lifts, HVACR and pipework for buildings and factories in Karachi, Lahore, Islamabad and across Pakistan. Request a quote."
                path="/"
            />

            <Hero />
            <Divider upperbox bottombox />
            <Services />
            <Partners />
            <VideoPreview />
            <Divider bottombox variant />
            <Projects />
            <ProjectTypes />
            <CtaBanner />
            <Industries />
            <Divider onStart bottombox variant />
            <AboutUs />
            <Innovation />
            <Coverage />
            <ContactUs />
        </>
    );
}
