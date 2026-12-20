import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Gallery - Dr. Sanjana's Procare Physiotherapy & Rehabilitation Clinic",
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner title="Gallery" />
      <section className="gallery-section">
        <div className="container">
          <Gallery />
        </div>
      </section>
    </>
  );
}
