"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

export function useSlidingPill<T extends HTMLElement>(selector: string, deps: unknown[]) {
  const ref = useRef<T>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  const moveTo = (el?: HTMLElement | null) => setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
  const reset = () => moveTo(ref.current?.querySelector<HTMLElement>(selector));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => moveTo(el.querySelector<HTMLElement>(selector)));
    ro.observe(el);
    return () => ro.disconnect();
  }, deps);

  const pillStyle: CSSProperties = { left: pill?.left ?? 0, width: pill?.width ?? 0, opacity: pill ? 1 : 0 };
  return { ref, pillStyle, moveTo, reset };
}
