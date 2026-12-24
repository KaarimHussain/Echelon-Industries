import { Link } from "react-router-dom";
import { locations } from "@/data/Locations";
import { categoryPath } from "@/data/ProductCategories";
import { Email, FullAddress, PhoneNumber, SecondaryPhoneNumber, SocialLinks, phoneLink } from "./Content";
import Logo from "./Logo";
import { EmailText } from "./Page";

const MENUS = [
    {
        title: "Pages",
        links: [
            { title: "Home", link: "/" },
            { title: "About Us", link: "/about" },
            { title: "Our Projects", link: "/projects" },
            { title: "Industries", link: "/industries" },
            { title: "Brands and Partners", link: "/brands" },
            { title: "Company Profile", link: "/company-profile" },
            { title: "Articles", link: "/blog" },
            { title: "Contact Us", link: "/contact" },
        ],
    },
    {
        title: "Products",
        links: [
            { title: "All Products", link: "/products" },
            { title: "Fire Pumps", link: categoryPath("Fire Pumps") },
            { title: "Valves", link: categoryPath("Valves") },
            { title: "Lifts and Elevators", link: categoryPath("Lifts and Elevators") },
            { title: "Safety Equipment", link: categoryPath("Personal Protective Equipment") },
            { title: "MS Pipes", link: categoryPath("MS Pipes") },
        ],
    },
    {
        title: "Cities",
        links: [
            ...locations.map(({ city, slug }) => ({ title: city, link: `/locations/${slug}` })),
            { title: "All Cities", link: "/locations" },
        ],
    },
];

const linkClass = "inline-block py-1.5 text-white underline underline-offset-4 hover:bg-white hover:text-secondary";
const newsletter = `mailto:${Email}?subject=${encodeURIComponent("Newsletter subscription")}&body=${encodeURIComponent("Please add me to the Echelon Industries newsletter.")}`;

export default function Footer() {
    return (
        <footer className="no-print border-t-4 border-primary bg-secondary text-white">
            <div className="wrap grid gap-x-10 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
                {MENUS.map((menu) => (
                    <nav key={menu.title} aria-label={`Footer: ${menu.title}`}>
                        <h2 className="mb-3 text-2xl text-white">{menu.title}</h2>
                        <ul>
                            {menu.links.map((item) => <li key={item.title}><Link to={item.link} className={linkClass}>{item.title}</Link></li>)}
                        </ul>
                    </nav>
                ))}

                <div>
                    <h2 className="mb-3 text-2xl text-white">Contact</h2>
                    <ul>
                        <li><a href={phoneLink(PhoneNumber)} className={linkClass}>{PhoneNumber}</a></li>
                        <li><a href={phoneLink(SecondaryPhoneNumber)} className={linkClass}>{SecondaryPhoneNumber}</a></li>
                        <li><a href={`mailto:${Email}`} className={linkClass}><EmailText email={Email} /></a></li>
                        <li><address className="py-1.5 not-italic">{FullAddress}</address></li>
                        <li><a href={newsletter} className={linkClass}>Get our newsletter by email</a></li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/40">
                <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-5 py-7">
                    <Logo variant="light" className="h-10" />
                    <p>Follow us:{" "}
                        {SocialLinks.map(({ label, link }) => <a key={label} href={link} target="_blank" rel="noopener noreferrer" className={`${linkClass} ml-3`}>{label}</a>)}
                    </p>
                    <a href="#top" className={linkClass}>Back to the top</a>
                    <p>{new Date().getFullYear()} All Rights Reserved By Echelon Industries</p>
                </div>
            </div>
        </footer>
    );
}
