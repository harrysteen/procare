"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";

/**
 * The original form posts to WordPress. This version has no server behind it:
 * on submit it opens the visitor's email app with the message addressed to the clinic.
 * To receive messages directly instead, point `onSubmit` at an API route (e.g. one that sends email).
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Name: ${d.get("name")}`,
      `Phone: ${d.get("phone")}`,
      `Email: ${d.get("email")}`,
      "",
      String(d.get("message") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      `New message from ${d.get("name")}`
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="cf-name">First Name</label>
      <input id="cf-name" name="name" type="text" placeholder="Name" required />

      <label className="sr-only" htmlFor="cf-phone">Phone Number</label>
      <input id="cf-phone" name="phone" type="tel" placeholder="Phone Number" required />

      <label className="sr-only" htmlFor="cf-email">Email</label>
      <input id="cf-email" name="email" type="email" placeholder="Email" required />

      <label className="sr-only" htmlFor="cf-message">Message</label>
      <textarea id="cf-message" name="message" placeholder="Message" rows={2} />

      <button type="submit">Submit</button>
      {sent && <p className="contact-note">Your email app should open with the message ready to send.</p>}
    </form>
  );
}
