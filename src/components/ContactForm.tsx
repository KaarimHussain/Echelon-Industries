import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Email } from "./Content";
import { cn } from "@/lib/utils";

const TOPICS = ["Fire fighting", "HVACR", "Lifts & elevators", "Pipes & valves", "Safety equipment", "Something else"];
const EMPTY = { name: "", email: "", phone: "", message: "" };

type Fields = typeof EMPTY;
type Errors = Partial<Record<keyof Fields, string>>;

function validate(fields: Fields): Errors {
    const errors: Errors = {};
    if (!fields.name.trim()) errors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = "Enter an email address like name@company.com.";
    if (!fields.message.trim()) errors.message = "Tell us what you need.";
    return errors;
}

const inputClass =
    "w-full border bg-surface px-4 py-3.5 text-base text-secondary outline-none transition-colors duration-200 placeholder:text-muted-foreground hover:border-secondary/40 focus:border-primary-deep focus:bg-white focus:ring-2 focus:ring-primary/30";

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: ReactNode }) {
    return (
        <div>
            <label htmlFor={id} className="mb-2 block font-semibold text-secondary">
                {label} {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
            </label>
            {children}
            {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-destructive">{error}</p>}
        </div>
    );
}

export default function ContactForm() {
    const [fields, setFields] = useState<Fields>(EMPTY);
    const [topic, setTopic] = useState(TOPICS[0]);
    const [errors, setErrors] = useState<Errors>({});
    const [prepared, setPrepared] = useState<string | null>(null);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const found = validate(fields);
        setErrors(found);
        const firstInvalid = Object.keys(found)[0];
        if (firstInvalid) {
            document.getElementById(`contact-${firstInvalid}`)?.focus();
            return;
        }

        const body = [
            fields.message.trim(),
            "",
            `Name: ${fields.name.trim()}`,
            `Email: ${fields.email.trim()}`,
            ...(fields.phone.trim() ? [`Phone: ${fields.phone.trim()}`] : []),
        ].join("\n");
        const subject = `${topic} enquiry from ${fields.name.trim()}`;

        // The site has no mail server, so the visitor's own email app sends the message.
        window.location.href = `mailto:${Email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setPrepared(`${subject}\n\n${body}`);
    }

    const bind = (name: keyof Fields) => ({
        id: `contact-${name}`,
        name,
        value: fields[name],
        "aria-invalid": Boolean(errors[name]),
        "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
        className: cn(inputClass, errors[name] ? "border-destructive" : "border-border"),
        onChange: (event: { target: { value: string } }) => {
            setFields((current) => ({ ...current, [name]: event.target.value }));
            setErrors((current) => ({ ...current, [name]: undefined }));
        },
    });

    async function copyMessage() {
        try {
            await navigator.clipboard.writeText(prepared ?? "");
            toast.success("Message copied.");
        } catch {
            toast.error(`Couldn't copy the message. Please email ${Email}.`);
        }
    }

    if (prepared) {
        return (
            <div role="status" className="flex h-full min-h-96 flex-col items-start justify-center">
                <span className="flex size-14 items-center justify-center bg-primary text-secondary"><Check className="size-7" /></span>
                <h3 className="mt-6 text-3xl font-bold text-secondary">Your message is ready to send</h3>
                <p className="mt-3 max-w-[48ch] leading-relaxed text-muted-foreground">
                    We opened it in your email app. Press send there and it will reach our team. If nothing opened, copy the message and email it to{" "}
                    <a href={`mailto:${Email}`} className="font-semibold text-primary-deep underline underline-offset-4">{Email}</a>.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <button type="button" onClick={copyMessage} className="inline-flex h-12 cursor-pointer items-center gap-2 bg-secondary px-6 font-bold text-white transition-colors hover:bg-primary-deep">
                        <Copy className="size-4" /> Copy message
                    </button>
                    <button type="button" onClick={() => setPrepared(null)} className="h-12 cursor-pointer border border-secondary px-6 font-bold text-secondary transition-colors hover:bg-surface">
                        Edit message
                    </button>
                </div>
            </div>
        );
    }

    return (
        <form noValidate onSubmit={handleSubmit} className="grid gap-6">
            <fieldset>
                <legend className="mb-3 font-semibold text-secondary">What do you need help with?</legend>
                <div className="flex flex-wrap gap-2">
                    {TOPICS.map((option) => (
                        <label
                            key={option}
                            className="cursor-pointer border border-border px-4 py-2.5 text-sm font-semibold text-secondary transition-colors duration-200 hover:border-secondary has-checked:border-secondary has-checked:bg-secondary has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-primary"
                        >
                            <input type="radio" name="topic" value={option} checked={topic === option} onChange={() => setTopic(option)} className="sr-only" />
                            {option}
                        </label>
                    ))}
                </div>
            </fieldset>

            <Field id="contact-name" label="Name" error={errors.name}>
                <input {...bind("name")} type="text" autoComplete="name" maxLength={100} />
            </Field>
            <div className="grid gap-6 md:grid-cols-2">
                <Field id="contact-email" label="Email" error={errors.email}>
                    <input {...bind("email")} type="email" autoComplete="email" maxLength={150} />
                </Field>
                <Field id="contact-phone" label="Phone" optional>
                    <input {...bind("phone")} type="tel" autoComplete="tel" maxLength={30} />
                </Field>
            </div>
            <Field id="contact-message" label="Message" error={errors.message}>
                <textarea {...bind("message")} rows={5} maxLength={1200} placeholder="Building type, location, and what you need" className={cn(bind("message").className, "resize-y")} />
            </Field>

            <button
                type="submit"
                className="group/send relative flex h-16 cursor-pointer items-center justify-between overflow-hidden bg-primary px-7 text-lg font-bold text-secondary outline-none transition-colors duration-300 hover:text-white focus-visible:ring-4 focus-visible:ring-secondary active:translate-y-px"
            >
                <span className="absolute inset-0 origin-left scale-x-0 bg-secondary transition-[scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/send:scale-x-100" />
                <span className="relative">Send Message</span>
                <ArrowUpRight className="relative size-6 transition-[rotate] duration-300 group-hover/send:rotate-45" />
            </button>
        </form>
    );
}
