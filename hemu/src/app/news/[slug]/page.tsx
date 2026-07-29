import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/animations/motion-components";
import { getBlogBySlug, getAllBlogSlugs } from "@/data/blogs";
import { generateSEO } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const revalidate = 3600;

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};
  return generateSEO({
    title: post.title,
    description: post.excerpt,
    path: `/news/${slug}`,
    image: post.image,
    type: "article",
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <section className="pt-28 pb-8">
        <div className="container-custom max-w-4xl">
          <Breadcrumbs items={[
            { label: "News", href: "/news" },
            { label: post.title },
          ]} />
          <FadeIn>
            <Badge className="mb-4">{post.category}</Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-[family-name:var(--font-heading)]">{post.title}</h1>
            <p className="text-muted-foreground mb-6">{formatDate(post.date)} · {post.author} · {post.readTime}</p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-custom max-w-4xl">
          <FadeIn>
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden shadow-xl mb-10">
              <Image src={post.image} alt={post.title} fill className="object-cover" priority />
            </div>
            <div className="prose-custom">
              {post.content.split("\n\n").map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
