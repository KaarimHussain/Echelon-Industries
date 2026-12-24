import { Link } from "react-router-dom";
import { formatDate } from "@/lib/blog-api";
import type { BlogPost } from "@/types/blog";
import { Photo } from "./Page";

/** Articles one below the other, with the picture on the left. */
export default function PostList({ posts }: { posts: BlogPost[] }) {
    return (
        <ul>
            {posts.map((post) => (
                <li key={post.id} className="grid gap-6 border-b border-border py-7 first:pt-0 md:grid-cols-[18rem_1fr]">
                    {post.coverImageUrl
                        ? <Photo src={post.coverImageUrl} alt="" className="aspect-[16/9] self-start" />
                        : <span className="hidden md:block" />}
                    <div>
                        <h3 className="text-2xl"><Link to={`/blog/${post.slug}`} className="text-link">{post.title}</Link></h3>
                        <p className="mt-2 text-base text-muted-foreground">
                            {formatDate(post.publishedAt)}{post.readingTime && `, ${post.readingTime} minutes to read`}{post.category && `, ${post.category}`}
                        </p>
                        {post.excerpt && <p className="mt-3">{post.excerpt}</p>}
                    </div>
                </li>
            ))}
        </ul>
    );
}
