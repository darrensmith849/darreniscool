import type { Metadata } from "next";
import ContactPage from "./ContactPageClient";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Get in touch with Darren and 2KO Business Consulting. Start a discovery conversation about how we can help your organisation achieve operational excellence.",
};

export default function Page() {
    return <ContactPage />;
}
