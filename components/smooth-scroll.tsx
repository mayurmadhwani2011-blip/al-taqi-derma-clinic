"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** Smooth wheel scrolling. Stays off for visitors who ask for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      allowNestedScroll: true,
      // Radix marks the body while a dialog or menu is open; the page must not move behind it.
      prevent: () => document.body.hasAttribute("data-scroll-locked"),
    });

    // Menu links (#services etc.) use the browser's own jump. A glide still in
    // progress would overwrite that jump, so end it as soon as a link is clicked.
    const endGlide = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href*="#"]')) {
        lenis.stop();
        lenis.start();
      }
    };
    document.addEventListener("click", endGlide, true);

    return () => {
      document.removeEventListener("click", endGlide, true);
      lenis.destroy();
    };
  }, []);

  return null;
}
