import type { MetadataRoute } from "next";
import { COMPANY } from "@/lib/constants";
import { getAllProductSlugs } from "@/data/products";
import { getAllCategorySlugs } from "@/data/categories";
import { getAllBlogSlugs } from "@/data/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY.url;
  const staticPages = [
    "", "/about", "/products", "/research", "/manufacturing", "/quality",
    "/certifications", "/news", "/careers", "/contact", "/faq",
    "/privacy", "/terms", "/disclaimer",
  ];

  const staticEntries = staticPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const productEntries = getAllProductSlugs().map((slug) => ({
    url: `${baseUrl}/products/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const categoryEntries = getAllCategorySlugs().map((slug) => ({
    url: `${baseUrl}/categories/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const blogEntries = getAllBlogSlugs().map((slug) => ({
    url: `${baseUrl}/news/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...categoryEntries, ...productEntries, ...blogEntries];
}
