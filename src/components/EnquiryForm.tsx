import { useState, type FormEvent, type ReactNode } from "react";
import { allCities } from "@/data/Locations";
import { cn } from "@/lib/utils";
import { buttonClass } from "@/lib/button-class";
import { Email, PhoneNumber, WhatsAppNumber, phoneLink } from "./Content";

const TOPICS = ["Fire fighting", "HVACR", "Lifts and elevators", "Pipes and valves", "Safety equipment", "Something else"];
const TIMES = ["As soon as possible", "Within 1 month", "In 1 to 3 months", "After 3 months", "I am only asking for now"];
const EMPTY = { name: "", phone: "", email: "", city: "", time: "", message: "" };

type Fields = typeof EMPTY;
type Errors = Partial<Record<keyof Fields, string>>;

function validate(fields: Fields, needsMessage: boolean): Errors {
    const errors: Errors = {};
    if (!fields.name.trim()) errors.name = "Please write your name.";
    if (!/\d(?:\D*\d){6,}/.test(fields.phone)) errors.phone = "Please write your full phone number, so we can call you back.";
    if (fields.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = "This email address does not look complete. It should look like name@company.com.";
    if (needsMessage && !fields.message.trim()) errors.message = "Please tell us what you need.";
    return errors;
}

const inputClass = "block min-h-14 w-full border-2 bg-white px-4 py-3 text-lg text-secondary";

function Field({ id, label, note, error, children }: { id: string; label: string; note?: string; error?: string; children: ReactNode }) {
    return (
        <div>
            <label htmlFor={id} className="mb-2 block font-bold text-secondary">
                {label} {note && <span className="font-normal">({note})</span>}
            </label>
            {children}
            {error && <p id={`${id}-error`} className="mt-2 font-bold text-destructive">{error}</p>}
        </div>
    );
}

interface EnquiryFormProps {
    /** On a product page: the products to choose from, and the one that is chosen. */
    products?: string[];
    product?: string;
    onProductChange?: (product: string) => void;
}

/** The one enquiry form of the site. It opens WhatsApp or the visitor's email app with the message already written. */
export default function EnquiryForm({ products, product = "", onProductChange }: EnquiryFormProps) {
    const [fields, setFields] = useState<Fields>(EMPTY);
    const [topic, setTopic] = useState(TOPICS[0]);
    const [errors, setErrors] = useState<Errors>({});
    const [sent, setSent] = useState<{ app: string; text: string } | null>(null);

    const subject = products ? product || products[0] : topic;

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const found = validate(fields, !products);
        setErrors(found);
        const firstWrong = Object.keys(found)[0];
        if (firstWrong) {
            document.getElementById(`enquiry-${firstWrong}`)?.focus();
            return;
        }

        const details: [string, string][] = [
            [products ? "Product" : "Subject", subject],
            ["Name", fields.name],
            ["Phone", fields.phone],
            ["Email", fields.email],
            ["City", fields.city],
            ["Needed", fields.time],
            ["Message", fields.message],
        ];
        const text = ["Hello Echelon Industries, I would like some information.", "", ...details.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`)].join("\n");

        // The site has no mail server, so the visitor's own app sends the message.
        const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
        if (button?.value === "email") {
            window.location.href = `mailto:${Email}?subject=${encodeURIComponent(`${subject}: enquiry from ${fields.name.trim()}`)}&body=${encodeURIComponent(text)}`;
            setSent({ app: "your email program", text });
        } else {
            window.open(`https://wa.me/${WhatsAppNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
            setSent({ app: "WhatsApp", text });
        }
    }

    const bind = (name: keyof Fields) => ({
        id: `enquiry-${name}`,
        name,
        value: fields[name],
        "aria-invalid": Boolean(errors[name]),
        "aria-describedby": errors[name] ? `enquiry-${name}-error` : undefined,
        className: cn(inputClass, errors[name] ? "border-destructive" : "border-secondary"),
        onChange: (event: { target: { value: string } }) => {
            setFields((now) => ({ ...now, [name]: event.target.value }));
            setErrors((now) => ({ ...now, [name]: undefined }));
        },
    });

    if (sent) {
        return (
            <div role="status" className="border-4 border-primary-deep bg-white p-6">
                <h3 className="text-2xl">One more step: press Send</h3>
                <p className="mt-3">We opened {sent.app} with your message already written. Please press Send there, and it will reach us.</p>
                <p className="mt-3">Did nothing open? Call us on <a href={phoneLink(PhoneNumber)} className="text-link whitespace-nowrap">{PhoneNumber}</a> and we will help you.</p>
                <p className="mt-6 font-bold">Your message:</p>
                <p className="mt-2 whitespace-pre-line border border-border bg-surface p-4">{sent.text}</p>
                <button type="button" onClick={() => setSent(null)} className={buttonClass("plain", "mt-6")}>Go back and change it</button>
            </div>
        );
    }

    return (
        <form noValidate onSubmit={handleSubmit} className="grid gap-6">
            {products ? (
                <Field id="enquiry-product" label="Product">
                    <select id="enquiry-product" value={subject} onChange={(event) => onProductChange?.(event.target.value)} className={`${inputClass} border-secondary`}>
                        {products.map((item) => <option key={item}>{item}</option>)}
                    </select>
                </Field>
            ) : (
                <Field id="enquiry-topic" label="What do you need help with?">
                    <select id="enquiry-topic" value={topic} onChange={(event) => setTopic(event.target.value)} className={`${inputClass} border-secondary`}>
                        {TOPICS.map((item) => <option key={item}>{item}</option>)}
                    </select>
                </Field>
            )}
            <Field id="enquiry-name" label="Your name" error={errors.name}>
                <input {...bind("name")} type="text" autoComplete="name" maxLength={100} />
            </Field>
            <Field id="enquiry-phone" label="Your phone number" error={errors.phone}>
                <input {...bind("phone")} type="tel" autoComplete="tel" maxLength={30} />
            </Field>
            <Field id="enquiry-email" label="Your email" note="if you have one" error={errors.email}>
                <input {...bind("email")} type="email" autoComplete="email" maxLength={150} />
            </Field>
            <div className="grid items-end gap-6 md:grid-cols-2">
                <Field id="enquiry-city" label="Your city" note="optional">
                    <select {...bind("city")}>
                        <option value="">Choose a city</option>
                        {allCities.map((city) => <option key={city}>{city}</option>)}
                    </select>
                </Field>
                <Field id="enquiry-time" label="When do you need it?" note="optional">
                    <select {...bind("time")}>
                        <option value="">Choose a time</option>
                        {TIMES.map((time) => <option key={time}>{time}</option>)}
                    </select>
                </Field>
            </div>
            <Field id="enquiry-message" label="Your message" note={products ? "optional" : undefined} error={errors.message}>
                <textarea {...bind("message")} rows={5} maxLength={1200} />
            </Field>
            <div className="flex flex-wrap gap-4">
                <button type="submit" value="whatsapp" className={buttonClass()}>Send by WhatsApp</button>
                <button type="submit" value="email" className={buttonClass("plain")}>Send by Email</button>
            </div>
        </form>
    );
}
