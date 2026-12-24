import { buildSchema, absoluteUrl, DEFAULT_OG_IMAGE, SITE_NAME, type Crumb } from "@/lib/seo";

interface SeoProps {
    title: string;
    description: string;
    /** Path of the page, starting with a slash. */
    path: string;
    image?: string;
    /** schema.org type of the page. */
    schemaType?: string;
    breadcrumbs?: Crumb[];
    /** Extra schema.org items for this page. */
    schema?: Record<string, unknown>[];
    article?: { published: string; modified: string; section?: string; tags?: string[] };
    noindex?: boolean;
}

/** All search and sharing tags for a page. React moves these into the document head. */
export default function Seo({ title, description, path, image, schemaType = "WebPage", breadcrumbs, schema = [], article, noindex = false }: SeoProps) {
    const url = absoluteUrl(path);
    const ogImage = image ? absoluteUrl(image) : DEFAULT_OG_IMAGE;
    // "<" is escaped so text from the blog can never close the script tag.
    const json = JSON.stringify(buildSchema({ title, description, path, schemaType, breadcrumbs, extra: schema })).replace(/</g, "\\u003c");

    if (noindex) {
        return (
            <>
                <title>{title}</title>
                <meta name="description" content={description} />
                <meta name="robots" content="noindex, follow" />
            </>
        );
    }

    return (
        <>
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
            <link rel="canonical" href={url} />

            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content={article ? "article" : "website"} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:image:alt" content={title} />
            {!image && <meta property="og:image:width" content="1200" />}
            {!image && <meta property="og:image:height" content="630" />}

            {article && <meta property="article:published_time" content={article.published} />}
            {article && <meta property="article:modified_time" content={article.modified} />}
            {article?.section && <meta property="article:section" content={article.section} />}
            {article?.tags?.map((tag) => <meta key={tag} property="article:tag" content={tag} />)}

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />

            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
        </>
    );
}
