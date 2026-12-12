"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const GROUP = ".pz-plans, .pz-faq, .pz-grid, .pz-bento, .pz-stats, .pz-tabs, .pz-split";

/**
 * Reveals the blocks of every public hero and section when they enter the
 * viewport. The effect animates `opacity` + `transform` only, so the
 * compositor does the work and the scrolling stays smooth.
 *
 * The `data-pz-anim` attribute is added here only: a visitor without
 * JavaScript, or with reduced motion, always sees the content. When the
 * animation ends the attribute is removed, so the normal hover styles win
 * again.
 */
export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const containers = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main .pz-hero > .pz-container, main .pz-section > .pz-container"
      )
    );

    const blocks: HTMLElement[] = [];
    const delay = new Map<HTMLElement, number>();

    for (const container of containers) {
      let index = 0;
      for (const child of Array.from(container.children)) {
        if (!(child instanceof HTMLElement)) continue;
        // The home hero animates itself with motion; leave it alone.
        if (child.classList.contains("pz-hero-grid") || child.querySelector(".pz-reveal")) {
          continue;
        }
        const group = child.matches(GROUP) ? Array.from(child.children) : [child];
        for (const item of group) {
          if (!(item instanceof HTMLElement)) continue;
          blocks.push(item);
          delay.set(item, Math.min(index, 6) * 65);
          index += 1;
        }
      }
    }

    if (blocks.length === 0) return;

    const clean = (el: HTMLElement) => {
      el.removeAttribute("data-pz-anim");
      el.classList.remove("is-inview");
      el.style.removeProperty("--pz-anim-delay");
    };

    const onEnd = (event: AnimationEvent) => {
      // Ignore the animations of the children (sparkles, blips, ...).
      if (event.animationName !== "pz-rise") return;
      const el = event.currentTarget;
      if (!(el instanceof HTMLElement)) return;
      el.removeEventListener("animationend", onEnd);
      clean(el);
    };

    for (const block of blocks) {
      block.dataset.pzAnim = "";
      block.style.setProperty("--pz-anim-delay", `${delay.get(block) ?? 0}ms`);
      block.addEventListener("animationend", onEnd);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-inview");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -5% 0px" }
    );

    for (const block of blocks) observer.observe(block);

    return () => {
      observer.disconnect();
      for (const block of blocks) {
        block.removeEventListener("animationend", onEnd);
        clean(block);
      }
    };
  }, [pathname]);

  return null;
}
