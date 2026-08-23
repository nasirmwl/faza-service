import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/home";
import { Button, Container } from "@/components/ui";
import { posts } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  return {
    title: post?.title ?? "Article",
    description: post?.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  const related = posts.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} description={post.date} />
      <section className="py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="relative mb-10 overflow-hidden rounded-[24px]">
              <Image
                src={post.image}
                alt={post.title}
                width={1200}
                height={720}
                className="h-auto w-full object-cover"
              />
            </div>
            <p className="mb-6 text-lg">{post.excerpt}</p>
            <p className="mb-6">
              At Faza Service we see the same household issues week after week.
              This article covers what we recommend, what you can safely DIY,
              and when it is time to call a trained technician.
            </p>
            <p className="mb-10">
              If the job is bigger than a weekend project, send us a few photos.
              We’ll quote fairly and schedule a visit that fits your week.
            </p>
            <Button href="/quote" arrow>
              Get a quote
            </Button>
          </div>
          <div className="mt-20 grid gap-7 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="overflow-hidden rounded-[24px] border border-line bg-white"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={360}
                  className="h-44 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold leading-snug">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
