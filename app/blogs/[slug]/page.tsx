import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOGS } from "@/lib/blogs";
import { POST_BODIES } from "@/lib/postBodies";
import { SITE } from "@/lib/site";
import { AngleRightIcon, FacebookRoundIcon, WhatsappIcon } from "@/components/Icons";

/** Only the 21 known posts exist; any other /blogs/<slug>/ is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOGS.find((b) => b.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} - Dr. Sanjana's Procare Physiotherapy & Rehabilitation Clinic`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.image] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOGS.find((b) => b.slug === slug);
  const body = POST_BODIES[slug];
  if (!post || !body) notFound();

  const url = `${SITE.url}/blogs/${slug}/`;
  const fbShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const waShare = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${post.title} ${url}`)}`;

  return (
    <>
      <section className="post-banner" style={{ backgroundImage: `url("${post.image}")` }}>
        <div className="post-banner-overlay" />
        <div className="container post-banner-inner">
          <h1 className="post-banner-title">{post.title}</h1>
          <nav aria-label="Breadcrumb">
            <ol className="post-crumbs">
              <li>
                <Link href="/">Home</Link>
                <AngleRightIcon />
              </li>
              <li>
                <Link href="/blogs/">Blog</Link>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="post">
        <div className="container post-inner">
          <Image
            src={post.image}
            alt={post.title}
            width={post.w}
            height={post.h}
            className="post-img"
            priority
            sizes="(max-width: 1140px) 100vw, 1140px"
          />
          {/* Sanitized at generation time: see lib/postBodies.ts */}
          <div className="prose" dangerouslySetInnerHTML={{ __html: body }} />

          <div className="post-share">
            <a
              href={fbShare}
              target="_blank"
              rel="noopener noreferrer"
              className="share-btn share-facebook"
              aria-label="Share on Facebook"
            >
              <FacebookRoundIcon />
            </a>
            <a
              href={waShare}
              target="_blank"
              rel="noopener noreferrer"
              className="share-btn share-whatsapp"
              aria-label="Share on WhatsApp"
            >
              <WhatsappIcon />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
