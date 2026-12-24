import Marquee from "react-fast-marquee";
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
        <>
            <div className="min-h-[50vh] w-full">
                <div className="container mx-auto py-10 md:py-20 page-gutter">
                    <div className="flex flex-col items-center col-span-12">
                        <h2 className="text-3xl md:text-5xl font-bold text-center">
                            Brands we supply
                        </h2>
                        <Marquee className="mt-10">
                            {brands.map(({ name, logo }) => (
                                <div key={name} className="mx-8 flex items-center">
                                    <img
                                        src={logo}
                                        alt={`${name} logo`}
                                        decoding="async"
                                        className="object-contain h-16 md:h-24 w-auto rounded-lg shadow"
                                    />
                                </div>
                            ))}
                        </Marquee>
                    </div>
                </div>
            </div>
        </>
    )
}
