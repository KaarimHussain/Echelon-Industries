import EchIndusButton, { CallButton } from "@/components/Button";
import { PageHeader } from "@/components/Page";
import Seo from "@/components/Seo";

export default function NotFound() {
    return (
        <>
            <Seo title="Page not found | Echelon Industries" description="This page does not exist." path="/404" noindex />
            <PageHeader title="We could not find that page" text="The link may be old or mistyped. Go to the home page, look at our products, or call us and we will help you.">
                <EchIndusButton to="/" text="Go to the Home Page" />
                <EchIndusButton variant="plain" to="/products" text="See Our Products" />
                <CallButton variant="plain" />
            </PageHeader>
        </>
    );
}
