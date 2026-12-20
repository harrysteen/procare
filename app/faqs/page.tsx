import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import { FAQS } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQs - Dr. Sanjana's Procare Physiotherapy & Rehabilitation Clinic",
};

const Arrow = ({ up }: { up?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={up ? "faq-icon-open" : "faq-icon-closed"}>
    <path
      d={up ? "M12 21V4M5 10l7-7 7 7" : "M12 3v17M5 14l7 7 7-7"}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function FaqsPage() {
  return (
    <>
      <PageBanner title="FAQs" />
      <section className="faq-section">
        <div className="faq-inner">
          <div className="faq-list">
            {FAQS.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary className="faq-title">
                  <span>{f.q}</span>
                  <span className="faq-icon">
                    <Arrow />
                    <Arrow up />
                  </span>
                </summary>
                <div className="faq-body">
                  <p>{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
