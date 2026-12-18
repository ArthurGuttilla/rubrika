"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { enquadra, EPOCAS, foto, zoomDa, type Elipse } from "@/lib/epocas";
import { gesto, traco } from "@/lib/tinta";
import { useCena } from "@/lib/useCena";
import { useIdioma } from "../Idioma";
import { Tinta, Tracos } from "../Tinta";

const EpocasGL = dynamic(() => import("../tres/EpocasGL"), { ssr: false });

/** Círculo à pena em coordenadas da própria foto (largura 1000). */
export const circula = ([cx, cy, rx, ry]: Elipse, prop: number, seed: number, grosso = 5.5) => {
  const w = rx * 2000, h = (ry * 2000) / prop, x = cx * 1000 - w / 2, y = (cy * 1000) / prop - h / 2;
  const enc = (p: [number, number]): [number, number] => [p[0] * 0.94 + w * 0.03 + x, p[1] * 0.94 + h * 0.03 + y];
  return gesto("circulo", w, h, seed).map((p, i) => traco(p.map(enc), { grosso, fino: 1.5, seed: seed + i }));
};
const MARCAS = EPOCAS.map((e, i) => ({ mestre: circula(e.mestre, e.prop, i + 2), alunos: circula(e.alunos, e.prop, i + 20) }));

function Rolo({ ano }: { ano: number }) {
  return (
    <span aria-hidden>
      {[...String(ano)].map((d, i) => (
        <span key={i} className="rolo"><span style={{ transform: `translateY(-${d}em)`, transitionDelay: `${i * 70}ms` }}>{Array.from({ length: 10 }, (_, n) => <i key={n}>{n}</i>)}</span></span>
      ))}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const progresso = useRef(0);
  const [epoca, setEpoca] = useState(0);
  const [gl, setGl] = useState(false);
  const [anima, setAnima] = useState(false);
  const { t } = useIdioma();

  // Fotos e marcas seguem o mesmo enquadramento do shader, quadro a quadro.
  const posiciona = useCallback(() => {
    const el = palco.current;
    if (!el) return;
    const W = el.clientWidth, H = el.clientHeight, t = Math.min(4.999, progresso.current * 5);
    EPOCAS.forEach((e, k) => {
      const f = Math.floor(t) === k ? t - k : 0;
      const q = enquadra(W, H, e.prop, W < 1024 ? e.focoMovel : e.foco, zoomDa(f), e.desce);
      el.querySelectorAll<HTMLElement>(`[data-k="${k}"]`).forEach((n) => {
        n.style.cssText = `position:absolute;left:0;top:0;width:${q.w}px;height:${q.h}px;max-width:none;transform:translate(${q.x}px,${q.y}px)`;
      });
      const m = el.querySelector<HTMLElement>(`[data-marca="${k}"]`)!;
      m.style.setProperty("--p", String(f));
      m.style.opacity = Math.floor(t) === k && (k === 4 || f < 0.72) ? "1" : "0";
    });
  }, []);

  const muda = useCallback((p: number) => {
    progresso.current = p;
    posiciona();
    setEpoca(Math.min(4, Math.floor(p * 5 + 0.15)));
  }, [posiciona]);
  useCena(ref, muda);

  useEffect(() => {
    const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAnima(!calmo);
    if (calmo) progresso.current = 0.11;
    posiciona();
    const ro = new ResizeObserver(posiciona);
    ro.observe(palco.current!);
    return () => ro.disconnect();
  }, [posiciona]);

  const irPara = (i: number) => {
    const el = ref.current!;
    if (!anima) return muda((i + 0.6) / 5);
    scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * ((i + 0.55) / 5), behavior: "smooth" });
  };

  return (
    <section ref={ref} className="cena noite" style={{ "--h": "600vh" } as CSSProperties}>
      <div className="palco">
        <div ref={palco} className="absolute inset-x-0 top-0 bottom-0 overflow-hidden max-lg:bottom-[36%]">
          {EPOCAS.map((e, k) => (
            <div key={e.ano} className="foto" style={{ opacity: epoca === k ? 1 : 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img data-k={k} src={foto(e.ano)} alt={t(`${e.legenda}, ${e.ano}: uma pessoa ensina, as outras escutam.`, `${e.legendaEn}, ${e.ano}: one person teaches, the others listen.`)} loading={k ? "lazy" : "eager"} fetchPriority={k ? "low" : "high"} className="size-full object-cover" />
            </div>
          ))}
          {anima && <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: gl ? 1 : 0 }}><EpocasGL progresso={progresso} aoPronto={() => setGl(true)} /></div>}
          <div aria-hidden className="absolute inset-x-0 top-0 -bottom-px bg-[linear-gradient(180deg,rgba(18,13,12,.55),transparent_24%,transparent_42%,rgba(18,13,12,.9)_94%)] max-lg:bg-[linear-gradient(180deg,rgba(18,13,12,.5),transparent_30%,transparent_62%,#120d0c)]" />
          {EPOCAS.map((e, k) => (
            <div key={e.ano} data-marca={k} aria-hidden className="marca pointer-events-none absolute inset-0" style={{ opacity: 0 }}>
              <svg data-k={k} viewBox={`0 0 1000 ${1000 / e.prop}`} className="overflow-visible">
                <g className="ramp" style={{ "--de": 0.04, "--dur": 0.24 } as CSSProperties}><Tracos tracos={MARCAS[k].mestre} /></g>
                <g className="ramp" style={{ "--de": 0.28, "--dur": 0.3 } as CSSProperties}><Tracos tracos={MARCAS[k].alunos} /></g>
              </svg>
            </div>
          ))}
        </div>

        <div className="folio relative flex h-full flex-col justify-end pb-6 lg:pb-9">
          <div className="flex flex-col gap-x-10 gap-y-4 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="gigante">{t("A sala de aula", "The classroom")}<br /><Tinta key={t("pt", "en")} tipo="duplo" grosso={11} atraso={500} ms={1300}>{t("nunca mudou.", "never changed.")}</Tinta></h1>
            <div className="max-lg:order-first lg:text-right">
              <p className="text-[clamp(54px,7.6vw,128px)] leading-none font-medium tracking-[-0.05em] tabular-nums"><span className="sr-only">{EPOCAS[epoca].ano}</span><Rolo ano={EPOCAS[epoca].ano} /></p>
              <p className="mt-1 text-[14px] text-white/75">{t(EPOCAS[epoca].legenda, EPOCAS[epoca].legendaEn)}</p>
            </div>
          </div>
          <div className="mt-7 flex flex-col gap-x-10 gap-y-4 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[58ch] text-[17px] leading-snug text-white/85">{t("Há quase 700 anos, alguém fala na frente e todos escutam o mesmo, do mesmo jeito, no mesmo ritmo.", "For almost 700 years, someone has stood at the front while everyone listens to the same thing, the same way, at the same pace.")}</p>
            <ol className="flex shrink-0">
              {EPOCAS.map((e, i) => (
                <li key={e.ano} className="max-lg:flex-1">
                  <button type="button" onClick={() => irPara(i)} aria-current={i === epoca ? "step" : undefined}
                    className={`dado w-full border-t-2 px-1 py-3 text-left transition-colors duration-500 lg:w-[88px] ${i <= epoca ? "border-viva" : "border-white/25"} ${i === epoca ? "text-white" : "text-white/65 hover:text-white"}`}>{e.ano}</button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
