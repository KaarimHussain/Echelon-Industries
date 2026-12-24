import { useState } from "react";
import { buttonClass } from "@/lib/button-class";
import { Section } from "./Page";

const VIDEO_ID = "HQgzcsIXZ8c";

/** The video starts only when the visitor asks for it. */
export default function VideoPreview() {
    const [playing, setPlaying] = useState(false);

    return (
        <Section title="See Our Work on Video" intro="See our HVACR, fire fighting and lift work for textile, automobile and infrastructure clients in Pakistan and the Middle East.">
            <div className="aspect-video max-w-4xl border border-border bg-white p-2">
                {playing ? (
                    <iframe
                        className="h-full w-full"
                        src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&playsinline=1&rel=0`}
                        title="Echelon Industries video"
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                    />
                ) : (
                    <img src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`} alt="First picture of the Echelon Industries video" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                )}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
                <button type="button" onClick={() => setPlaying(!playing)} className={buttonClass()}>{playing ? "Stop the Video" : "Play the Video"}</button>
                <a href="https://www.youtube.com/@EchelonIndustries" target="_blank" rel="noopener noreferrer" className="text-link py-2">See all our videos on YouTube</a>
            </div>
        </Section>
    );
}
