"use client";

import { useEffect, useState } from "react";
import { REVIEWS, SITE } from "@/lib/site";
import { StarIcon } from "./Icons";

const COLORS = ["#08359E", "#46B7FD", "#0f9d58", "#db4437", "#f4b400", "#7e57c2", "#00838f", "#ef6c00", "#5d4037"];

function Stars() {
  return (
    <span className="ti-stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} />
      ))}
    </span>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="ti-google" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function ReviewCard({ name, text, index }: { name: string; text: string; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const long = text.length > 180;
  return (
    <div className="ti-review">
      <div className="ti-review-header">
        <span className="ti-avatar" style={{ background: COLORS[index % COLORS.length] }}>
          {name.charAt(0).toUpperCase()}
        </span>
        <div className="ti-profile">
          <div className="ti-name">{name}</div>
          <div className="ti-date">Posted on Google</div>
        </div>
        <GoogleG />
      </div>
      <div className="ti-rating-line">
        <Stars />
        <span
          className="ti-verified"
          title="Trustindex verifies that the original source of the review is Google."
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="#1a73e8" />
            <path d="M7 12.5l3 3 7-7" stroke="#fff" strokeWidth="2.2" fill="none" />
          </svg>
        </span>
      </div>
      {text && (
        <div className={`ti-text${expanded || !long ? " is-open" : ""}`}>
          <p>{text}</p>
        </div>
      )}
      {long && (
        <button className="ti-read-more" onClick={() => setExpanded((v) => !v)}>
          {expanded ? "Hide" : "Read more"}
        </button>
      )}
    </div>
  );
}

export default function Testimonials() {
  const [perView, setPerView] = useState(3);
  const [index, setIndex] = useState(0);
  const max = Math.max(0, REVIEWS.length - perView);

  useEffect(() => {
    const update = () => setPerView(window.innerWidth < 768 ? 1 : window.innerWidth < 1025 ? 2 : 3);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    setIndex((i) => Math.min(i, max));
    const t = setInterval(() => setIndex((i) => (i >= max ? 0 : i + 1)), 5000);
    return () => clearInterval(t);
  }, [max]);

  return (
    <div className="ti-widget">
      <div className="ti-header">
        <div className="ti-header-left">
          <span className="ti-profile-img">
            <img src="/images/cropped-Procare-icon-192x192.png" alt="Dr. Sanjana's Procare Physiotherapy" />
          </span>
          <div>
            <div className="ti-header-name">Dr. Sanjana&apos;s Procare Physiotherapy</div>
            <Stars />
            <div className="ti-header-count">15 Google reviews</div>
          </div>
        </div>
        <a className="ti-write-btn" href={SITE.writeReview} target="_blank" rel="noopener noreferrer">
          Write a review
        </a>
      </div>

      <div className="ti-slider">
        <button className="ti-arrow ti-prev" aria-label="Previous" onClick={() => setIndex((i) => (i <= 0 ? max : i - 1))}>
          ‹
        </button>
        <div className="ti-viewport">
          <div
            className="ti-track"
            style={{ transform: `translateX(-${(index * 100) / perView}%)` }}
          >
            {REVIEWS.map((r, i) => (
              <div className="ti-slide" key={r.name} style={{ flexBasis: `${100 / perView}%` }}>
                <ReviewCard name={r.name} text={r.text} index={i} />
              </div>
            ))}
          </div>
        </div>
        <button className="ti-arrow ti-next" aria-label="Next" onClick={() => setIndex((i) => (i >= max ? 0 : i + 1))}>
          ›
        </button>
      </div>
    </div>
  );
}
