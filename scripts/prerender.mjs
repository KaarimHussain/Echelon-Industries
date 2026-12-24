/*
 * Runs after the Vite builds. Writes real HTML for every page into dist, so search engines and
 * link previews see the content without running JavaScript. Also writes 404.html and sitemap.xml.
 *
 * Pages go in dist/_pages and public/.htaccess maps addresses to them. They cannot sit at their own
 * address, because /products would then be both a page and a folder.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { loadEnv } from "vite";

process.env.NODE_ENV = "production";

const root = process.cwd();
const distFlag = process.argv.indexOf("--dist");
const dist = path.resolve(root, distFlag > 0 ? process.argv[distFlag + 1] : "dist");
const serverBuild = path.resolve(root, "node_modules/.prerender");
const SITE_URL = "https://echelonindustries.net";

const { render, pages } = await import(pathToFileURL(path.join(serverBuild, "entry-server.js")).href);
const env = loadEnv("production", root, "VITE_");
const manifest = JSON.parse(readFileSync(path.join(dist, ".vite/manifest.json"), "utf8"));
const template = readFileSync(path.join(dist, "index.html"), "utf8");

async function blogApi(pathname) {
    const response = await fetch(`${env.VITE_BLOG_API_URL}${pathname}`, {
        headers: { Authorization: `Bearer ${env.VITE_BLOG_API_TOKEN}` },
        signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new Error(`${pathname} answered ${response.status}`);
    return response.json();
}

/** The blog list page plus every article. The site still builds if the blog is unreachable. */
async function loadBlog() {
    if (!env.VITE_BLOG_API_URL || !env.VITE_BLOG_API_TOKEN) {
        console.warn("prerender: blog settings are missing, so articles are not prerendered");
        return { firstPage: undefined, posts: [] };
    }
    try {
        const firstPage = await blogApi("/posts?limit=12");
        const summaries = [...firstPage.data];
        for (let cursor = firstPage.nextCursor; cursor;) {
            const next = await blogApi(`/posts?limit=20&cursor=${encodeURIComponent(cursor)}`);
            summaries.push(...next.data);
            cursor = next.nextCursor;
        }
        const posts = [];
        for (let i = 0; i < summaries.length; i += 4) {
            const batch = summaries.slice(i, i + 4).map(({ slug }) => blogApi(`/posts/${encodeURIComponent(slug)}`));
            posts.push(...(await Promise.all(batch)).map((item) => item.data));
        }
        return { firstPage, posts };
    } catch (error) {
        console.warn(`prerender: could not load the blog (${error.message}), so articles are not prerendered`);
        return { firstPage: undefined, posts: [] };
    }
}

/** Scripts a page needs beyond the main bundle, so the browser can fetch them straight away. */
function modulePreloads(view) {
    const files = new Set();
    const visit = (key) => {
        const entry = manifest[key];
        if (!entry || entry.isEntry || files.has(entry.file)) return;
        files.add(entry.file);
        entry.imports?.forEach(visit);
    };
    visit(`src/views/${view}.tsx`);
    return [...files].map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`).join("");
}

const HEAD_TAG = /^(?:<title[^>]*>[\s\S]*?<\/title>|<(?:meta|link)\b[^>]*>)/;

async function buildPage(address, view, initialData = {}) {
    let body = await render(address, initialData);
    // React puts the head tags first, ahead of the page itself.
    let head = "";
    for (let match = HEAD_TAG.exec(body); match; match = HEAD_TAG.exec(body)) {
        head += match[0];
        body = body.slice(match[0].length);
    }
    if (!head.includes("<title>")) throw new Error(`${address} has no title`);
    const data = Object.keys(initialData).length
        ? `<script id="initial-data" type="application/json">${JSON.stringify(initialData).replace(/</g, "\\u003c")}</script>`
        : "";
    // Replacement functions are used because article text can contain "$&" and similar.
    return template
        .replace("</head>", () => `${head}${modulePreloads(view)}</head>`)
        .replace('<div id="root"></div>', () => `<div id="root" data-path="${address}">${body}</div>${data}`);
}

function write(file, contents) {
    const target = path.join(dist, file);
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, contents);
}

const { firstPage, posts } = await loadBlog();
const summary = ({ contentHtml: _contentHtml, ...post }) => post;
const sitemap = [];

for (const page of pages) {
    const initialData = page.path === "/blog" && firstPage
        ? { posts: firstPage.data.map(summary), nextCursor: firstPage.nextCursor }
        : {};
    const html = await buildPage(page.path, page.view, initialData);
    if (page.path !== "/") write(`_pages${page.path}.html`, html);
    else write("index.html", html);
    sitemap.push({ path: page.path });
}

for (const post of posts) {
    // The slug becomes a file name, so refuse anything that could leave the folder.
    if (!/^[\w-]+$/.test(post.slug)) {
        console.warn(`prerender: skipped an article with an unusual address: ${post.slug}`);
        continue;
    }
    const related = posts.filter((item) => item.slug !== post.slug).slice(0, 3).map(summary);
    write(`_pages/blog/${post.slug}.html`, await buildPage(`/blog/${post.slug}`, "BlogPost", { post, related }));
    sitemap.push({ path: `/blog/${post.slug}`, lastmod: new Date(post.updatedAt || post.publishedAt).toISOString() });
}

write("404.html", await buildPage("/404", "NotFound"));
// Used for articles published after this build. The browser loads them from the blog itself.
write("_pages/_app.html", template);

const urls = sitemap.map(({ path: address, lastmod }) =>
    `  <url><loc>${encodeURI(SITE_URL + address)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`);

rmSync(path.join(dist, ".vite"), { recursive: true, force: true });
if (existsSync(serverBuild)) rmSync(serverBuild, { recursive: true, force: true });
console.log(`prerender: wrote ${pages.length} pages, ${posts.length} articles, 404.html and sitemap.xml`);
