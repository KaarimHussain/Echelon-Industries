import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import CtaBanner from "@/components/CtaBanner";
import EchIndusButton from "@/components/Button";
import { PageHeader, Section } from "@/components/Page";
import PostList from "@/components/PostList";
import { fetchPostBySlug, fetchPosts, formatDate, shorten, stripHtml } from "@/lib/blog-api";
import { useInitialData } from "@/lib/initial-data";
import { absoluteUrl, DEFAULT_OG_IMAGE, publisherRef } from "@/lib/seo";
import type { BlogPost } from "@/types/blog";

export default function BlogPostPage() {
    const { slug } = useParams<{ slug: string }>();
    const initial = useInitialData();
    const stored = initial.post?.slug === slug ? initial : undefined;
    const [post, setPost] = useState<BlogPost | null>(stored?.post ?? null);
    const [related, setRelated] = useState<BlogPost[]>(stored?.related ?? []);
    const [loading, setLoading] = useState(!stored);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!slug) return;
        if (!stored) {
            setLoading(true);
            setPost(null);
        }
        setError(null);

        fetchPostBySlug(slug)
            .then(async p => {
                setPost(p);
                const res = await fetchPosts(4);
                setRelated(res.data.filter(r => r.slug !== slug).slice(0, 3));
            })
            // An article stored in the page stays visible if the refresh fails.
            .catch(() => { if (!stored) setError("The article may have been moved or removed."); })
            .finally(() => setLoading(false));
    }, [slug, stored]);

    if (loading) return <p className="wrap min-h-screen py-16 text-2xl">Loading the article, please wait.</p>;

    if (error || !post) {
        return (
            <>
                <Seo title="Article not found | Echelon Industries" description="This article does not exist." path="/404" noindex />
                <PageHeader title="We could not find that article" text={error}>
                    <EchIndusButton to="/blog" text="See All Articles" />
                </PageHeader>
            </>
        );
    }

    const excerpt = shorten(post.meta_description || post.excerpt || (post.contentHtml ? stripHtml(post.contentHtml) : ""));
    const path = `/blog/${post.slug}`;
    const breadcrumbs = [{ name: "Home", path: "/" }, { name: "Articles", path: "/blog" }, { name: post.title, path }];
    const published = new Date(post.publishedAt).toISOString();
    const modified = new Date(post.updatedAt || post.publishedAt).toISOString();
    const baseTitle = post.meta_title || post.title;
    // Long titles are cut off in search results, so the company name is added only where it fits.
    const title = baseTitle.length <= 40 && !baseTitle.includes("Echelon") ? `${baseTitle} | Echelon Industries` : baseTitle;

    return (
        <>
            <Seo
                title={title}
                description={excerpt}
                path={path}
                image={post.coverImageUrl}
                breadcrumbs={breadcrumbs}
                article={{ published, modified, section: post.category, tags: post.tags }}
                schema={[{
                    "@type": "BlogPosting",
                    headline: post.title,
                    description: excerpt,
                    url: absoluteUrl(path),
                    datePublished: published,
                    dateModified: modified,
                    image: post.coverImageUrl || DEFAULT_OG_IMAGE,
                    author: post.author ? { "@type": "Person", name: post.author.name } : publisherRef,
                    publisher: publisherRef,
                    mainEntityOfPage: { "@id": `${absoluteUrl(path)}#webpage` },
                    ...(post.tags?.length && { keywords: post.tags.join(", ") }),
                }]}
            />

            <article>
                <PageHeader title={post.title} text={post.excerpt} trail={breadcrumbs}>
                    <p className="font-bold">
                        {formatDate(post.publishedAt)}{post.readingTime && `, ${post.readingTime} minutes to read`}{post.category && `, ${post.category}`}
                    </p>
                </PageHeader>
                <div className="wrap py-12">
                    <div className="mx-auto max-w-[72ch]">
                        {post.coverImageUrl && <img src={post.coverImageUrl} alt="" fetchPriority="high" className="mb-10 block w-full border border-border bg-white p-2" />}
                        {post.contentHtml && (
                            <div
                                className="prose max-w-none text-lg leading-relaxed text-foreground prose-headings:text-secondary prose-h2:text-3xl prose-h3:text-2xl prose-a:font-bold prose-a:text-primary-deep prose-a:underline prose-a:decoration-2 prose-a:underline-offset-4 prose-strong:text-secondary prose-blockquote:border-l-8 prose-blockquote:border-primary-deep prose-blockquote:bg-surface prose-blockquote:px-6 prose-blockquote:py-2 prose-blockquote:not-italic prose-blockquote:text-foreground prose-li:marker:text-secondary"
                                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
                            />
                        )}
                        {post.tags && post.tags.length > 0 && <p className="mt-10 border-t border-border pt-5"><strong>Subjects:</strong> {post.tags.join(", ")}</p>}
                        <EchIndusButton variant="plain" to="/blog" text="Back to All Articles" className="mt-8" />
                    </div>
                </div>
            </article>
            {related.length > 0 && <Section title="More Articles" tinted><PostList posts={related} /></Section>}
            <CtaBanner />
        </>
    );
}
