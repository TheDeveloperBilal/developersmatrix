import type { Metadata } from "next";
import { siteConfig } from "@/data/config";

export const metadata: Metadata = {
  title: "Contact Us: Support, Feedback and Enquiries",
  description: "Contact Developers Matrix with questions, bug reports, tool ideas or business enquiries. We reply within 24 hours.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
  openGraph: {
    title: "Contact Developers Matrix",
    description: "Questions, bug reports, tool ideas or business enquiries. We reply within 24 hours.",
    url: `${siteConfig.url}/contact`,
    type: "website",
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1344, height: 768, alt: siteConfig.name }],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
