import EchIndusButton, { CallButton } from "./Button";

interface CtaBannerProps {
    title?: string;
    text?: string;
}

/** Navy band that asks the visitor to call or write. */
export default function CtaBanner({
    title = "Planning a fire safety, lift or HVACR project?",
    text = "Tell us about the building and what you need. Our team will recommend the right system and prepare a quote.",
}: CtaBannerProps) {
    return (
        <section className="on-navy no-print bg-secondary py-12 text-white">
            <div className="wrap">
                <h2 className="text-3xl text-white md:text-4xl">{title}</h2>
                <p className="mt-4 max-w-[62ch] text-xl">{text}</p>
                <div className="mt-7 flex flex-wrap gap-4">
                    <CallButton variant="light" />
                    <EchIndusButton variant="light" />
                </div>
            </div>
        </section>
    );
}
