import { useRef, useState, type FormEvent } from "react";
import { useInView } from "framer-motion";
import { ArrowRight, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { WORDMARK_PATHS } from "@/lib/logo-paths";
import { categoryPath } from "@/data/ProductCategories";
import { locations } from "@/data/Locations";
import { cn } from "@/lib/utils";
import { Email, PhoneNumber, SecondaryPhoneNumber, SocialLinks } from "./Content";
import Logo from "./Logo";
import { Reveal } from "./Motion";

const MENUS = [
    {
        title: "Main Menu",
        links: [
            { title: "Home", link: "/" },
            { title: "About Us", link: "/about" },
            { title: "Industries", link: "/industries" },
            { title: "Our Brands", link: "/brands" },
            { title: "Our Projects", link: "/projects" },
            { title: "Blog", link: "/blog" },
            { title: "Contact Us", link: "/contact" },
        ],
    },
    {
        title: "Products",
        links: [
            { title: "All Products", link: "/products" },
            { title: "Fire Pumps", link: categoryPath("Fire Pumps") },
            { title: "Valves", link: categoryPath("Valves") },
            { title: "Lifts & Elevators", link: categoryPath("Lifts and Elevators") },
            { title: "MS Pipes", link: categoryPath("MS Pipes") },
        ],
    },
    {
        title: "Locations",
        links: [
            ...locations.map(({ city, slug }) => ({ title: city, link: `/locations/${slug}` })),
            { title: "All Cities", link: "/locations" },
        ],
    },
];

const linkClass = "group/link relative inline-block text-white outline-none transition-colors duration-300 hover:text-primary focus-visible:text-primary";

/** Line that draws itself under a footer link on hover. */
function LinkLine() {
    return <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-primary transition-[scale] duration-300 group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100" />;
}

function Newsletter() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const address = email.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
            setError("Enter an email address like name@company.com.");
            return;
        }
        // Same approach as the contact form: the visitor's email app sends the request.
        const body = `Please add ${address} to the Echelon Industries newsletter.`;
        window.location.href = `mailto:${Email}?subject=${encodeURIComponent("Newsletter subscription")}&body=${encodeURIComponent(body)}`;
        toast(`Press send in your email app to subscribe. If nothing opened, email ${Email}.`);
        setEmail("");
    }

    return (
        <form noValidate onSubmit={handleSubmit}>
            <label htmlFor="footer-email" className="text-lg font-bold text-white">Newsletter</label>
            <p className="mt-2 max-w-[46ch] leading-relaxed text-white/80">
                Our latest innovations, industry insights, and exclusive offers, sent to your inbox.
            </p>
            <div className="mt-6 flex border-b-2 border-white/30 transition-colors duration-300 focus-within:border-primary">
                <input
                    id="footer-email"
                    type="email"
                    autoComplete="email"
                    placeholder="Your email address"
                    value={email}
                    maxLength={150}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "footer-email-error" : undefined}
                    onChange={(event) => { setEmail(event.target.value); setError(""); }}
                    className="h-14 min-w-0 flex-1 bg-transparent text-lg text-white outline-none placeholder:text-white/60"
                />
                <button type="submit" className="group flex cursor-pointer items-center gap-2 pl-4 font-bold text-primary outline-none transition-colors hover:text-white focus-visible:text-white">
                    Subscribe <ArrowRight className="size-5 transition-[translate] duration-300 group-hover:translate-x-1" />
                </button>
            </div>
            {error && <p id="footer-email-error" className="mt-2 text-sm font-medium text-white">{error}</p>}
        </form>
    );
}

/** The company name across the full page width. Letters rise in turn and light up under the pointer. */
function Watermark() {
    const ref = useRef<HTMLDivElement>(null);
    const shown = useInView(ref, { once: true, amount: 0.3 });

    return (
        <div ref={ref} aria-hidden="true" className="overflow-clip px-3 md:px-6">
            <svg viewBox="484 13 1127 128" className="block w-full">
                {WORDMARK_PATHS.map((d, index) => (
                    <path
                        key={d}
                        d={d}
                        fillRule="evenodd"
                        style={{ transitionDelay: shown ? `${index * 70}ms, 0ms` : undefined }}
                        className={cn(
                            "fill-white/10 transition-[translate,fill] duration-[900ms,300ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:fill-primary motion-reduce:transition-none",
                            !shown && "translate-y-[160px]",
                        )}
                    />
                ))}
            </svg>
        </div>
    );
}

export default function Footer() {
    return (
        <footer className="relative w-full overflow-clip border-t-8 border-primary bg-secondary text-white">
            <div className="container mx-auto page-gutter pt-16 md:pt-24">
                <Reveal className="grid gap-12 lg:grid-cols-12 lg:items-end">
                    <p className="text-balance text-5xl font-bold leading-none tracking-tight md:text-7xl lg:col-span-7">
                        Powering projects <span className="text-primary">forward</span>
                    </p>
                    <div className="lg:col-span-5"><Newsletter /></div>
                </Reveal>

                <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-white/20 pt-12 md:mt-20 lg:grid-cols-12">
                    <div className="col-span-2 lg:col-span-3">
                        <Logo variant="light" className="h-12" />
                        <p className="mt-6 max-w-[42ch] leading-relaxed text-white/80">
                            Fire fighting systems, lifts, HVACR and pipework for buildings and factories across Pakistan.
                        </p>
                        <div className="mt-7 flex gap-3">
                            {SocialLinks.map(({ label, icon: Icon, link }) => (
                                <a
                                    key={label}
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="flex size-11 items-center justify-center border border-white/30 transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-secondary"
                                >
                                    <Icon className="size-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {MENUS.map((menu) => (
                        <nav key={menu.title} aria-label={`Footer: ${menu.title}`} className="lg:col-span-2">
                            <h3 className="mb-5 font-bold text-primary">{menu.title}</h3>
                            <ul className="space-y-3">
                                {menu.links.map((item) => (
                                    <li key={item.title}>
                                        <Link to={item.link} className={linkClass}>{item.title}<LinkLine /></Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    <div className="col-span-2 lg:col-span-3">
                        <h3 className="mb-5 font-bold text-primary">Contact</h3>
                        <ul className="space-y-3">
                            <li><a href={`mailto:${Email}`} className={cn(linkClass, "break-all")}>{Email}<LinkLine /></a></li>
                            <li><a href="tel:+922135801075" className={linkClass}>{PhoneNumber}<LinkLine /></a></li>
                            <li><a href="tel:+923074441083" className={linkClass}>{SecondaryPhoneNumber}<LinkLine /></a></li>
                            <li>
                                <address className="max-w-[32ch] not-italic leading-relaxed text-white/80">
                                    201, 16-C, lane-12, Khayaban e Ittehad, Phase II Ext, DHA, Karachi-75500, Pakistan
                                </address>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-14 flex items-center justify-between gap-6 border-t border-white/20 py-7">
                    <p className="text-white/80">{new Date().getFullYear()} All Rights Reserved By Echelon Industries</p>
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="group flex shrink-0 cursor-pointer items-center gap-3 font-bold outline-none transition-colors hover:text-primary focus-visible:text-primary"
                    >
                        <span className="max-md:sr-only">Back to top</span>
                        <span className="flex size-11 items-center justify-center bg-primary text-secondary">
                            <ArrowUp className="size-5 transition-[translate] duration-300 group-hover:-translate-y-1" />
                        </span>
                    </button>
                </div>
            </div>
            <Watermark />
        </footer>
    );
}
