import type { Metadata } from "next";
import { COMPANY } from "@/lib/constants";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
}

export function generateSEO({
  title,
  description,
  path = "",
  image = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=630&fit=crop",
  type = "website",
}: SEOProps): Metadata {
  const url = `${COMPANY.url}${path}`;
  const fullTitle = path === "/" || title.includes("HIMU") ? title : `${title} | HIMU Pharmacy`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(COMPANY.url),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: COMPANY.name,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      type,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}

export function generateProductSchema(product: {
  name: string;
  description: string;
  image: string;
  slug: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    url: `${COMPANY.url}/products/${product.slug}`,
    brand: { "@type": "Brand", name: COMPANY.name },
    category: product.category,
    manufacturer: { "@type": "Organization", name: COMPANY.name },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${COMPANY.url}${item.url}`,
    })),
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    description: COMPANY.fullForm,
    url: COMPANY.url,
    logo: `${COMPANY.url}/logo.png`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: COMPANY.phone,
      email: COMPANY.email,
      contactType: "customer service",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "HIMU Pharma Tower, Sector 62",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201301",
      addressCountry: "IN",
    },
  };
}
