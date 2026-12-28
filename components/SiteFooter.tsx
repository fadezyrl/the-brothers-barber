"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import { footerLinks } from "@/lib/content";

export default function SiteFooter() {
  const { copy } = useLanguage();

  return (
    <footer className="dk">
      <a className="logo" href="#hero" aria-label="The Brothers Barbershop">
        <Logo />
      </a>
      <span className="foot-links">
        {footerLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {copy.nav[link.key]}
          </a>
        ))}
      </span>
      <span className="foot-meta">
        <span>{copy.bookingLocation}</span>
        <span>{copy.bookingPhone}</span>
        <span>© 2026 The Brothers Barbershop</span>
        <span className="foot-credit">
          Powered by{" "}
          <a
            href="https://fadezyrl.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Fadezy
          </a>
        </span>
      </span>
    </footer>
  );
}
