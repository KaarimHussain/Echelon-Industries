import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { useSettledInView } from "@/hooks/use-settled-in-view";

const VIDEO_ID = "HQgzcsIXZ8c";
const EMBED_URL = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&playsinline=1&enablejsapi=1`;

export default function VideoPreview() {
    const frameRef = useRef<HTMLDivElement>(null);
    const playerRef = useRef<HTMLIFrameElement>(null);
    const { inView, settled } = useSettledInView(frameRef);

    // Pauses the player while it is off screen.
    useEffect(() => {
        const command = { event: "command", func: inView ? "playVideo" : "pauseVideo", args: "" };
        playerRef.current?.contentWindow?.postMessage(JSON.stringify(command), "https://www.youtube.com");
    }, [inView]);

    return (
        <section className="overflow-hidden bg-white pb-20 pt-4 md:pb-28 md:pt-8">
            <div className="container mx-auto page-gutter">
                <Reveal className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-6">
                        <p className="mb-3 text-lg font-semibold text-primary-deep">Videos</p>
                        <h2 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-secondary md:text-6xl">See our work on video</h2>
                    </div>
                    <div className="lg:col-span-5 lg:col-start-8">
                        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                            See our HVACR, fire fighting and lift work for textile, automobile and infrastructure clients in Pakistan and the Middle East.
                        </p>
                        <a
                            href="https://www.youtube.com/@EchelonIndustries"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 group inline-flex items-center gap-2 border-b-2 border-primary pb-1 text-base font-semibold text-primary-deep transition-colors hover:text-secondary md:text-lg"
                        >
                            Visit Our Channel <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                        </a>
                    </div>
                </Reveal>

                <Reveal>
                    <div ref={frameRef} className="relative aspect-video w-full overflow-clip bg-secondary">
                        <img
                            src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                        {settled && (
                            <iframe
                                ref={playerRef}
                                className="absolute inset-0 h-full w-full"
                                src={EMBED_URL}
                                title="Echelon Industries showcase video"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        )}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
