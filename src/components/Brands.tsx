import Brand1 from "@/assets/imgs/Brands/Brand1.png";
import Brand2 from "@/assets/imgs/Brands/Brand2.png";
import Brand3 from "@/assets/imgs/Brands/Brand3.webp";
import Brand4 from "@/assets/imgs/Brands/Brand4.png";
import Brand5 from "@/assets/imgs/Brands/Brand5.png";
import Brand6 from "@/assets/imgs/Brands/Brand6.png";
import Brand7 from "@/assets/imgs/Brands/Brand7.png";
import Brand8 from "@/assets/imgs/Brands/Brand8.png";
import Brand9 from "@/assets/imgs/Brands/Brand9.png";
import Brand10 from "@/assets/imgs/Brands/Brand10.png";
import Brand11 from "@/assets/imgs/Brands/Brand11.png";
import Brand12 from "@/assets/imgs/Brands/Brand12.webp";
import Brand13 from "@/assets/imgs/Brands/Brand13.png";
import Brand14 from "@/assets/imgs/Brands/Brand14.png";
import Brand15 from "@/assets/imgs/Brands/Brand15.png";
import Brand16 from "@/assets/imgs/Brands/Brand16.webp";
import Brand17 from "@/assets/imgs/Brands/Brand17.webp";
import Brand18 from "@/assets/imgs/Brands/Brand18.png";
import Brand19 from "@/assets/imgs/Brands/Brand19.png";
import Brand20 from "@/assets/imgs/Brands/Brand20.png";
import { Section } from "./Page";

const brands = [
    { name: "Hidoks Asansör", logo: Brand1 },
    { name: "Agustin Electric", logo: Brand2 },
    { name: "Volkslift", logo: Brand3 },
    { name: "Steelex", logo: Brand4 },
    { name: "Mueller Industries Streamline", logo: Brand5 },
    { name: "GD Copper", logo: Brand6 },
    { name: "Pacific Seamless Pipe", logo: Brand7 },
    { name: "Made in Britain", logo: Brand8 },
    { name: "Lichfield Fire & Safety Equipment", logo: Brand9 },
    { name: "ElevateX", logo: Brand10 },
    { name: "PB Italy", logo: Brand11 },
    { name: "Baolai", logo: Brand12 },
    { name: "Lontrin", logo: Brand13 },
    { name: "Lifeco", logo: Brand14 },
    { name: "Firex", logo: Brand15 },
    { name: "Reliable Gaskets", logo: Brand16 },
    { name: "Tyco", logo: Brand17 },
    { name: "Durkee Insulation", logo: Brand18 },
    { name: "Kimmco Isover", logo: Brand19 },
    { name: "Thermobreak", logo: Brand20 },
];

export default function OurBrands() {
    return (
        <Section title="Brands We Supply" intro="We buy from established manufacturers of fire, lift, pipe and insulation products.">
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {brands.map(({ name, logo }) => (
                    <li key={name} className="flex flex-col items-center justify-end gap-3 border border-border bg-white p-4 text-center leading-snug">
                        <img src={logo} alt="" loading="lazy" decoding="async" className="my-auto h-20 w-auto max-w-full object-contain" />
                        {name}
                    </li>
                ))}
            </ul>
        </Section>
    );
}
