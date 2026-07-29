import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getAllProductSlugs, products } from "@/data/products";
import { generateSEO, generateProductSchema, generateBreadcrumbSchema } from "@/lib/seo";
import { ProductDetailClient } from "@/components/products/product-detail-client";
import type { Product } from "@/types";

export const revalidate = 3600;

export async function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return generateSEO({
    title: product.name,
    description: product.shortDescription,
    path: `/products/${slug}`,
    image: product.image,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = product.relatedSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is Product => !!p)
    .slice(0, 4);

  const productSchema = generateProductSchema(product);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Products", url: "/products" },
    { name: product.category, url: `/categories/${product.categorySlug}` },
    { name: product.name, url: `/products/${slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      
      <ProductDetailClient
        initialProduct={product}
        initialRelatedProducts={related}
        slug={slug}
      />
    </>
  );
}
