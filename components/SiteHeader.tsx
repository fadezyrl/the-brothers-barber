"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import { getBookingLinkProps } from "@/lib/booking";
import { navLinks } from "@/lib/content";

const compactNavQuery = "(max-width: 980px)";

export default function SiteHeader() {
  const { copy } = useLanguage();
  const bookingLink = getBookingLinkProps();
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const media = window.matchMedia(compactNavQuery);
    const onChange = () => {
      if (!media.matches) {
        setMenuOpen(false);
      }
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;

      if (menuOpen || y <= 8) {
        setHeaderHidden(false);
      } else if (delta > 6) {
        setHeaderHidden(true);
      } else if (delta < -6) {
        setHeaderHidden(false);
      }

      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  return (
    <header
      className={headerHidden ? "nav-hidden" : undefined}
      onFocusCapture={() => setHeaderHidden(false)}
    >
      <a
        className="logo"
        href="#hero"
        aria-label="The Brothers Barbershop"
        onClick={closeMenu}
      >
        <Logo />
      </a>
      <div className="header-end">
        <button
          id="m"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {copy.menu}
        </button>
        <nav id="site-nav" className={menuOpen ? "open" : undefined}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {copy.nav[link.key]}
            </a>
          ))}
          <a className="btn" {...bookingLink} onClick={closeMenu}>
            {copy.bookAppointment}
          </a>
        </nav>
      </div>
    </header>
  );
}
