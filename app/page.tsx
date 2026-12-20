import Link from "next/link";
import Stats from "@/components/Stats";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import Testimonials from "@/components/Testimonials";
import { DoctorIcon, StethoscopeIcon, ThumbsUpIcon } from "@/components/Icons";
import { SERVICES, SITE } from "@/lib/site";

const TRUST = [
  {
    Icon: StethoscopeIcon,
    size: 40,
    title: "Personalized Care",
    text: "Tailored treatment plans designed around your unique recovery needs.",
  },
  {
    Icon: ThumbsUpIcon,
    size: 33,
    title: "Results-Driven",
    text: "Focused on measurable improvements, faster recovery, and lasting outcomes.",
  },
  {
    Icon: DoctorIcon,
    size: 40,
    title: "Skilled Physiotherapist",
    text: "Expert guidance and advanced techniques for effective rehabilitation.",
  },
];

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <Reveal as="section" animation="fadeIn" className="hero">
        <div className="container hero-inner">
          <Reveal animation="fadeInDown" className="hero-content">
            <h1 className="hero-title">Dr. Sanjana&apos;s Procare Physiotherapy &amp; Rehabilitation Clinic</h1>
            <h4 className="hero-sub">Healing Through Expert Physiotherapy.</h4>
            <a className="btn btn-pill btn-secondary" href={`tel:${SITE.phone}`}>
              Book An Appointment
            </a>
          </Reveal>
          <div className="hero-spacer" />
        </div>
      </Reveal>

      {/* ---------- Why Patients Trust Us ---------- */}
      <section className="trust">
        <div className="container trust-inner">
          <h2 className="section-title">Why Patients Trust Us</h2>
          <div className="trust-lead">
            <p>
              Dedicated to helping patients recover confidently through evidence-based treatments, personalized
              attention, and measurable rehabilitation outcomes.
            </p>
          </div>
          <Reveal animation="fadeInUp" className="trust-cards">
            {TRUST.map(({ Icon, size, title, text }) => (
              <div className="trust-card" key={title}>
                <div className="trust-icon" style={{ height: size }}>
                  <Icon />
                </div>
                <h2 className="trust-card-title">{title}</h2>
                <p>{text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section className="about">
        <div className="container about-inner">
          <div className="about-media">
            <img src="/images/physio-exercise.jpg" alt={SITE.short} width={1024} height={1024} />
          </div>
          <Reveal animation="fadeInRight" className="about-content">
            <h2 className="section-title">Trusted Physiotherapy &amp; Rehabilitation Clinic in Narsingi, Hyderabad</h2>
            <div className="about-text">
              <p>
                At Dr. Sanjana’s Procare Physiotherapy &amp; Rehabilitation Clinic in Narsingi, Hyderabad, we are
                dedicated to helping patients achieve lasting recovery through personalized physiotherapy and
                rehabilitation services. Led by experienced Neuro Physiotherapist Dr. Tikariya Sanjana Sanjay (PT), our clinic specializes in neuro rehabilitation,
                orthopedic physiotherapy, post-operative recovery, sports injury rehabilitation, and pain management.
                Using evidence-based treatment approaches and advanced rehabilitation techniques, we focus on
                restoring mobility, reducing pain, and improving overall function. As a trusted physiotherapy clinic
                in Narsingi, Hyderabad, we are committed to delivering compassionate care that helps patients regain
                independence and enjoy a healthier, more active lifestyle.
              </p>
            </div>
            <div className="dual-btn">
              <Link className="dual-btn-one" href="/about-us/">
                View More
              </Link>
              <Link className="dual-btn-two" href="/contact-us/">
                Book An Appointment
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Counters ---------- */}
      <Stats />

      {/* ---------- Services ---------- */}
      <section className="services">
        <div className="container services-inner">
          <h2 className="section-title services-title">Advanced Rehabilitation Services for Better Mobility</h2>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <ServiceCard s={s} key={s.title} />
            ))}
          </div>
          <div className="center">
            <Link className="btn btn-pill btn-secondary" href="/services/">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="cta">
        <div className="cta-overlay" />
        <Reveal animation="fadeInUp" className="cta-inner">
          <h2 className="section-title cta-title">Take the First Step Toward Pain-Free Living</h2>
          <div className="cta-text">
            <p>
              Regain mobility, restore strength, and improve your quality of life with expert physiotherapy care
              tailored to your recovery goals.
            </p>
          </div>
          <a className="btn btn-pill btn-cta" href={`tel:${SITE.phone}`}>
            Schedule An Appointment
          </a>
        </Reveal>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="testimonials">
        <Reveal animation="fadeInUp" className="container testimonials-inner">
          <h2 className="section-title">Testimonials</h2>
          <Testimonials />
        </Reveal>
      </section>

      {/* ---------- Map ---------- */}
      <section className="map-section">
        <div className="container">
          <div className="map-frame">
            <iframe
              loading="lazy"
              src={SITE.mapEmbed}
              title="Dr. Sanjana's Procare Physiotherapy"
              aria-label="Dr. Sanjana's Procare Physiotherapy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
