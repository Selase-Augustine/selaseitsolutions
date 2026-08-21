import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Practical Technology Solutions",
  description: "Describe your technology challenge and find a practical solution for your business, church, NGO or personal needs.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `Practical Technology Solutions | ${siteConfig.name}`,
    description: "Start with your technology challenge and find a clear, practical next step.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `Practical Technology Solutions | ${siteConfig.name}`,
    description: "Start with your technology challenge and find a clear, practical next step.",
  },
};

export default function Page() {
  return <HomePage />;
}
