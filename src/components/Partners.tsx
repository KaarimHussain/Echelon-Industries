import { Reveal } from "@/components/Motion";
import Partner1 from "@/assets/imgs/Partner-1.png";
import Partner2 from "@/assets/imgs/Partner-2.png";
import Partner3 from "@/assets/imgs/Partner-3.png";
import Partner4 from "@/assets/imgs/Partner-4.png";
import Partner5 from "@/assets/imgs/Partner-5.png";
import Partner6 from "@/assets/imgs/Partner-6.png";
import Partner7 from "@/assets/imgs/Partner-7.png";
import Partner8 from "@/assets/imgs/Partner-8.png";
import Partner9 from "@/assets/imgs/Partner-9.png";

const partners = [
    { name: "Hyperstar", logo: Partner1 },
    { name: "Luckyone Mall", logo: Partner2 },
    { name: "Nestlé", logo: Partner3 },
    { name: "Interloop Holdings", logo: Partner4 },
    { name: "World Safety Organization", logo: Partner5 },
    { name: "ICI Pakistan", logo: Partner6 },
    { name: "Dolmen Mall", logo: Partner7 },
    { name: "Imtiaz", logo: Partner8 },
    { name: "Foods Inn", logo: Partner9 },
];

export default function Partners() {
    return (
        <section className="w-full bg-white py-20 md:py-28">
            <div className="container mx-auto grid gap-12 page-gutter lg:grid-cols-12 lg:items-center">
                <Reveal className="lg:col-span-4">
                    <p className="mb-3 text-lg font-semibold text-primary-deep">Partners</p>
                    <h2 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-secondary md:text-5xl">
                        Partners who trust Echelon Industries
                    </h2>
                </Reveal>
                <Reveal delay={0.1} className="lg:col-span-8">
                    <ul className="grid grid-cols-3 gap-px border border-border bg-border">
                    {partners.map(({ name, logo }) => (
                        <li
                            key={name}
                            className="group flex h-28 items-center justify-center bg-white p-4 md:h-40"
                        >
                            <img
                                src={logo}
                                alt={`${name} logo`}
                                loading="lazy"
                                className="max-h-14 w-auto max-w-[80%] object-contain brightness-50 transition-[scale] duration-300 group-hover:scale-110 md:max-h-20"
                            />
                        </li>
                    ))}
                    </ul>
                </Reveal>
            </div>
        </section>
    );
}
