import { SITE } from "@/lib/site";
import { FacebookIcon, InstagramIcon, MarkerIcon, YoutubeIcon } from "./Icons";

const ITEMS = [
  { label: "Facebook-f", href: SITE.social.facebook, Icon: FacebookIcon },
  { label: "Icon-instagram-1", href: SITE.social.instagram, Icon: InstagramIcon },
  { label: "Map-marker-alt", href: SITE.social.maps, Icon: MarkerIcon },
  { label: "Youtube", href: SITE.social.youtube, Icon: YoutubeIcon },
];

export default function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <div className={`social-icons ${className}`}>
      {ITEMS.map(({ label, href, Icon }) => (
        <a key={label} className="social-icon" href={href} target="_blank" rel="noopener noreferrer">
          <span className="sr-only">{label}</span>
          <Icon />
        </a>
      ))}
    </div>
  );
}
