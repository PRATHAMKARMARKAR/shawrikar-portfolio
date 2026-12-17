import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { contactDefaults } from "../../shared/contactDefaults.js";

const whatsappHref = (number) => `https://wa.me/${number.replace(/\D/g, "")}`;

function SocialIcon({ name }) {
  const common = {
    className: "social-icon",
    viewBox: "0 0 28 28",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "linkedin") {
    return (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="21" height="21" rx="2.5" />
        <path d="M8 11v9M8 8v.1M12 20v-9m0 3.7c.5-2.5 5.5-3.2 5.5.7V20" />
      </svg>
    );
  }

  if (name === "whatsapp") {
    return (
      <svg {...common}>
        <path d="M23 13.4a9.3 9.3 0 0 1-13.8 8.1L4 23l1.5-5A9.3 9.3 0 1 1 23 13.4Z" />
        <path d="M9.1 8.8c.5 3.8 3.2 6.5 7 7.1l1.3-1.4 2.1 1c-.1 1.5-1.3 2.5-2.8 2.5-4.5-.2-8.9-4.5-9-9 0-1.4 1-2.7 2.5-2.8l1 2.1-1.3 1.5" />
      </svg>
    );
  }

  if (name === "gmail") {
    return (
      <svg {...common}>
        <path d="M3.5 21V7.2c0-1.7 1.9-2.7 3.3-1.7L14 11l7.2-5.5c1.4-1 3.3 0 3.3 1.7V21" />
        <path d="M3.5 8 14 16l10.5-8M8.2 10.5V21M19.8 10.5V21" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="3.5" y="3.5" width="21" height="21" rx="6" />
      <circle cx="14" cy="14" r="5" />
      <circle cx="20.5" cy="7.8" r=".9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SocialLink({ label, name, href, external = true }) {
  return (
    <a
      className={`social-link social-link--${name}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      aria-label={`${label}${external ? " (opens in a new tab)" : ""}`}
    >
      <SocialIcon name={name} />
      <span>{label}</span>
    </a>
  );
}

function TelephoneIllustration() {
  return (
    <svg
      className="telephone-art"
      viewBox="0 0 170 480"
      role="img"
      aria-label="A hanging telephone receiver"
    >
      <path
        className="telephone-cord"
        d="M94-20C72 12 94 42 78 55c-20 16-24 23-2 33 24 11 28 24 7 37-20 13-28 25-3 38 24 12 28 26 5 39-22 13-26 25-2 38 23 12 24 25 4 38-16 11-16 22-5 34 7 8 8 17 0 29"
      />
      <g className="telephone-receiver">
        <path
          className="receiver-wire"
          d="M72 328c-20 8-25 18-18 35l27 51c9 18 20 25 34 17l36-22c10-6 13-15 8-26"
        />
        <ellipse className="receiver-earpiece" cx="72" cy="338" rx="20" ry="27" transform="rotate(-27 72 338)" />
        <ellipse className="receiver-earpiece" cx="151" cy="415" rx="19" ry="26" transform="rotate(-28 151 415)" />
      </g>
    </svg>
  );
}

export default function ContactPage() {
  const [contact, setContact] = useState(contactDefaults);

  useEffect(() => {
    let active = true;
    fetch("/api/contact")
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Contact API unavailable"))))
      .then((data) => {
        if (active) setContact({ ...contactDefaults, ...data });
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="contact-page">
      <Link className="home-link" to="/">home</Link>

      <div className="contact-socials" aria-label="Contact links">
        <SocialLink label="Linkedin" name="linkedin" href={contact.linkedin} />
        <SocialLink label="Whatsapp" name="whatsapp" href={whatsappHref(contact.whatsapp)} />
        <SocialLink label="Gmail" name="gmail" href={`mailto:${contact.email}`} external={false} />
        <SocialLink label="Instagram" name="instagram" href={contact.instagram} />
      </div>

      <div className="telephone-wrap">
        <TelephoneIllustration />
      </div>

      <h1 className="contact-title" aria-label="Contact me">Contact me</h1>
    </main>
  );
}
