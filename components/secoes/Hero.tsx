"use client";
import { useRef, useState, type CSSProperties } from "react";
import { useCena } from "@/lib/useCena";
import { EPOCAS, SalaDeAula } from "../SalaDeAula";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [epoca, setEpoca] = useState(0);
  useCena(ref, (p) => setEpoca(Math.min(4, Math.floor(p * 5))));

  const irPara = (i: number) => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setEpoca(i);
    scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * ((i + 0.5) / 5), behavior: "smooth" });
  };

  return (
    <section ref={ref} className="cena cena-sempre pergaminho" style={{ "--h": "500vh" } as CSSProperties}>
      <div className="palco flex flex-col pt-28">
        <div className="folio flex flex-col gap-x-10 gap-y-5 lg:flex-row lg:items-start lg:justify-between baixa:absolute baixa:inset-x-0 baixa:top-28 baixa:flex-col baixa:justify-start">
          <div>
            <p className="eyebrow mb-4">¶ Classroom never changed</p>
            <h1 className="h1">
              A sala de aula <em className="text-rubrika-700 lg:block">nunca mudou.</em>
            </h1>
            <p className="corpo-l mt-5 max-w-[46ch] baixa:max-w-[34ch]">
              Há quase 700 anos, alguém fala na frente e todos escutam o mesmo, do mesmo jeito, no mesmo ritmo.
            </p>
          </div>
          <div className="lg:pt-7 lg:text-right baixa:pt-3 baixa:text-left">
            <p key={epoca} className="font-display text-[clamp(44px,7vw,104px)] baixa:text-[80px] leading-none tracking-tight">
              <span className="sr-only">{EPOCAS[epoca].ano}</span>
              {[...EPOCAS[epoca].romano].map((l, i) => (
                <span key={i} aria-hidden className="letra" style={{ "--i": i } as CSSProperties}>{l}</span>
              ))}
            </p>
            <p className="dado mt-2 text-sepia lg:mt-3">{EPOCAS[epoca].ano} · {EPOCAS[epoca].objeto}</p>
          </div>
        </div>

        <div className="mt-auto flex min-h-0 flex-1 items-end justify-center baixa:w-[60%] baixa:self-end baixa:pr-5">
          <SalaDeAula epoca={epoca} todas className="h-full max-h-[620px] w-full max-w-[1240px] max-sm:h-auto max-sm:w-[132%] max-sm:max-w-none max-sm:shrink-0" />
        </div>

        <div className="border-t border-pergaminho-escuro bg-pergaminho">
          <div className="folio flex items-center justify-between gap-6">
            <p className="hidden text-[15px] text-sepia lg:block">Role para ver o tempo passar ↓</p>
            <ol className="flex w-full justify-between lg:w-auto lg:gap-2">
              {EPOCAS.map((e, i) => (
                <li key={e.ano}>
                  <button type="button" onClick={() => irPara(i)} aria-current={i === epoca ? "step" : undefined}
                    className={`dado -mt-px border-t-2 px-3 py-4 transition-colors lg:px-5 ${i === epoca ? "border-tinta text-tinta" : "border-transparent text-sepia hover:text-tinta"}`}>
                    {e.ano}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
