import Link from "next/link";
import { SITE, whatsappLink } from "@/lib/site";
import { CalendarIcon, PhoneIcon, WhatsappIcon } from "./Icons";

const WA_HELLO = "Hello Dr. Sanjana's Procare, I'd like to know more about physiotherapy treatment.";

/**
 * Quick-contact actions.
 * - Tablet/desktop: round WhatsApp + Call buttons stacked bottom-right
 *   (the call button matches the original site's Chaty widget).
 * - Phones: a bar fixed to the bottom of the screen with Call | WhatsApp | Book,
 *   so the main actions are always one tap away.
 */
export default function FloatingActions() {
  return (
    <>
      <div className="floating-actions">
        <a
          className="floating-btn floating-whatsapp"
          href={whatsappLink(WA_HELLO)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
        >
          <WhatsappIcon />
        </a>
        <a className="floating-btn floating-call" href={`tel:${SITE.phone}`} aria-label="Call us">
          <PhoneIcon />
        </a>
      </div>

      <nav className="mobile-action-bar" aria-label="Quick contact">
        <a href={`tel:${SITE.phone}`} className="mab-item mab-call">
          <PhoneIcon />
          <span>Call</span>
        </a>
        <a
          href={whatsappLink(WA_HELLO)}
          target="_blank"
          rel="noopener noreferrer"
          className="mab-item mab-whatsapp"
        >
          <WhatsappIcon />
          <span>WhatsApp</span>
        </a>
        <Link href="/contact-us/" className="mab-item mab-book">
          <CalendarIcon />
          <span>Book</span>
        </Link>
      </nav>
    </>
  );
}
