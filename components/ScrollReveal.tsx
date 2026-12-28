"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sectionSelector = "main > section:not(#hero)";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let ctx: gsap.Context | undefined;
    let footerFrame = 0;
    let active = true;

    const refresh = () => {
      if (active) {
        ScrollTrigger.refresh();
      }
    };

    const frame = window.requestAnimationFrame(() => {
      if (!active) {
        return;
      }

      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

      ctx = gsap.context(() => {
        const sections = gsap.utils.toArray<HTMLElement>(sectionSelector);

        sections.forEach((section) => {
          const heading = section.querySelector("h2");
          const photos = section.querySelectorAll(".ph");
          const details = section.querySelectorAll(
            [
              "#about .t > p",
              "#about .part",
              ".row h3",
              ".row p",
              ".people > div",
              "#edu dl > div",
              "#awards dl > div",
              "#words .words-stage",
              "#words .words-nav",
              "#book .grid > div > p",
              "#book .btn",
              "#book dl > div",
            ].join(", "),
          );

          const timeline = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              once: true,
            },
          });

          if (heading) {
            timeline.fromTo(
              heading,
              { yPercent: 24, clipPath: "inset(100% 0 0 0)" },
              {
                yPercent: 0,
                clipPath: "inset(0% 0 0 0)",
                duration: 1.15,
                clearProps: "clipPath,transform",
              },
            );
          }

          if (photos.length) {
            timeline.fromTo(
              photos,
              { clipPath: "inset(0 0 100% 0)" },
              {
                clipPath: "inset(0 0 0% 0)",
                duration: 1.2,
                stagger: 0.12,
                ease: "power3.inOut",
                clearProps: "clipPath",
              },
              heading ? "-=0.72" : 0,
            );
          }

          if (details.length) {
            timeline.fromTo(
              details,
              { y: 28, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.95,
                stagger: 0.08,
                clearProps: "transform,opacity",
              },
              heading || photos.length ? "-=0.78" : 0,
            );
          }
        });

        footerFrame = window.requestAnimationFrame(() => {
          if (!active) {
            return;
          }

          const siteFooter = document.querySelector("body > footer");
          if (!siteFooter || !ctx) {
            return;
          }

          ctx.add(() => {
            gsap.fromTo(
              Array.from(siteFooter.children),
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: siteFooter,
                  start: "top 92%",
                  once: true,
                },
              },
            );
          });
        });
      }, document.body);

      if (document.readyState === "complete") {
        refresh();
      } else {
        window.addEventListener("load", refresh);
      }
    });

    return () => {
      active = false;
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(footerFrame);
      window.removeEventListener("load", refresh);
      ctx?.revert();
    };
  }, []);

  return null;
}
