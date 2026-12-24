import CoverImage from "@/assets/imgs/company-profile-cover.webp";
import EchIndusButton from "@/components/Button";
import { buttonClass } from "@/lib/button-class";
import CtaBanner from "@/components/CtaBanner";
import { PageHeader, Section } from "@/components/Page";
import Seo from "@/components/Seo";

const PROFILE_PDF = "/echelon-industries-company-profile.pdf";

export default function CompanyProfile() {
    return (
        <>
            <Seo
                title="Company Profile | Echelon Industries, Karachi"
                description="Read or download the Echelon Industries company profile: our fire fighting, lift, HVACR and piping work across Pakistan."
                path="/company-profile"
            />
            <PageHeader
                title="Company Profile"
                text="Our services, projects and partners in one document."
                trail={[{ name: "Home", path: "/" }, { name: "Company Profile", path: "/company-profile" }]}
            />
            <Section title="Read Our Company Profile">
                <div className="grid items-start gap-10 md:grid-cols-[20rem_1fr]">
                    <a href={PROFILE_PDF} target="_blank" className="block border border-border bg-white p-2">
                        <img src={CoverImage} width={636} height={900} alt="Open the Echelon Industries company profile" className="block h-auto w-full" />
                    </a>
                    <div>
                        <p className="text-xl">The profile is a PDF document with 20 pages (3 MB). You can read it on this screen, save it, or print it on paper.</p>
                        <div className="mt-7 flex flex-col items-start gap-4">
                            <a href={PROFILE_PDF} target="_blank" className={buttonClass()}>Open and Read the Profile</a>
                            <a href={PROFILE_PDF} download className={buttonClass("plain")}>Save It on This Device</a>
                            <EchIndusButton variant="plain" text="Contact Us" />
                        </div>
                    </div>
                </div>
            </Section>
            <CtaBanner />
        </>
    );
}
