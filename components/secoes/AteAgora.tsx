"use client";
import { useRef, type CSSProperties } from "react";
import { useCena } from "@/lib/useCena";
import { elipse } from "@/lib/pena";
import { LUGARES, SalaDeAula } from "../SalaDeAula";

const r = (de: number, dur: number) => ({ "--de": de, "--dur": dur }) as CSSProperties;

export function AteAgora() {
  const ref = useRef<HTMLElement>(null);
  useCena(ref);
  return (
    <section ref={ref} className="cena pergaminho border-t border-pergaminho-escuro" style={{ "--h": "260vh" } as CSSProperties}>
      <div className="palco flex flex-col items-center max-lg:pt-20 max-lg:pb-16 lg:pt-24">
        <h2 className="h1 px-5 lg:pt-[0.9em] text-center">
          A sala de aula{" "}
          <span className="relative inline-block max-lg:mt-[0.9em]">
            <del className="relative inline-block no-underline">
              nunca mudou
              <svg className="ramp absolute top-[40%] left-0 h-[0.5em] w-full overflow-visible" style={r(0.42, 0.24)} viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden>
                <path className="fio" style={{ strokeWidth: 5 }} pathLength={1} d="M2 18 C50 8 90 22 150 13 S240 10 298 16 C260 22 200 18 150 22" />
              </svg>
            </del>{" "}
            <ins className="ramp absolute -top-[0.86em] left-1/2 -translate-x-1/2 -rotate-2 whitespace-nowrap text-rubrika-700 italic no-underline"
              style={{ ...r(0.68, 0.22), clipPath: "inset(-20% calc((1 - var(--a)) * 106%) -30% -6%)" }}>
              até agora.
            </ins>
          </span>
        </h2>
        <div className="flex min-h-0 w-full flex-1 items-end justify-center max-lg:mt-10">
          <SalaDeAula epoca={4} className="h-full max-h-[640px] w-full max-w-[1240px] overflow-visible max-lg:h-auto">
            <path className="ramp fio" style={r(0.02, 0.2)} pathLength={1} d="M-700 580 C-160 570 190 400 300 310 C330 190 450 180 452 290 C450 400 330 410 322 300 C322 250 350 205 400 205" />
            <path className="ramp fio" style={r(0.16, 0.12)} pathLength={1} d="M400 205 C420 100 770 92 782 190 C792 300 440 310 426 210 C424 170 450 130 500 112" />
            {LUGARES.map((l, i) => (
              <path key={i} className="ramp fio" style={r(0.2 + i * 0.014, 0.08)} pathLength={1} d={elipse(l.x, l.y - 56 * l.s, 62 * l.s, 72 * l.s, 80 + i, 0.09)} />
            ))}
          </SalaDeAula>
        </div>
      </div>
    </section>
  );
}
