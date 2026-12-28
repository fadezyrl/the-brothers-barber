"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";

export default function SiteFooter() {
  const { copy } = useLanguage();

  return (
    <footer className="dk">
      <a className="logo" href="#hero" aria-label="The Brothers Barbershop">
        <Logo />
      </a>
      <span className="foot-links">
        <a href="#work">{copy.footerWork}</a>
        <a href="#edu">{copy.footerEdu}</a>
        <a href="#book">{copy.footerBook}</a>
      </span>
      <span>© 2026 The Brothers Barbershop</span>
    </footer>
  );
}
