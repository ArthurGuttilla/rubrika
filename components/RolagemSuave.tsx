"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Dentro das cenas presas, no computador: quanto da roda vale e o máximo que a rolagem pode correr na frente da tela. */
const PESO = 0.8;
const FOLGA = 0.16; // em alturas de tela; dá cerca de 1 tela por segundo, por mais forte que seja o giro

export function RolagemSuave() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const largo = matchMedia("(min-width: 1024px)");
    const presa = (y: number) => [...document.querySelectorAll<HTMLElement>(".cena")].some((c) => {
      const topo = c.getBoundingClientRect().top + scrollY;
      return y >= topo - 1 && y < topo + c.offsetHeight - innerHeight;
    });
    const lenis: Lenis = new Lenis({
      lerp: 0.12,
      anchors: { offset: -80 },
      virtualScroll: (d) => {
        if (!largo.matches || !d.event.type.startsWith("wheel") || !presa(lenis.animatedScroll)) return true;
        const s = Math.sign(d.deltaY);
        const livre = Math.max(0, innerHeight * FOLGA - (lenis.targetScroll - lenis.animatedScroll) * s);
        d.deltaY = s * Math.min(Math.abs(d.deltaY) * PESO, livre);
        return true;
      },
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}
