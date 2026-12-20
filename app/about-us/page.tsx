import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import Stats from "@/components/Stats";
import { CaretRightIcon, EyeIcon, TargetIcon, ThumbsUpIcon } from "@/components/Icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us - Dr. Sanjana's Procare Physiotherapy & Rehabilitation Clinic",
};

const EXPERTISE = [
  "Specialized in neuro rehabilitation for stroke, Parkinson’s disease, spinal cord injuries, and neurological recovery.",
  "Expert in treating orthopedic and musculoskeletal conditions including back pain, neck pain, and arthritis.",
  "Skilled in pain management, functional training, and personalized physiotherapy programs to restore mobility and independence.",
];

const VALUES = [
  {
    Icon: EyeIcon,
    title: "Our Vision",
    text: "To become a trusted rehabilitation center empowering healthier, pain-free lives through compassionate physiotherapy care.",
  },
  {
    Icon: TargetIcon,
    title: "Our Mission",
    text: "To deliver personalized rehabilitation solutions that restore mobility, independence, confidence, and long-term wellness.",
  },
  {
    Icon: ThumbsUpIcon,
    title: "Our Ethics",
    text: "We uphold integrity, compassion, professionalism, and patient-centered care while ensuring excellence in treatment.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" />

      {/* Clinic intro */}
      <section className="ab-intro">
        <div className="container ab-row">
          <Reveal animation="fadeInLeft" className="ab-text-col">
            <h2 className="section-title">Trusted Physiotherapy &amp; Rehabilitation Clinic in Narsingi, Hyderabad</h2>
            <div className="ab-justify">
              <p>
                At Dr. Sanjana’s Procare Physiotherapy &amp; Rehabilitation Clinic in Narsingi, Hyderabad, we are
                dedicated to helping patients achieve lasting recovery through personalized physiotherapy and
                rehabilitation services. Led by experienced Neuro Physiotherapist Dr. Tikariya Sanjana Sanjay (PT), our
                clinic specializes in neuro rehabilitation, orthopedic physiotherapy, post-operative recovery, sports
                injury rehabilitation, and pain management. Using evidence-based treatment approaches and advanced
                rehabilitation techniques, we focus on restoring mobility, reducing pain, and improving overall
                function. As a trusted physiotherapy clinic in Narsingi, Hyderabad, we are committed to delivering
                compassionate care that helps patients regain independence and enjoy a healthier, more active
                lifestyle.
              </p>
            </div>
            <div>
              <a className="btn btn-pill btn-secondary" href={`tel:${SITE.phone}`}>
                Book An Appointment
              </a>
            </div>
          </Reveal>
          <div className="ab-img-col ab-img-end">
            <img className="framed-img" src="/images/physio-exercise.jpg" alt={SITE.short} style={{ width: "86%" }} />
          </div>
        </div>
      </section>

      {/* Doctor profile */}
      <section className="ab-doctor">
        <div className="container ab-row">
          <div className="ab-img-col ab-img-first">
            <img
              className="framed-img"
              src="/images/Dr.sanjana-e1782972674846.jpeg"
              alt={SITE.short}
              style={{ width: "85%" }}
            />
          </div>
          <Reveal animation="fadeInRight" className="ab-text-col ab-doc-text">
            <h2 className="section-title">Dr. Tikariya Sanjana Sanjay (PT)</h2>
            <h2 className="ab-degree">BPT, MPT (Neuro - KIMS)</h2>
            <div className="ab-justify ab-doc-bio">
              <p>
                Dr. Tikariya Sanjana Sanjay (PT) is a highly skilled Consultant Neuro Physiotherapist with over 9 years
                of clinical experience in physiotherapy and rehabilitation. She is dedicated to helping patients recover
                from neurological, orthopedic, and musculoskeletal conditions through evidence-based treatment
                approaches. With a patient-centered philosophy, Dr. Sanjana (PT) focuses on restoring mobility, reducing
                pain, improving functional independence, and enhancing overall quality of life. Her expertise in
                advanced rehabilitation techniques enables patients of all ages to achieve safe, effective, and
                long-lasting recovery outcomes.
              </p>
              <p>
                <strong>Areas of Expertise:</strong>
              </p>
            </div>
            <ul className="ab-expertise">
              {EXPERTISE.map((t) => (
                <li key={t}>
                  <CaretRightIcon />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Stats />

      {/* Vision / Mission / Ethics */}
      <section className="ab-values">
        <div className="container ab-values-inner">
          <h2 className="section-title">Driven by Care, Defined by Results</h2>
          <Reveal animation="fadeInUp" className="ab-values-row">
            {VALUES.map(({ Icon, title, text }) => (
              <div className="ab-value-wrap" key={title}>
                <div className="ab-value-bg">
                  <svg className="ab-value-shape" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0,6V0h1000v100L0,6z" />
                  </svg>
                  <div className="ab-value-box">
                    <span className="ab-value-icon">
                      <Icon />
                    </span>
                    <h5 className="ab-value-title">{title}</h5>
                    <p>{text}</p>
                  </div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
