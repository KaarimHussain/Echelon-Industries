import { useState } from "react";
import { buttonClass } from "@/lib/button-class";
import { Email, FullAddress, PhoneNumber, SecondaryPhoneNumber, SocialLinks, phoneLink } from "./Content";
import EnquiryForm from "./EnquiryForm";
import { EmailText, Section } from "./Page";

const MAP_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3276.7517345773826!2d67.07177427482567!3d24.832117446392154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33dd6a9ac782d%3A0x796c0d5b1cdaf759!2sEchelon%20Industries!5e1!3m2!1sen!2s!4v1760491665947!5m2!1sen!2s";

const rowClass = "border-b border-border py-5";

/** Phone, email, address and the enquiry form, side by side. */
export default function ContactUs() {
    const [showMap, setShowMap] = useState(false);

    return (
        <Section title="Contact Us" intro="Call us, visit our office in Karachi, or write to us with the form. Our team will be glad to help.">
            <div className="grid gap-12 lg:grid-cols-2">
                <div>
                    <dl className="border-t border-border">
                        <div className={rowClass}>
                            <dt className="font-bold">Phone</dt>
                            <dd><a href={phoneLink(PhoneNumber)} className="text-link inline-block py-1 text-xl sm:text-2xl">{PhoneNumber}</a></dd>
                            <dd><a href={phoneLink(SecondaryPhoneNumber)} className="text-link inline-block py-1 text-xl sm:text-2xl">{SecondaryPhoneNumber}</a></dd>
                        </div>
                        <div className={rowClass}>
                            <dt className="font-bold">Email</dt>
                            <dd><a href={`mailto:${Email}`} className="text-link inline-block py-1 sm:text-xl"><EmailText email={Email} /></a></dd>
                        </div>
                        <div className={rowClass}>
                            <dt className="font-bold">Office address</dt>
                            <dd><address className="text-xl not-italic">{FullAddress}</address></dd>
                        </div>
                        <div className={rowClass}>
                            <dt className="font-bold">Follow us</dt>
                            <dd className="flex flex-wrap gap-x-6">
                                {SocialLinks.map(({ label, link }) => <a key={label} href={link} target="_blank" rel="noopener noreferrer" className="text-link py-1">{label}</a>)}
                            </dd>
                        </div>
                    </dl>
                    {showMap ? (
                        <iframe src={MAP_EMBED} title="Echelon Industries office on Google Maps" className="mt-8 h-96 w-full border border-border" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
                    ) : (
                        <button type="button" onClick={() => setShowMap(true)} className={buttonClass("plain", "mt-8")}>Show our office on a map</button>
                    )}
                </div>
                <div className="border border-border bg-surface p-5 md:p-8">
                    <h3 className="mb-6 text-2xl md:text-3xl">Write to us</h3>
                    <EnquiryForm />
                </div>
            </div>
        </Section>
    );
}
