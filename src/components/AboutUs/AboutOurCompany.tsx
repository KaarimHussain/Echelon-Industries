import AboutOurCompany1 from "@/assets/imgs/About/AboutOurCompany1.webp";
import AboutOurCompany2 from "@/assets/imgs/About/AboutOurCompany2.webp";
import { ImageReveal, Reveal } from "@/components/Motion";

export default function AboutOurCompany() {
    return (
        <section className="w-full bg-surface py-20 md:py-28">
            <div className="container mx-auto grid gap-14 page-gutter lg:grid-cols-12">
                <div className="relative pb-24 pr-10 lg:col-span-6 lg:self-start lg:pr-16">
                    <ImageReveal src={AboutOurCompany1} alt="Industrial elevator system" className="h-[420px] md:h-[620px]" />
                    <ImageReveal src={AboutOurCompany2} alt="Fire safety equipment" delay={0.3} className="absolute bottom-0 right-0 size-52 border-8 border-surface md:size-72" />
                </div>
                <Reveal className="lg:col-span-6">
                    <p className="mb-3 text-lg font-semibold text-primary-deep">About Us</p>
                    <h2 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-secondary md:text-6xl">The Story Behind the Name</h2>
                    <div className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
                        <p className="text-xl leading-relaxed text-secondary">Echelon Industries is a Karachi engineering company specialising in fire fighting systems, elevators, escalators and building services across Pakistan.</p>
                        <p>We manage each project from design and supply to installation, modernisation and maintenance, working with international manufacturers. Our work covers hospitals, hotels, residential towers, factories and government buildings.</p>
                        <p>Clients include Aga Khan University Hospital, Shaukat Khanum Hospital and Bahria Town.</p>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
