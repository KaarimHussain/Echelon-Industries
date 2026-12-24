import type { ReactNode } from "react";
import { preload } from "react-dom";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { Crumb } from "@/lib/seo";

/** One block of a page: a ruled heading, an optional introduction, then the content. */
export function Section({ title, intro, id, tinted = false, children }: { title: string; intro?: ReactNode; id?: string; tinted?: boolean; children: ReactNode }) {
    return (
        <section id={id} className={cn("scroll-mt-4 py-12 md:py-14", tinted && "border-y border-border bg-surface")}>
            <div className="wrap">
                <h2 className="border-b-4 border-double border-primary-deep pb-3 text-3xl md:text-4xl">{title}</h2>
                {intro && <p className="mt-5 max-w-[68ch]">{intro}</p>}
                <div className="mt-8">{children}</div>
            </div>
        </section>
    );
}

/** An email address that, when it does not fit on one line, breaks after the @. */
export function EmailText({ email }: { email: string }) {
    const [name, domain] = email.split("@");
    return <>{name}@<wbr />{domain}</>;
}

/** A photo in a plain white frame. */
export function Photo({ src, srcSet, sizes, alt, className, contain = false }: { src: string; srcSet?: string; sizes?: string; alt: string; className?: string; contain?: boolean }) {
    return (
        <span className={cn("block border border-border bg-white p-2", className)}>
            <img src={src} srcSet={srcSet} sizes={sizes} alt={alt} loading="lazy" decoding="async" className={cn("block h-full w-full", contain ? "object-contain" : "object-cover")} />
        </span>
    );
}

interface PageHeaderProps {
    title: string;
    text: ReactNode;
    image?: string;
    imageAlt?: string;
    /** The way back to the home page. The last entry is this page. Left out on the home page only. */
    trail?: Crumb[];
    children?: ReactNode;
}

/** Top of every page: where you are, the page title, one short explanation and a photo. */
export function PageHeader({ title, text, image, imageAlt = "", trail, children }: PageHeaderProps) {
    if (image) preload(image, { as: "image", fetchPriority: "high" });

    return (
        <div className="border-b border-border bg-surface">
            <div className="wrap py-8 md:py-10">
                {trail && (
                    <nav aria-label="Breadcrumb" className="mb-6">
                        <ol className="flex flex-wrap items-center gap-x-3">
                            <li>You are here:</li>
                            {trail.map((crumb, index) => (
                                <li key={crumb.path} className="flex items-center gap-3">
                                    {index > 0 && <span aria-hidden="true">&gt;</span>}
                                    {index === trail.length - 1
                                        ? <span aria-current="page" className="font-bold">{crumb.name}</span>
                                        : <Link to={crumb.path} className="text-link py-2">{crumb.name}</Link>}
                                </li>
                            ))}
                        </ol>
                    </nav>
                )}
                <div className={cn("grid items-center gap-8", image && "lg:grid-cols-2 lg:gap-12")}>
                    <div>
                        <h1 className="text-4xl leading-tight md:text-5xl md:leading-tight">{title}</h1>
                        <p className="mt-5 max-w-[62ch] text-xl leading-relaxed">{text}</p>
                        {children && <div className="mt-7 flex flex-wrap gap-4">{children}</div>}
                    </div>
                    {image && (
                        <span className="block border border-border bg-white p-2">
                            <img src={image} alt={imageAlt} fetchPriority="high" className="block aspect-[16/10] w-full object-cover" />
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
