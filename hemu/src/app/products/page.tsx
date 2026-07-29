import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { ProductCatalog } from "@/components/products/product-catalog";
import { products } from "@/data/products";
import { generateSEO } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = generateSEO({
  title: "Products",
  description: "Browse HIMU Pharmacy's complete catalogue of 500+ medicines across antibiotics, dermatology, cosmetics, injectables, and more.",
  path: "/products",
});

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <PageHero
        title="Product Catalogue"
        description="Explore our comprehensive portfolio of pharmaceutical products. Information only — no online purchasing."
        image="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1600&h=600&fit=crop"
        badge="500+ Medicines"
      />
      <section className="section-padding">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: "Products" }]} />
          <ProductCatalog
            products={products}
            initialSearch={params.q || ""}
            initialCategory={params.category || ""}
          />
        </div>
      </section>
    </>
  );
}
