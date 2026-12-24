import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Seo from "@/components/Seo";
import CtaBanner from "@/components/CtaBanner";
import { Calendar, Clock, ArrowLeft, ArrowRight } from "lucide-react";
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
            .catch(() => { if (!stored) setError("Post not found or unavailable."); })
            .finally(() => setLoading(false));
    }, [slug, stored]);

    if (loading) return <BlogPostSkeleton />;

    if (error || !post) {
        return (
            <div className="min-h-screen bg-secondary flex flex-col items-center justify-center gap-6 px-5">
                <Seo title="Article not found | Echelon Industries" description="This article does not exist." path="/404" noindex />
                <h1 className="text-3xl font-black text-white">Post Not Found</h1>
                <p className="text-white">{error}</p>
                <Link to="/blog" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                    <ArrowLeft className="w-4 h-4" /> Back to Blog
                </Link>
            </div>
        );
    }

    const excerpt = shorten(post.meta_description || post.excerpt || (post.contentHtml ? stripHtml(post.contentHtml) : ""));
    const path = `/blog/${post.slug}`;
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
                breadcrumbs={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path }]}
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

            <article className="bg-white">
                {/* Hero */}
                <div className="relative bg-secondary overflow-hidden min-h-[560px] flex items-end">
                    {post.coverImageUrl && (
                        <img
                            src={post.coverImageUrl}
                            alt={post.title}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/75 to-secondary/35" />
                    <div className="relative z-10 container mx-auto page-gutter pb-14 pt-36">
                        <Link
                            to="/blog"
                            className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-8 hover:gap-3 transition-all duration-200"
                        >
                            <ArrowLeft className="w-4 h-4" /> Back to Blog
                        </Link>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-white font-medium mb-5">
                            <span className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5" />
                                {formatDate(post.publishedAt)}
                            </span>
                            {post.readingTime && (
                                <span className="flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5" />
                                    {post.readingTime} min read
                                </span>
                            )}
                            {post.category && (
                                <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
                                    {post.category}
                                </span>
                            )}
                        </div>

                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight max-w-4xl">
                            {post.title}
                        </h1>

                        {post.excerpt && (
                            <p className="mt-5 text-zinc-300 text-lg leading-relaxed max-w-3xl">
                                {post.excerpt}
                            </p>
                        )}
                    </div>
                </div>

                {/* Article body */}
                <div className="container mx-auto page-gutter py-16">
                    <div className="max-w-3xl mx-auto">

                        {post.tags && post.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-10">
                                {post.tags.map(tag => (
                                    <span key={tag} className="bg-zinc-100 text-zinc-600 text-xs font-semibold px-3 py-1 rounded-full">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        {post.contentHtml && (
                            <div
                                className="
                                    prose prose-zinc prose-lg max-w-none
                                    prose-headings:font-black prose-headings:text-secondary
                                    prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:mt-12 prose-h2:mb-4
                                    prose-h3:text-xl prose-h3:mt-8
                                    prose-p:text-zinc-600 prose-p:leading-relaxed prose-p:my-4
                                    prose-a:text-primary-deep prose-a:no-underline hover:prose-a:underline
                                    prose-strong:text-secondary
                                    prose-img:rounded-sm prose-img:shadow-md
                                    prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-zinc-50 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:not-italic
                                    prose-ul:text-zinc-600 prose-ol:text-zinc-600
                                    prose-li:marker:text-primary-deep
                                "
                                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
                            />
                        )}
                    </div>
                </div>

                {/* Related posts */}
                {related.length > 0 && (
                    <div className="border-t border-zinc-100 bg-zinc-50">
                        <div className="container mx-auto page-gutter py-16">
                            <h2 className="text-2xl font-black text-secondary mb-10">More Articles</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {related.map(r => (
                                    <Link key={r.id} to={`/blog/${r.slug}`} className="group flex flex-col">
                                        <div className="aspect-[16/9] overflow-hidden bg-zinc-200 rounded-sm mb-4">
                                            {r.coverImageUrl ? (
                                                <img
                                                    src={r.coverImageUrl}
                                                    alt={r.title}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-secondary/10 flex items-center justify-center">
                                                    <span className="text-primary font-bold">EI</span>
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-xs text-zinc-400 mb-1">{formatDate(r.publishedAt)}</p>
                                        <h3 className="font-bold text-secondary group-hover:text-primary-deep transition-colors line-clamp-2">
                                            {r.title}
                                        </h3>
                                        <span className="inline-flex items-center gap-1 text-primary-deep text-sm font-semibold mt-3 group-hover:gap-2 transition-all">
                                            Read <ArrowRight className="w-3 h-3" />
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </article>
            <CtaBanner />
        </>
    );
}

function BlogPostSkeleton() {
    return (
        <div className="bg-white">
            <div className="bg-secondary h-[560px] w-full" />
            <div className="animate-pulse container mx-auto page-gutter py-16">
                <div className="max-w-3xl mx-auto space-y-4">
                    <div className="h-4 bg-zinc-200 rounded w-1/4" />
                    <div className="h-8 bg-zinc-200 rounded w-3/4" />
                    <div className="h-8 bg-zinc-200 rounded w-1/2" />
                    <div className="pt-6 space-y-3">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="h-4 bg-zinc-100 rounded" style={{ width: `${70 + Math.random() * 30}%` }} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
