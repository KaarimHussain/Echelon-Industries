import { Address, Email, SocialLinks } from "@/components/Content";
import { allCities } from "@/data/Locations";

export const SITE_URL = "https://echelonindustries.net";
export const SITE_NAME = "Echelon Industries";
export const SITE_DESCRIPTION =
    "Fire fighting systems, lifts, HVACR and pipework for buildings and factories in Karachi, Lahore, Islamabad and across Pakistan. Supply, installation and maintenance.";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.jpg`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export interface Crumb {
    name: string;
    path: string;
}

type Schema = Record<string, unknown>;

/** Canonical address of a page. No page address ends in a slash except the home page. */
export const absoluteUrl = (path: string) => (/^https?:/.test(path) ? path : encodeURI(`${SITE_URL}${path}`));

const organizationSchema: Schema = {
    "@type": "LocalBusiness",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon-512.png`,
    image: DEFAULT_OG_IMAGE,
    description: SITE_DESCRIPTION,
    foundingDate: "2020",
    email: Email,
    telephone: "+922135801075",
    address: {
        "@type": "PostalAddress",
        streetAddress: Address.street,
        addressLocality: Address.city,
        addressRegion: Address.region,
        postalCode: Address.postalCode,
        addressCountry: "PK",
    },
    contactPoint: ["+922135801075", "+923074441083"].map((telephone) => ({
        "@type": "ContactPoint",
        telephone,
        contactType: "sales",
        areaServed: "PK",
        availableLanguage: ["English", "Urdu"],
    })),
    areaServed: [{ "@type": "Country", name: "Pakistan" }, ...allCities.map((name) => ({ "@type": "City", name }))],
    knowsAbout: ["Fire fighting systems", "Fire alarm systems", "Elevators and escalators", "HVACR", "Industrial piping", "Drainage systems"],
    sameAs: SocialLinks.map((item) => item.link.split("?")[0]).concat("https://www.youtube.com/@EchelonIndustries"),
};

const websiteSchema: Schema = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
};

interface PageSchemaInput {
    title: string;
    description: string;
    path: string;
    schemaType: string;
    breadcrumbs?: Crumb[];
    extra: Schema[];
}

/** One linked graph per page: the business, the site, the page, its breadcrumbs and anything extra. */
export function buildSchema({ title, description, path, schemaType, breadcrumbs, extra }: PageSchemaInput) {
    const url = absoluteUrl(path);
    const graph: Schema[] = [
        organizationSchema,
        websiteSchema,
        {
            "@type": schemaType,
            "@id": `${url}#webpage`,
            url,
            name: title,
            description,
            inLanguage: "en",
            isPartOf: { "@id": WEBSITE_ID },
            about: { "@id": ORGANIZATION_ID },
        },
    ];
    if (breadcrumbs) {
        graph.push({
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbs.map((crumb, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: crumb.name,
                item: absoluteUrl(crumb.path),
            })),
        });
    }
    return { "@context": "https://schema.org", "@graph": [...graph, ...extra] };
}

export const publisherRef = { "@id": ORGANIZATION_ID };

export const itemList = (name: string, items: { name: string; url?: string; image?: string }[]): Schema => ({
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        ...(item.url && { url: absoluteUrl(item.url) }),
        ...(item.image && { image: absoluteUrl(item.image) }),
    })),
});
