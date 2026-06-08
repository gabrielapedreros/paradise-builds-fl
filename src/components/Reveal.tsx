import type { ElementType, ReactNode, CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";

type RevealProps = {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
  from?: "bottom" | "right" | "left";
};

/** Wrap children so they fade/slide in the first time they enter the viewport. */
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, style, from = "bottom" }: RevealProps) {
  const { ref, inView } = useReveal<HTMLElement>();
  const hiddenTransform =
    from === "right" ? "translate-x-8" : from === "left" ? "-translate-x-8" : "translate-y-5";
  const visibleTransform =
    from === "right" || from === "left" ? "translate-x-0" : "translate-y-0";
  return (
    <Tag
      ref={ref as never}
      className={`${className} transition-all duration-700 ease-out will-change-transform ${
        inView ? `opacity-100 ${visibleTransform}` : `opacity-0 ${hiddenTransform}`
      }`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}
