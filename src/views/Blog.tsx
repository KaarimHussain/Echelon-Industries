import { useEffect, useState } from "react";
import { buttonClass } from "@/lib/button-class";
import CtaBanner from "@/components/CtaBanner";
import { PageHeader, Section } from "@/components/Page";
import PostList from "@/components/PostList";
import Seo from "@/components/Seo";
import { fetchPosts } from "@/lib/blog-api";
import { useInitialData } from "@/lib/initial-data";
import type { BlogPost } from "@/types/blog";

export default function Blog() {
    const initial = useInitialData();
    const [posts, setPosts] = useState<BlogPost[]>(initial.posts ?? []);
    const [loading, setLoading] = useState(!initial.posts);
    const [error, setError] = useState<string | null>(null);
    const [nextCursor, setNextCursor] = useState<string | null>(initial.nextCursor ?? null);
    const [loadingMore, setLoadingMore] = useState(false);

    useEffect(() => {
        fetchPosts(12)
            .then((res) => {
                setPosts(res.data);
                setNextCursor(res.nextCursor);
            })
            // Posts stored in the page stay visible if the refresh fails.
            .catch(() => { if (!initial.posts) setError("We could not load the articles. Please try again later."); })
            .finally(() => setLoading(false));
    }, [initial.posts]);

    const loadMore = async () => {
        if (!nextCursor || loadingMore) return;
        setLoadingMore(true);
        try {
            const res = await fetchPosts(12, nextCursor);
            setPosts((prev) => [...prev, ...res.data]);
            setNextCursor(res.nextCursor);
            setError(null);
        } catch {
            setError("We could not load more articles. Please try again.");
        } finally {
            setLoadingMore(false);
        }
    };

    return (
        <>
            <Seo
                title="Fire Safety, Lift & HVACR Blog | Echelon Industries"
                description="Practical guidance on fire protection, lifts, HVACR and industrial safety for building owners and engineers in Pakistan."
                path="/blog"
                schemaType="Blog"
            />
            <PageHeader
                title="Articles and Advice"
                text="Practical guidance on fire protection, lifts, HVACR and industrial safety in Pakistan."
                trail={[{ name: "Home", path: "/" }, { name: "Articles", path: "/blog" }]}
            />
            <Section title="Latest Articles">
                {loading && <p className="text-xl">Loading the articles, please wait.</p>}
                {!loading && !error && posts.length === 0 && <p className="text-xl">There are no articles yet. Please come back soon.</p>}
                <PostList posts={posts} />
                {error && <p role="alert" className="mt-6 text-xl font-bold text-destructive">{error}</p>}
                {nextCursor && (
                    <button type="button" onClick={loadMore} disabled={loadingMore} className={buttonClass("plain", "mt-8")}>
                        {loadingMore ? "Loading, please wait" : "Show More Articles"}
                    </button>
                )}
            </Section>
            <CtaBanner />
        </>
    );
}
