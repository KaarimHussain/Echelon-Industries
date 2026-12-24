import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { InitialDataContext, type InitialData } from "./lib/initial-data";
import { locations } from "./data/Locations";
import { productCategories } from "./data/ProductCategories";

/** Every fixed page, with the source file whose script it needs. Blog articles are added by the build script. */
export const pages: { path: string; view: string }[] = [
    { path: "/", view: "Home" },
    { path: "/about", view: "WhyChooseUs" },
    { path: "/products", view: "Products" },
    ...productCategories.map(({ slug }) => ({ path: `/products/${slug}`, view: "Products" })),
    { path: "/industries", view: "Industries" },
    { path: "/projects", view: "OurProjects" },
    { path: "/locations", view: "Locations" },
    ...locations.map(({ slug }) => ({ path: `/locations/${slug}`, view: "Location" })),
    { path: "/brands", view: "OurBrandsAndPartners" },
    { path: "/company-profile", view: "Company-Profile" },
    { path: "/blog", view: "Blog" },
    { path: "/contact", view: "ContactUs" },
];

export async function render(path: string, initialData: InitialData): Promise<string> {
    // React keeps going after an error and leaves a gap in the page, so collect errors and stop the build.
    const errors: unknown[] = [];
    const { prelude } = await prerenderToNodeStream(
        <StrictMode>
            <InitialDataContext value={initialData}>
                <StaticRouter location={path}>
                    <App />
                </StaticRouter>
            </InitialDataContext>
        </StrictMode>,
        // Keeps each page as one piece of HTML instead of hidden chunks that a script moves into place.
        { progressiveChunkSize: Infinity, onError: (error) => { errors.push(error); } },
    );
    let html = "";
    for await (const chunk of prelude as unknown as AsyncIterable<Uint8Array | string>) html += chunk;
    if (errors.length) throw new Error(`${path} failed to render`, { cause: errors[0] });
    return html;
}
