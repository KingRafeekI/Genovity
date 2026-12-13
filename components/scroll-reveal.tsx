"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(
      "main > section, main .section-heading, main .team-person, main .contact-band-inner"
    ));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Only animate what is still below the fold. Hiding the hero behind the
    // reveal transition pushed the largest contentful paint out to ~6s.
    const below = targets.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);

    below.forEach((el, index) => {
      el.setAttribute("data-reveal", "");
      el.classList.remove("is-visible");
      el.classList.remove("reveal-delay-1", "reveal-delay-2", "reveal-delay-3");
      if (el.matches(".team-person")) el.classList.add(`reveal-delay-${(index % 3) + 1}`);
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    below.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
