import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";
import SocialIcons from "@/components/SocialIcons";
import { EnvelopeIcon, MarkerIcon, PhoneIcon } from "@/components/Icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us - Dr. Sanjana's Procare Physiotherapy & Rehabilitation Clinic",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" />
      <section className="contact-section">
        <div className="contact-inner">
          <div className="contact-box contact-form-box">
            <h2 className="contact-heading">Send a Message</h2>
            <div className="contact-divider" />
            <ContactForm />
          </div>

          <div className="contact-side">
            <div className="contact-box">
              <h2 className="contact-heading">Get In Touch With Us</h2>
              <div className="contact-divider" />
              <ul className="contact-list">
                <li>
                  <a href={`tel:${SITE.phone}`}>
                    <PhoneIcon />
                    <span>{SITE.phone}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`}>
                    <EnvelopeIcon />
                    <span>{SITE.email}</span>
                  </a>
                </li>
                <li>
                  <span className="contact-list-item">
                    <MarkerIcon />
                    <span>{SITE.address}</span>
                  </span>
                </li>
              </ul>
              <SocialIcons className="contact-social" />
            </div>

            <div className="contact-map">
              <iframe loading="lazy" src={SITE.mapEmbed} title="Dr. Sanjana's Procare Physiotherapy" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
