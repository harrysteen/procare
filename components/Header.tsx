"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { EnvelopeIcon, MarkerIcon, PhoneIcon } from "./Icons";
import SocialIcons from "./SocialIcons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setPinned(window.scrollY > 46);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, ""));

  return (
    <header className="site-header">
      {/* Top bar */}
      <div className="topbar">
        <div className="topbar-inner">
          <ul className="topbar-info anim-fadeInDown">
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
              <span className="topbar-item">
                <MarkerIcon />
                <span>{SITE.locationShort}</span>
              </span>
            </li>
          </ul>
          <SocialIcons className="topbar-social" />
        </div>
      </div>

      {/* Main nav */}
      <div className={`navbar${pinned ? " is-pinned" : ""}`}>
        <div className="navbar-inner">
          <div className="nav-logo">
            <Link href="/">
              <img src="/images/Procare-logo.png" alt={SITE.short} width={1024} height={317} />
            </Link>
          </div>

          <div className="nav-menu-col">
            <button
              className="hamburger"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>

            <div className={`nav-menu${open ? " is-open" : ""}`}>
              <div className="nav-identity">
                <Link href="/" className="nav-mobile-logo">
                  <img src="/images/Procare-logo.png" alt={SITE.short} />
                </Link>
                <button className="nav-close" aria-label="Close menu" onClick={() => setOpen(false)}>
                  X
                </button>
              </div>
              <ul>
                {NAV.map((item) => (
                  <li key={item.href} className={isActive(item.href) ? "current" : ""}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`nav-overlay${open ? " is-open" : ""}`} onClick={() => setOpen(false)} />
          </div>

          <div className="nav-cta">
            <a className="btn btn-pill btn-secondary" href={`tel:${SITE.phone}`}>
              Book An Appointment
            </a>
          </div>
        </div>
      </div>
      {pinned && <div className="navbar-spacer" />}
    </header>
  );
}
