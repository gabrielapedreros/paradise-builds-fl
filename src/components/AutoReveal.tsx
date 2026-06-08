import { useEffect, useRef, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

const SELECTOR = [
  "h1", "h2", "h3", "h4", "h5", "h6",
  "p",
  "li",
  "img",
  "svg",
  "a",
  "button",
  "blockquote",
  "label",
  "input",
  "textarea",
  "select",
  "[data-auto-reveal]",
].join(",");

/**
 * Wraps content and auto-applies a fade-up scroll-reveal to every semantic
 * element inside, with stagger between siblings. Elements inside an existing
 * <Reveal data-reveal-root> subtree are skipped (they already animate).
 * Elements with [data-no-reveal] (or descendants thereof) are skipped.
 */
export function AutoReveal({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const location = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    if (typeof IntersectionObserver === "undefined") return;

    let raf = 0;
    const cleanup: Array<() => void> = [];

    const process = () => {
      const nodes = Array.from(root.querySelectorAll<HTMLElement>(SELECTOR));
      // Group by parent for stagger ordering
      const parentIndex = new Map<Element, number>();

      const targets: HTMLElement[] = [];
      for (const el of nodes) {
        if (el.dataset.autoRevealApplied === "1") continue;
        if (el.closest("[data-reveal-root]")) continue;
        if (el.closest("[data-no-reveal]")) continue;
        // Skip icons inside buttons/links to avoid double-anim; the wrapper anims instead
        const parent = el.parentElement;
        if (!parent) continue;
        if ((el.tagName === "SVG" || el.tagName === "svg") && parent.closest("a,button")) continue;

        targets.push(el);
      }

      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            const idx = Number(el.dataset.autoRevealIdx ?? "0");
            const delay = Math.min(idx, 8) * 100;
            el.style.transitionDelay = `${delay}ms`;
            el.classList.remove("auto-reveal-hidden");
            el.classList.add("auto-reveal-visible");
            io.unobserve(el);
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
      );

      for (const el of targets) {
        const parent = el.parentElement!;
        const idx = parentIndex.get(parent) ?? 0;
        parentIndex.set(parent, idx + 1);
        el.dataset.autoRevealApplied = "1";
        el.dataset.autoRevealIdx = String(idx);
        el.classList.add("auto-reveal-base", "auto-reveal-hidden");
        io.observe(el);
      }

      cleanup.push(() => io.disconnect());
    };

    // Initial pass after paint, plus a delayed pass to catch async content
    raf = requestAnimationFrame(() => {
      process();
      // Reset scroll so animations play from top on route change
      window.scrollTo({ top: 0, behavior: "auto" });
    });

    const mo = new MutationObserver(() => {
      // Re-scan when new nodes are inserted (e.g., images loaded, lists)
      process();
    });
    mo.observe(root, { childList: true, subtree: true });
    cleanup.push(() => mo.disconnect());

    return () => {
      cancelAnimationFrame(raf);
      for (const fn of cleanup) fn();
    };
  }, [location]);

  return (
    <div ref={containerRef} className="contents">
      {children}
    </div>
  );
}
