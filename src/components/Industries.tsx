import { Link } from "react-router-dom";
import { industries } from "@/data/Industries";
import EchIndusButton from "./Button";
import { Section } from "./Page";

export default function Industries() {
    return (
        <Section title="Industries We Serve Across Pakistan" intro="Choose your type of building to read what we install there.">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {industries.map(({ slug, title, icon: Icon }) => (
                    <li key={slug}>
                        <Link to={`/industries#${slug}`} className="flex h-full min-h-16 items-center gap-4 border border-border bg-white px-4 py-3 font-bold text-primary-deep underline underline-offset-4 hover:bg-surface hover:text-secondary">
                            <Icon className="size-7 shrink-0" aria-hidden="true" /> {title}
                        </Link>
                    </li>
                ))}
            </ul>
            <EchIndusButton variant="plain" to="/industries" text="Read About All Industries" className="mt-8" />
        </Section>
    );
}
