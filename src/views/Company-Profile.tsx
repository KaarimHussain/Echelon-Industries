import FlipbookViewer from "@/components/FlipbookViewer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CompanyProfile() {
    return (
        <div className="min-h-screen w-full py-10 bg-background text-foreground overflow-x-hidden">
            <div className="container mx-auto px-5 md:px-10 lg:px-20">
                <div className="text-center mb-10">
                    <p className="text-primary font-medium tracking-wider uppercase mb-2">Documentation</p>
                    <h1 className="text-4xl md:text-5xl font-bold">
                        Company Profile
                    </h1>
                    <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                        Flip through our interactive corporate profile to learn more about our vision, projects, and industrial solutions.
                    </p>
                </div>
                
                <div className="flex justify-center w-full mt-2 overflow-hidden">
                    <FlipbookViewer file="/dummy.pdf" />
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