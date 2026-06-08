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
  "article",
  "[data-reveal-root]",
  "[data-auto-reveal]",
].join(",");

/**
 * Scroll-reveal everything inside, with sibling stagger. Reads optional
 * data-reveal-from ("bottom" | "right" | "left" | "blur") and data-reveal-delay
 * (ms) on individual targets. Elements inside [data-no-reveal] are skipped.
 */
export function AutoReveal({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const location = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    if (typeof IntersectionObserver === "undefined") return;

    const cleanup: Array<() => void> = [];

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          const idx = Number(el.dataset.autoRevealIdx ?? "0");
          const explicit = Number(el.dataset.revealDelay ?? "NaN");
          const delay = Number.isFinite(explicit) ? explicit : Math.min(idx, 8) * 100;
          el.style.transitionDelay = `${delay}ms`;
          el.classList.remove("auto-reveal-hidden");
          el.classList.add("auto-reveal-visible");
          io.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" },
    );
    cleanup.push(() => io.disconnect());

    const process = () => {
      const nodes = Array.from(root.querySelectorAll<HTMLElement>(SELECTOR));
      const parentIndex = new Map<Element, number>();

      for (const el of nodes) {
        if (el.dataset.autoRevealApplied === "1") continue;
        // Skip if an ANCESTOR (not self) is a reveal root — that ancestor will animate as one unit.
        if (el.parentElement?.closest("[data-reveal-root]")) continue;
        if (el.closest("[data-no-reveal]")) continue;
        const parent = el.parentElement;
        if (!parent) continue;
        // Skip svg/img tucked inside an anchor/button — the wrapper animates.
        const tag = el.tagName.toLowerCase();
        if ((tag === "svg" || tag === "img") && parent.closest("a,button")) continue;

        const idx = parentIndex.get(parent) ?? 0;
        parentIndex.set(parent, idx + 1);

        const from = el.dataset.revealFrom ?? "bottom";
        el.dataset.autoRevealApplied = "1";
        el.dataset.autoRevealIdx = String(idx);
        el.classList.add("auto-reveal-base", `auto-reveal-from-${from}`, "auto-reveal-hidden");
        io.observe(el);
      }
    };

    const raf = requestAnimationFrame(process);

    const mo = new MutationObserver(() => process());
    mo.observe(root, { childList: true, subtree: true });
    cleanup.push(() => mo.disconnect());
    cleanup.push(() => cancelAnimationFrame(raf));

    return () => {
      for (const fn of cleanup) fn();
    };
  }, [location]);

  return (
    <div ref={containerRef} className="contents">
      {children}
    </div>
  );
}
