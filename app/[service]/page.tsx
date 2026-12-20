import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import { ALL_SERVICES, NAV } from "@/lib/site";
import { SERVICE_DETAILS } from "@/lib/serviceDetails";

/** Only the six service slugs exist; anything else at the top level is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SERVICE_DETAILS).map((service) => ({ service }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service } = await params;
  const s = SERVICE_DETAILS[service];
  if (!s) return {};
  const card = ALL_SERVICES.find((c) => c.href === `/${service}/`);
  return {
    title: `${s.title} - Dr. Sanjana's Procare Physiotherapy & Rehabilitation Clinic`,
    description: card?.text,
  };
}

// The original sidebar lists the services in reverse order of the Services page.
const SIDEBAR_SERVICES = [...ALL_SERVICES].reverse();

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const s = SERVICE_DETAILS[service];
  if (!s) notFound();
  const href = `/${service}/`;

  return (
    <>
      <PageBanner title={s.title} />
      <section className="detail">
        <div className="container detail-inner">
          <article className="detail-main">
            <Image
              src={s.image}
              alt={s.title}
              width={740}
              height={490}
              className="detail-img"
              priority
              sizes="(max-width: 767px) 100vw, 740px"
            />
            {/* Sanitized at generation time: see lib/serviceDetails.ts */}
            <div className="prose prose-justify" dangerouslySetInnerHTML={{ __html: s.html }} />
          </article>

          <aside className="detail-side">
            <SideBox title="Our Services">
              {SIDEBAR_SERVICES.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className={c.href === href ? "active" : undefined}
                    aria-current={c.href === href ? "page" : undefined}
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </SideBox>
            <SideBox title="Quick Links">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </SideBox>
          </aside>
        </div>
      </section>
    </>
  );
}

function SideBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="side-card">
      <div className="side-box">
        <h2 className="side-title">{title}</h2>
        <div className="side-divider" />
        <ul className="side-menu">{children}</ul>
      </div>
    </div>
  );
}
