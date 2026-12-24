import { useRef } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import GlobeMapImage from "@/assets/imgs/GlobeMap.webp";
import { Reveal } from "@/components/Motion";
import { useSettledInView } from "@/hooks/use-settled-in-view";
import ContactForm from "./ContactForm";
import { Email, PhoneNumber, SecondaryPhoneNumber, SocialLinks } from "./Content";

const MAP_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3276.7517345773826!2d67.07177427482567!3d24.832117446392154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33dd6a9ac782d%3A0x796c0d5b1cdaf759!2sEchelon%20Industries!5e1!3m2!1sen!2s!4v1760491665947!5m2!1sen!2s";

const linkClass = "block w-fit text-lg font-semibold text-white transition-colors hover:text-primary md:text-xl";

export default function ContactUs() {
    const mapRef = useRef<HTMLDivElement>(null);
    const { settled } = useSettledInView(mapRef);

    return (
        <section className="relative w-full overflow-clip bg-secondary">
            <img src={GlobeMapImage} alt="" loading="lazy" decoding="async" className="pointer-events-none absolute inset-x-0 top-0 h-full max-h-[900px] w-full object-cover" />

            <div className="container relative mx-auto grid gap-14 page-gutter py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
                <Reveal className="flex flex-col lg:col-span-5">
                    <p className="mb-3 text-lg font-semibold text-primary">Contact</p>
                    <h2 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
                        Talk to our team in Karachi
                    </h2>

                    <ul className="mt-12 divide-y divide-white/20 border-y border-white/20">
                        <li className="flex gap-5 py-6">
                            <Phone className="mt-1 size-6 shrink-0 text-primary" />
                            <div className="space-y-1">
                                <a href="tel:+922135801075" className={linkClass}>{PhoneNumber}</a>
                                <a href="tel:+923074441083" className={linkClass}>{SecondaryPhoneNumber}</a>
                            </div>
                        </li>
                        <li className="flex gap-5 py-6">
                            <Mail className="mt-1 size-6 shrink-0 text-primary" />
                            <a href={`mailto:${Email}`} className={`${linkClass} break-all`}>{Email}</a>
                        </li>
                        <li className="flex gap-5 py-6">
                            <MapPin className="mt-1 size-6 shrink-0 text-primary" />
                            <address className="max-w-[34ch] text-lg not-italic leading-relaxed text-white">
                                201, 16-C, lane-12, Khayaban e Ittehad, Phase II Ext, DHA, Karachi-75500, Pakistan
                            </address>
                        </li>
                    </ul>

                    <div className="mt-8 flex gap-3">
                        {SocialLinks.map(({ label, icon: Icon, link }) => (
                            <a
                                key={label}
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="flex size-12 items-center justify-center border border-white/30 text-white transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-secondary"
                            >
                                <Icon className="size-5" />
                            </a>
                        ))}
                    </div>

                    <p aria-hidden="true" className="mt-12 text-6xl font-black uppercase leading-none tracking-tight text-transparent [-webkit-text-stroke:2px_var(--primary)] xl:text-7xl max-lg:hidden">
                        Since 2020
                    </p>
                </Reveal>

                <Reveal delay={0.12} className="lg:col-span-7">
                    <div className="h-full border-t-8 border-primary bg-white p-6 md:p-10 lg:p-12">
                        <h2 className="text-3xl font-bold tracking-tight text-secondary md:text-4xl">Get In Touch</h2>
                        <p className="mb-8 mt-3 max-w-[60ch] leading-relaxed text-muted-foreground">
                            Have a question, need a quote, or want to discuss how Echelon Industries can support your operations? Our experts are ready to help.
                        </p>
                        <ContactForm />
                    </div>
                </Reveal>
            </div>

            <div ref={mapRef} className="relative h-80 w-full bg-secondary md:h-96">
                {settled && (
                    <iframe
                        src={MAP_URL}
                        title="Echelon Industries office on Google Maps"
                        className="h-full w-full"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                )}
            </div>
        </section>
    );
}
