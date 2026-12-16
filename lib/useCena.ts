"use client";
import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Liga o progresso de uma seção alta (0 a 1) à variável CSS --p. */
export function useCena(ref: RefObject<HTMLElement | null>, aoMudar?: (p: number) => void) {
  const cb = useRef(aoMudar);
  useEffect(() => {
    cb.current = aoMudar;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const aplica = (s: ScrollTrigger) => {
      el.style.setProperty("--p", s.progress.toFixed(4));
      cb.current?.(s.progress);
    };
    const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: aplica, onRefresh: aplica });
    return () => st.kill();
  }, [ref]);
}
