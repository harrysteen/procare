import { SITE } from "@/lib/site";
import { PhoneIcon } from "./Icons";

/** Floating call button, matching the site's Chaty widget (single Phone channel, bottom-right). */
export default function FloatingCall() {
  return (
    <a className="floating-call" href={`tel:${SITE.phone}`} aria-label="Call us">
      <PhoneIcon />
    </a>
  );
}
