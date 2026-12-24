import { Eye, Target } from "lucide-react";
import { Reveal } from "@/components/Motion";

const statements = [
    {
        title: "Our Mission",
        icon: Target,
        text: "To deliver reliable engineering that makes buildings safer and work better.",
        panel: "bg-secondary",
        iconColor: "text-primary",
    },
    {
        title: "Our Vision",
        icon: Eye,
        text: "To lead engineering in Pakistan through technology, integrity and sustainable growth.",
        panel: "bg-primary-deep lg:translate-y-12",
        iconColor: "text-white",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="w-full bg-white py-20 md:pb-32 md:pt-28">
            <div className="container mx-auto grid gap-12 page-gutter lg:grid-cols-12">
                <Reveal className="lg:col-span-4">
                    <p className="mb-3 text-lg font-semibold text-primary-deep">Innovating at Every Step</p>
                    <h2 className="text-4xl font-bold leading-[1.05] tracking-tight text-secondary md:text-6xl">Why Choose Us</h2>
                </Reveal>
                <div className="grid gap-4 md:grid-cols-2 lg:col-span-8">
                    {statements.map(({ title, icon: Icon, text, panel, iconColor }, index) => (
                        <div key={title} className={panel}>
                            <Reveal delay={index * 0.12} className="p-8 md:p-10">
                                <Icon className={`size-12 ${iconColor}`} strokeWidth={1.5} />
                                <h3 className="mt-16 text-3xl font-bold text-white">{title}</h3>
                                <p className="mt-4 text-lg leading-relaxed text-white">{text}</p>
                            </Reveal>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
