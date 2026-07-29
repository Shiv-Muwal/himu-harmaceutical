import type { Metadata } from "next";
import { FAQContent } from "@/components/sections/faq-content";
import { generateSEO } from "@/lib/seo";

export const metadata: Metadata = generateSEO({
  title: "FAQ",
  description: "Frequently asked questions about HIMU Pharmacy products, quality, research, careers, and contact information.",
  path: "/faq",
});

export default function FAQPage() {
  return <FAQContent />;
}
