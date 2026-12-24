import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import Logo from "@/components/Logo";
import { categoryPath } from "@/data/ProductCategories";
import { cn } from "@/lib/utils";

interface NavItem {
    title: string;
    link?: string;
    /** Paths that mark this item as the current page. */
    match: string;
    children?: { title: string; link: string }[];
}

const NAV_ITEMS: NavItem[] = [
    { title: "Home", link: "/", match: "^/$" },
    {
        title: "Our Company",
        match: "^/(about|brands|industries|locations|company-profile)",
        children: [
            { title: "About Us", link: "/about" },
            { title: "Industries", link: "/industries" },
            { title: "Where We Work", link: "/locations" },
            { title: "Our Brands", link: "/brands" },
            { title: "Company Profile", link: "/company-profile" },
        ],
    },
    {
        title: "Products",
        match: "^/products",
        children: [
            { title: "All Products", link: "/products" },
            { title: "Fire Pumps", link: categoryPath("Fire Pumps") },
            { title: "Valves", link: categoryPath("Valves") },
            { title: "Lifts & Elevators", link: categoryPath("Lifts and Elevators") },
            { title: "Personal Protective Equipment", link: categoryPath("Personal Protective Equipment") },
            { title: "MS Pipes", link: categoryPath("MS Pipes") },
        ],
    },
    { title: "Our Projects", link: "/projects", match: "^/projects" },
    { title: "Blog", link: "/blog", match: "^/blog" },
    { title: "Contact Us", link: "/contact", match: "^/contact" },
];

/** Pages that open with a dark hero the navbar can sit on top of. */
const HERO_PAGES = /^\/($|about|brands|industries|locations|projects|products|contact|blog)/;

export default function Navbar() {
    const { pathname, search } = useLocation();
    // Watches a strip at the top of the page instead of listening to every scroll event.
    const topRef = useRef<HTMLDivElement>(null);
    const scrolled = !useInView(topRef, { initial: true });
    const [openedAt, setOpenedAt] = useState<string | null>(null);

    // The mobile menu belongs to the page it was opened on, so navigating closes it.
    const location = pathname + search;
    const isOpen = openedAt === location;
    const hasHero = HERO_PAGES.test(pathname);
    const solid = scrolled || isOpen || !hasHero;

    const linkClass = (active: boolean) => cn(
        "relative flex items-center gap-1 py-2 text-[15px] font-semibold outline-none transition-colors duration-300 focus-visible:underline focus-visible:underline-offset-8",
        solid ? "text-secondary hover:text-primary-deep" : "text-white hover:text-primary",
        active && solid && "text-primary-deep",
    );

    return (
        <>
            <div ref={topRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-10" />
            <header
                className={cn(
                    "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500",
                    solid ? "border-border bg-white shadow-[0_8px_30px_-16px_rgba(16,32,44,0.25)]" : "border-transparent bg-transparent",
                )}
            >
                <nav aria-label="Main" className="container mx-auto page-gutter">
                    <div className={cn("flex h-20 items-center justify-between transition-[translate] duration-500 ease-out", !solid && "lg:translate-y-4")}>
                        <Link to="/" aria-label="Echelon Industries home" className="relative block shrink-0">
                            <Logo
                                variant="light"
                                className={cn("h-9 origin-left transition-[opacity,scale] duration-500", solid ? "opacity-0" : "opacity-100 xl:scale-120")}
                            />
                            <Logo
                                variant="dark"
                                className={cn("absolute left-0 top-0 h-9 origin-left transition-[opacity,scale] duration-500", solid ? "opacity-100" : "opacity-0 xl:scale-120")}
                            />
                        </Link>

                        <div className="hidden select-none items-center gap-5 lg:flex xl:gap-8">
                            {NAV_ITEMS.map((item) => {
                                const active = new RegExp(item.match).test(pathname);
                                const underline = active && (
                                    <motion.span layoutId="nav-underline" className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                                );

                                if (!item.children) {
                                    return (
                                        <Link key={item.title} to={item.link!} aria-current={active ? "page" : undefined} className={linkClass(active)}>
                                            {item.title}
                                            {underline}
                                        </Link>
                                    );
                                }

                                return (
                                    <DropdownMenu key={item.title} modal={false}>
                                        <DropdownMenuTrigger className={cn(linkClass(active), "group cursor-pointer")}>
                                            {item.title}
                                            <ChevronDown className="size-4 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                                            {underline}
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="start" sideOffset={12} className="min-w-52 border-border bg-white p-2">
                                            {item.children.map((child) => (
                                                <DropdownMenuItem key={child.title} asChild className="cursor-pointer px-3 py-2.5 font-medium text-secondary focus:bg-surface focus:text-primary-deep">
                                                    <Link to={child.link}>{child.title}</Link>
                                                </DropdownMenuItem>
                                            ))}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                );
                            })}
                        </div>

                        <div className="flex items-center gap-4">
                            <Link
                                to="/contact"
                                className={cn(
                                    "hidden bg-primary px-6 py-3 text-sm font-bold text-secondary transition-colors duration-300 active:translate-y-px sm:block",
                                    solid ? "hover:bg-secondary hover:text-white" : "hover:bg-white hover:text-secondary",
                                )}
                            >
                                Get In Touch
                            </Link>
                            <button
                                type="button"
                                onClick={() => setOpenedAt(isOpen ? null : location)}
                                aria-label="Toggle menu"
                                aria-expanded={isOpen}
                                className={cn("p-2 transition-colors duration-300 lg:hidden", solid ? "text-secondary" : "text-white")}
                            >
                                {isOpen ? <X className="size-7" /> : <Menu className="size-7" />}
                            </button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden lg:hidden"
                            >
                                <div className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border pb-6 pt-2">
                                    {NAV_ITEMS.map((item, index) => (
                                        <motion.div
                                            key={item.title}
                                            initial={{ x: -16, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 0.05 * index }}
                                            className="border-b border-border"
                                        >
                                            {item.children ? (
                                                <details className="group">
                                                    <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-semibold text-secondary [&::-webkit-details-marker]:hidden">
                                                        {item.title}
                                                        <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
                                                    </summary>
                                                    <div className="flex flex-col pb-3 pl-4">
                                                        {item.children.map((child) => (
                                                            <Link key={child.title} to={child.link} onClick={() => setOpenedAt(null)} className="py-2 text-muted-foreground">
                                                                {child.title}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </details>
                                            ) : (
                                                <Link to={item.link!} onClick={() => setOpenedAt(null)} className="block py-3.5 font-semibold text-secondary">
                                                    {item.title}
                                                </Link>
                                            )}
                                        </motion.div>
                                    ))}
                                    <Link to="/contact" onClick={() => setOpenedAt(null)} className="mt-5 block bg-primary py-4 text-center font-bold text-secondary">
                                        Get In Touch
                                    </Link>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </nav>
            </header>
            {!hasHero && <div aria-hidden="true" className="h-20" />}
        </>
    );
}
