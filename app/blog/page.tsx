import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/home";
import { Container } from "@/components/ui";
import { posts } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Tips, guides, and news from the Faza Service team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Read our latest articles & news"
        description="Practical home-repair advice from the people who do the work."
      />
      <section className="py-20">
        <Container>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-[24px] border border-line bg-white"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 50vw, 400px"
                  />
                </div>
                <div className="p-7">
                  <div className="mb-3 flex items-center gap-3 text-sm font-medium text-soft">
                    <span className="font-bold text-navy">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h2 className="text-2xl font-bold leading-snug">{post.title}</h2>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
