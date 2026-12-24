import type { Project } from "@/data/Projects";
import { Photo } from "./Page";

/** Finished projects with every detail written out below the photo. */
export default function ProjectList({ projects }: { projects: Project[] }) {
    return (
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map(({ title, image, product, consultant, contractor, brand }) => (
                <li key={title} className="border border-border bg-white p-4">
                    <Photo src={image} alt={`${title}: ${product.toLowerCase()}`} className="aspect-[4/3]" />
                    <h3 className="mt-4 text-xl md:text-2xl">{title}</h3>
                    <dl className="mt-3 space-y-1">
                        {([["We supplied", product], ["Brand", brand], ["Consultant", consultant], ["Contractor", contractor]] as const).map(([label, value]) => value && (
                            <div key={label}><dt className="inline font-bold">{label}:</dt> <dd className="inline">{value}</dd></div>
                        ))}
                    </dl>
                </li>
            ))}
        </ul>
    );
}
