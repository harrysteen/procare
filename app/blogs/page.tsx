import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { BLOGS } from "@/lib/blogs";

export const metadata: Metadata = {
  title: "Blogs - Dr. Sanjana's Procare Physiotherapy & Rehabilitation Clinic",
};

export default function BlogsPage() {
  return (
    <>
      <PageBanner title="Blogs" />
      <section className="blogs-section">
        <div className="container">
          <div className="blog-grid">
            {BLOGS.map((b) => {
              const href = `/blogs/${b.slug}/`;
              return (
                <article className="blog-card" key={b.slug}>
                  <Link className="blog-thumb" href={href} tabIndex={-1}>
                    <img src={b.image} alt="" loading="lazy" />
                  </Link>
                  <div className="blog-text">
                    <h3 className="blog-title">
                      <Link href={href}>{b.title}</Link>
                    </h3>
                    <div className="blog-excerpt">
                      <p>{b.excerpt}</p>
                    </div>
                    <Link className="blog-read-more" href={href}>
                      Read More
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
