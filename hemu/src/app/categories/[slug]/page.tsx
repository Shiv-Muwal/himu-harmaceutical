import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { ProductCatalog } from "@/components/products/product-catalog";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { FadeIn } from "@/components/animations/motion-components";
import { Card } from "@/components/ui/card";
import { getCategoryBySlug, getAllCategorySlugs } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { generateSEO } from "@/lib/seo";

export const revalidate = 3600;

export async function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return generateSEO({
    title: `${category.name} Products`,
    description: category.description,
    path: `/categories/${slug}`,
    image: category.heroImage,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryProducts = getProductsByCategory(slug);

  return (
    <>
      <PageHero
        title={category.name}
        description={category.description}
        image={category.heroImage}
        badge="Product Category"
      />
      <section className="section-padding">
        <div className="container-custom">
          <Breadcrumbs items={[
            { label: "Products", href: "/products" },
            { label: category.name },
          ]} />
          <ProductCatalog products={categoryProducts} initialCategory={slug} />
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <FadeIn>
            <h2 className="font-bold text-2xl mb-6">Related Research</h2>
            <Card className="p-8">
              <p className="text-muted-foreground leading-relaxed mb-4">
                HIMU Pharmacy&apos;s {category.name.toLowerCase()} division is backed by dedicated research teams working on next-generation formulations, bioequivalence studies, and novel delivery systems.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our commitment to scientific excellence ensures that every product in the {category.name.toLowerCase()} category meets international quality standards and delivers optimal therapeutic outcomes.
              </p>
            </Card>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
