import { lazy, Suspense, useEffect, useState } from "react";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// The PDF viewer only works in a browser, so it is left out of the prerendered page.
const FlipbookViewer = lazy(() => import("@/components/FlipbookViewer"));
const PROFILE_PDF = "/echelon-industries-company-profile.pdf";

export default function CompanyProfile() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    return (
        <div className="min-h-screen w-full pb-10 pt-32 bg-background text-foreground overflow-x-hidden">
            <Seo
                title="Company Profile | Echelon Industries, Karachi"
                description="Read or download the Echelon Industries company profile: our fire fighting, lift, HVACR and piping work across Pakistan."
                path="/company-profile"
            />
            <div className="container mx-auto page-gutter">
                <div className="text-center mb-10">
                    <p className="text-primary-deep font-medium tracking-wider uppercase mb-2">Documentation</p>
                    <h1 className="text-4xl md:text-5xl font-bold">
                        Company Profile
                    </h1>
                    <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                        Our services, projects and partners in one document. Flip through it here or{" "}
                        <a href={PROFILE_PDF} className="font-semibold text-primary-deep underline underline-offset-4">download the PDF</a>.
                    </p>
                </div>

                <div className="flex justify-center w-full mt-2 overflow-hidden">
                    {mounted && (
                        <Suspense fallback={<div className="h-[70vh] w-full bg-surface" />}>
                            <FlipbookViewer file={PROFILE_PDF} />
                        </Suspense>
                    )}
                </div>

                <div className="flex justify-center w-full mt-16 mb-8">
                    <Link to="/contact">
                        <Button size="lg" className="px-10 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all group">
                            Contact Us Now
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
