import type { ElementType, ReactNode, CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";

type RevealProps = {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
};

/** Wrap children so they fade/slide up the first time they enter the viewport. */
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, style }: RevealProps) {
  const { ref, inView } = useReveal<HTMLElement>();
  return (
    <Tag
      ref={ref as never}
      className={`${className} transition-all duration-700 ease-out will-change-transform ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      }`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}
