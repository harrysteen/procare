import Link from "next/link";
import { FOOTER_LINKS, FOOTER_SERVICES, SITE } from "@/lib/site";
import { ArrowRightIcon, EnvelopeIcon, MarkerIcon, PhoneIcon } from "./Icons";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-cols">
          <div className="footer-col footer-about">
            <Link href="/" className="footer-logo">
              <img src="/images/Procare-logo.png" alt={SITE.short} />
            </Link>
            <p>
              Restoring movement, relieving pain, and empowering healthier, stronger lives through expert
              physiotherapy care.
            </p>
          </div>

          <div className="footer-col footer-quick">
            <h5>Quick Links</h5>
            <ul className="footer-list">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>
                    <ArrowRightIcon />
                    <span>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-services">
            <h5>Our Services</h5>
            <ul className="footer-list">
              {FOOTER_SERVICES.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>
                    <ArrowRightIcon />
                    <span>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-contact">
            <h5>Contact Us</h5>
            <ul className="footer-list">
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
                <span className="footer-list-item">
                  <MarkerIcon />
                  <span>{SITE.address}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <SocialIcons />
          <h2 className="footer-copy">
            © 2026 Dr. Sanjana&apos;s Procare Physiotherapy &amp; Rehabilitation Clinic. All Rights Reserved.
          </h2>
          <p className="footer-powered">Powered By</p>
          <a className="footer-wc" href="https://www.whitecoats.com/" target="_blank" rel="noopener noreferrer">
            <img src="/images/Whitecoats-Logo.png" alt="Whitecoats" />
          </a>
        </div>
      </div>
    </footer>
  );
}
