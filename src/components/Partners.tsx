import Partner1 from "@/assets/imgs/Partner-1.png";
import Partner2 from "@/assets/imgs/Partner-2.png";
import Partner3 from "@/assets/imgs/Partner-3.png";
import Partner4 from "@/assets/imgs/Partner-4.png";
import Partner5 from "@/assets/imgs/Partner-5.png";
import Partner6 from "@/assets/imgs/Partner-6.png";
import Partner7 from "@/assets/imgs/Partner-7.png";
import Partner8 from "@/assets/imgs/Partner-8.png";
import Partner9 from "@/assets/imgs/Partner-9.png";
import { Section } from "./Page";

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
        <Section title="Partners Who Trust Echelon Industries" tinted>
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {partners.map(({ name, logo }) => (
                    <li key={name} className="flex flex-col items-center justify-end gap-3 border border-border bg-white p-4 text-center">
                        <img src={logo} alt="" loading="lazy" className="my-auto h-20 w-auto max-w-[85%] object-contain brightness-50" />
                        {name}
                    </li>
                ))}
            </ul>
        </Section>
    );
}
