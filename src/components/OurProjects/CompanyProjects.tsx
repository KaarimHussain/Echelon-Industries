import { Reveal } from "@/components/Motion";
import { projects } from "@/data/Projects";

export default function CompanyProjects() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">

            <div className="container mx-auto page-gutter">
                <Reveal
                    className="mb-20 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div>
                        <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
                            <div className="w-12 h-[2px] bg-primary"></div>
                            <span className="text-primary-deep font-bold tracking-[0.2em] uppercase text-xs">Completed work</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-black text-secondary leading-none uppercase">
                            Our Key <br />
                            <span className="text-primary">Projects</span>
                        </h2>
                    </div>
                    <p className="max-w-md text-zinc-500 text-lg border-l-2 border-zinc-100 pl-6 hidden md:block">
                        Fire protection, lift and drainage work for hospitals, malls, colleges and offices across Pakistan.
                    </p>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-y-12 gap-x-8">
                    {projects.map((project, index) => (
                        <Reveal
                            key={index}
                            delay={(index % 4) * 0.1}
                            className="flex flex-col group cursor-default"
                        >
                            <div className="relative aspect-[11/10] overflow-hidden rounded-sm mb-6 bg-surface">
                                <img
                                    src={project.image}
                                    alt={`${project.title}: ${project.product.toLowerCase()}`}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover transition-[scale] duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4">
                                    <div className="bg-white px-3 py-1 rounded-full text-[10px] font-bold text-secondary uppercase tracking-wider shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        Project #{index + 1}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col flex-grow">
                                <h3 className="text-xl font-extrabold text-secondary mb-3 leading-tight group-hover:text-primary-deep transition-colors duration-300">
                                    {project.title}
                                </h3>

                                <div className="mt-auto space-y-4">
                                    {project.product && (
                                        <div className="flex flex-col gap-1">
                                            <span className="text-[10px] uppercase tracking-widest text-primary-deep font-black">Product</span>
                                            <span className="text-sm text-zinc-600 font-medium leading-relaxed">{project.product}</span>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-100">
                                        {(project.consultant || project.contractor) && (
                                            <div className="flex flex-col gap-1">
                                                <span className="text-[9px] uppercase tracking-widest text-zinc-400 font-bold">
                                                    {project.consultant ? "Consultant" : "Contractor"}
                                                </span>
                                                <span className="text-[11px] text-secondary font-bold truncate">
                                                    {project.consultant || project.contractor}
                                                </span>
                                            </div>
                                        )}
                                        {project.brand && (
                                            <div className="flex flex-col gap-1">
                                                <span className="text-[9px] uppercase tracking-widest text-zinc-400 font-bold">Brand</span>
                                                <span className="text-[11px] text-primary-deep font-black truncate">{project.brand}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
