"use client";

import { useEffect } from "react";
import gsap from "gsap";

export default function HeroMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from("h1 b", {
        yPercent: 105,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      });
      gsap.from("#hero>.ph", {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.2,
        ease: "power3.inOut",
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
