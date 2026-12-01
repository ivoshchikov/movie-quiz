import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { AdSlot } from "../ads/AdSlot";

const useBodyLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function ArticleBody({ children }: { children: ReactNode }) {
  const body = useRef<HTMLDivElement>(null);
  const [adContainer] = useState(() => {
    if (typeof document === "undefined") return null;
    const container = document.createElement("div");
    container.className = "hq-article-ad";
    return container;
  });

  useBodyLayoutEffect(() => {
    // Count rendered article paragraphs, including those inside article components.
    const paragraphs = body.current?.querySelectorAll("p");
    const paragraph = paragraphs?.[1] ?? paragraphs?.[0];
    if (!paragraph || !adContainer) return;
    // Attach before history restoration measures the completed article layout.
    paragraph.after(adContainer);
    return () => { adContainer.remove(); };
  }, [adContainer]);

  return <div className="hq-article-prose" ref={body}>
    {children}
    {adContainer && createPortal(<AdSlot placement="native" />, adContainer)}
  </div>;
}
