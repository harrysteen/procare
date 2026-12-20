import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ServiceCard from "@/components/ServiceCard";
import { ALL_SERVICES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services - Dr. Sanjana's Procare Physiotherapy & Rehabilitation Clinic",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner title="Services" />
      <section className="services services-page">
        <div className="container services-inner">
          <div className="services-grid">
            {ALL_SERVICES.slice(0, 3).map((s) => (
              <ServiceCard s={s} key={s.title} />
            ))}
          </div>
          <div className="services-grid">
            {ALL_SERVICES.slice(3).map((s) => (
              <ServiceCard s={s} key={s.title} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
