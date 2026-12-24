import { Mail, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Email, PhoneNumber, SecondaryPhoneNumber, phoneLink } from "./Content";
import Logo from "./Logo";
import TextSize from "./TextSize";

const MENU = [
    { title: "Home", link: "/", match: /^\/$/ },
    { title: "About Us", link: "/about", match: /^\/(about|brands|company-profile)/ },
    { title: "Products", link: "/products", match: /^\/products/ },
    { title: "Our Projects", link: "/projects", match: /^\/projects/ },
    { title: "Industries", link: "/industries", match: /^\/industries/ },
    { title: "Cities", link: "/locations", match: /^\/locations/ },
    { title: "Articles", link: "/blog", match: /^\/blog/ },
    { title: "Contact Us", link: "/contact", match: /^\/contact/ },
];

/** Text size, phone numbers and the full menu. Nothing is hidden behind a menu button, even on phones. */
export default function Header() {
    const { pathname } = useLocation();

    return (
        <header id="top" className="no-print">
            <a href="#content" className="sr-only focus:not-sr-only focus:block focus:bg-white focus:p-4 focus:text-xl focus:font-bold focus:underline">
                Skip to the main content
            </a>

            <div className="border-b border-border bg-surface">
                <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-3">
                    <TextSize />
                    <a href={`mailto:${Email}`} className="flex min-h-11 items-center gap-2 text-link max-md:hidden">
                        <Mail className="size-5 shrink-0" aria-hidden="true" /> {Email}
                    </a>
                </div>
            </div>

            <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-5 py-6">
                <Link to="/" aria-label="Echelon Industries, go to the home page" className="block max-w-full">
                    <Logo className="h-auto w-64 max-w-full md:w-80" />
                    <span className="mt-2 block text-base text-muted-foreground">Fire Safety, Lifts and HVACR Engineers</span>
                </Link>
                <div className="flex items-start gap-3 text-secondary">
                    <Phone className="mt-1 size-7 shrink-0 text-primary-deep max-sm:hidden" aria-hidden="true" />
                    <p className="leading-snug">
                        <span className="block text-base">Call us for help or a quote</span>
                        <a href={phoneLink(PhoneNumber)} className="block py-1 text-xl font-bold sm:text-2xl hover:underline">{PhoneNumber}</a>
                        <a href={phoneLink(SecondaryPhoneNumber)} className="block py-1 text-xl font-bold hover:underline">{SecondaryPhoneNumber}</a>
                    </p>
                </div>
            </div>

            <nav aria-label="Main" className="on-navy border-b-4 border-primary bg-secondary">
                <ul className="grid grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))] md:grid-cols-4 lg:wrap lg:flex lg:flex-wrap">
                    {MENU.map(({ title, link, match }) => {
                        const active = match.test(pathname);
                        return (
                            <li key={title} className="border-b border-r border-white/30 lg:border-b-0 lg:first:border-l">
                                <Link
                                    to={link}
                                    aria-current={active ? "page" : undefined}
                                    className={cn(
                                        "flex h-full min-h-14 items-center px-4 py-3 font-bold leading-tight -outline-offset-4!",
                                        active ? "bg-white text-secondary underline decoration-2 underline-offset-4" : "text-white hover:bg-primary-deep hover:underline",
                                    )}
                                >
                                    {title}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </header>
    );
}
