"use client";

import { useRef, useState } from "react";
import { CONTACT_INFO } from "@/data/portfolio";

export function ContactSection() {
  const [copyLabel, setCopyLabel] = useState("Copy email");
  const mailRef = useRef<HTMLAnchorElement>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopyLabel("Email copied");
    } catch {
      if (mailRef.current) {
        const range = document.createRange();
        range.selectNodeContents(mailRef.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopyLabel("Selected, press copy");
    }
  };

  return (
    <section id="contact" className="wrap">
      <h2>Save point</h2>
      <div className="box">
        <p>{CONTACT_INFO.prompt}</p>
        <p>
          <a href={`mailto:${CONTACT_INFO.email}`} id="mail" ref={mailRef}>
            {CONTACT_INFO.email}
          </a>
          <br />
          <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a>
        </p>
        <button className="btn go" type="button" id="copy" onClick={handleCopy}>
          {copyLabel}
        </button>
        {CONTACT_INFO.links.map((link) => (
          <a
            key={link.label}
            className="btn"
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
