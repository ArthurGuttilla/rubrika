"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";
import { EMOJIS, type EventoAula } from "@/lib/aula";
import { novoCodigo } from "@/lib/codigo";
import { mede } from "@/lib/medicao";
import { useCena } from "@/lib/useCena";
import qrcode from "qrcode-generator";
import { useIdioma } from "../Idioma";
import { Simbolo } from "../Marca";
import { Tinta } from "../Tinta";

const ETAPAS = {
  pt: [
    ["Passador de slides", "O celular do professor vira o controle, e os olhinhos contam quem está com o material aberto."],
    ["Entrar e interagir", "Aponte a câmera do seu celular e entre nesta aula agora. O que você tocar sobe na tela."],
    ["Torneio", "A revisão virou jogo."],
  ],
  en: [
    ["Slide clicker", "The teacher's phone becomes the remote, and the eyes count who has the material open."],
    ["Join and interact", "Point your phone's camera and join this class right now. Whatever you tap pops up on screen."],
    ["Tournament", "Review turned into a game."],
  ],
} as const;
const N = 3;
const ROTULO_EMOJI = { pt: ["Surpreso", "Entendi", "Pensando", "Adorei", "Aplausos"], en: ["Surprised", "Got it", "Thinking", "Love it", "Applause"] };
type Voo = { id: number; e: string; dx: number; mao?: boolean };
const SLIDES = {
  pt: [["Fotossíntese", "Como a planta transforma luz em alimento"], ["O que entra", "Luz, água e gás carbônico"], ["O que sai", "Glicose e oxigênio"]],
  en: [["Photosynthesis", "How plants turn light into food"], ["What goes in", "Light, water and carbon dioxide"], ["What comes out", "Glucose and oxygen"]],
} as const;

function Slide({ n, mini, alto }: { n: number; mini?: boolean; alto?: boolean }) {
  const { l } = useIdioma();
  return (
    <div key={n} className={`entra flex size-full flex-col justify-center bg-velino text-tinta ${mini ? "p-4" : "p-6 lg:p-14"} ${alto ? "lg:!pb-[190px]" : ""}`}>
      <p className={`leading-[1] font-medium tracking-[-0.035em] ${mini ? "text-[19px]" : "text-[30px] lg:text-[64px]"}`}>{SLIDES[l][n][0]}</p>
      <p className={`mt-[0.6em] text-sepia ${mini ? "text-[12px] leading-snug" : "text-[14px] lg:max-w-[24ch] lg:text-[22px] lg:leading-snug"}`}>{SLIDES[l][n][1]}</p>
    </div>
  );
}

/** QR Code de verdade: abre /aula/CÓDIGO no celular de quem está vendo a página. */
function QR({ link }: { link: string }) {
  const { t } = useIdioma();
  const { d, n } = useMemo(() => {
    if (!link) return { d: "", n: 25 };
    const q = qrcode(0, "L");
    q.addData(link);
    q.make();
    const n = q.getModuleCount();
    let d = "";
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    return { d, n };
  }, [link]);
  return (
    <svg viewBox={`-3 -3 ${n + 6} ${n + 6}`} className="size-full rounded-sm bg-white" shapeRendering="crispEdges" role="img" aria-label={t("QR Code para entrar na aula com o celular", "QR code to join the class with your phone")}>
      <path d={d} fill="#1F1A17" />
    </svg>
  );
}

/** Enquanto a seção está na tela, pergunta ao servidor o que o celular tocou. Mais devagar até alguém entrar. */
function useCelular(ref: RefObject<HTMLElement | null>, aoTocar: (e: EventoAula) => void) {
  const [sala, setSala] = useState("");
  const [conectado, setConectado] = useState(false);
  const cb = useRef(aoTocar);
  useEffect(() => { cb.current = aoTocar; });
  useEffect(() => setSala(novoCodigo()), []);
  useEffect(() => {
    if (!sala) return;
    let visivel = false, ultimo = 0, dentro = false, ativoEm = 0, timer: ReturnType<typeof setTimeout> | undefined, parou = false, ocupado = false;
    const pergunta = async () => {
      timer = undefined;
      // sem ninguém por 4 minutos, descansa até a seção voltar à tela
      if (parou || ocupado || !visivel || document.hidden || Date.now() - ativoEm > 240_000) return;
      ocupado = true;
      let espera = dentro ? 700 : 2000;
      try {
        const r = await fetch(`/api/aula/${sala}?depois=${ultimo}`);
        if (!r.ok) espera = 8000;
        else for (const e of ((await r.json()) as { eventos: EventoAula[] }).eventos) {
          ultimo = e.id;
          ativoEm = Date.now();
          if (!dentro) { dentro = true; setConectado(true); mede("celular_entrou_na_aula"); }
          if (!parou) cb.current(e);
        }
      } catch { espera = 8000; }
      ocupado = false;
      if (!parou && !timer) timer = setTimeout(pergunta, espera);
    };
    const retoma = () => { if (visivel && !document.hidden && !timer && !ocupado) { ativoEm = Date.now(); void pergunta(); } };
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; retoma(); });
    io.observe(ref.current!);
    document.addEventListener("visibilitychange", retoma);
    return () => { parou = true; clearTimeout(timer); io.disconnect(); document.removeEventListener("visibilitychange", retoma); };
  }, [sala, ref]);
  return { link: sala && `${location.origin}/aula/${sala}`, conectado };
}

/** Quantos alunos estão com o material aberto: a turma vai chegando quando a seção aparece. Números de demonstração. */
const CHEGAM = 17, TURMA = 28;
function usePresentes(ref: RefObject<HTMLElement | null>) {
  const [n, setN] = useState(CHEGAM);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(TURMA);
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(() => setN((v) => Math.min(TURMA, v + 1)), 650);
    }, { rootMargin: "-40% 0px" });
    io.observe(ref.current!);
    return () => { io.disconnect(); clearInterval(timer); };
  }, [ref]);
  return n;
}

function Olhos({ n, className }: { n: number; className: string }) {
  const { t } = useIdioma();
  const rotulo = t(`${n} alunos com o material aberto`, `${n} students have the material open`);
  return <span role="img" aria-label={rotulo} title={rotulo} className={`flex items-center rounded-full tabular-nums ${className}`}><span aria-hidden>👀</span><span aria-hidden key={n} className="cai">{n}</span></span>;
}

const PODIO = [["2º", "Caio", "740", 58, "#8B1E32"], ["1º", "Lia", "820", 80, "#e5203f"], ["3º", "Noa", "690", 44, "#2B4C8C"]] as const;
function Podio() {
  const { t } = useIdioma();
  return (
    <div className="entra flex size-full flex-col bg-velino px-5 pt-4 text-tinta lg:px-12 lg:pt-9">
      <p className="flex items-baseline justify-between text-[22px] font-medium tracking-tight lg:text-[38px]">{t("Torneio", "Tournament")}<span className="dado font-normal text-sepia">{t("pergunta 5 de 8", "question 5 of 8")}</span></p>
      <div className="mt-2 h-2 shrink-0 overflow-hidden rounded-full bg-rubrika-100"><div className="tempo h-full bg-viva" /></div>
      <div className="mt-2 flex min-h-0 flex-1 items-end justify-center gap-3 lg:gap-5">
        {PODIO.map(([pos, nome, pts, h, cor]) => (
          <div key={pos} className="flex h-full w-[26%] flex-col items-center justify-end">
            <p className="text-[14px] font-medium lg:text-[18px]">{pos === "1º" ? <Tinta tipo="circulo" grosso={4.5} atraso={700}>{nome}</Tinta> : nome}</p>
            <div className="coluna mt-2 flex w-full flex-col items-center rounded-t-md py-2 text-white lg:py-4" style={{ height: `${h - 14}%`, background: cor }}>
              <span className="text-xl font-medium lg:text-4xl">{pos}</span><span className="dado">{pts}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const CELULAR = "absolute flex h-[430px] w-[216px] flex-col gap-3.5 rounded-[38px] border-[7px] p-4 shadow-[0_40px_70px_-20px_rgba(31,14,12,.55)] transition-[transform,opacity] duration-700 ease-[var(--ease-papel)]";

export function AulaAoVivo() {
  const ref = useRef<HTMLElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const [etapa, setEtapa] = useState(0);
  const [slide, setSlide] = useState(0);
  const antes = useRef(0);
  const { l, t } = useIdioma();
  const [voando, setVoando] = useState<Voo[]>([]);
  const [maos, setMaos] = useState(0);
  const conta = useRef(0);

  // Cada toque no celular do aluno solta um emoji, ou uma mão levantada, que sobe pela tela da sala.
  const solta = useCallback((e: string, mao = false) => {
    const id = ++conta.current;
    setVoando((v) => [...v.slice(-12), { id, e, mao, dx: mao ? -40 : ((id * 53) % 90) - 45 }]);
    if (mao) setMaos((m) => m + 1);
    setTimeout(() => setVoando((v) => v.filter((x) => x.id !== id)), 2700);
  }, []);

  const { link, conectado } = useCelular(ref, (e) => {
    if (e.tipo === "reacao") solta(EMOJIS[e.valor]);
    else if (e.tipo === "duvida") solta("✋", true);
    else if (e.tipo === "slide") setSlide(e.valor);
  });

  const presentes = usePresentes(ref) + (conectado ? 1 : 0);

  // Ao chegar na aba, a turma reage sozinha uma vez, para mostrar como funciona.
  useEffect(() => {
    if (etapa !== 1 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ts = ["💡", "👏", "❤️", "💡", "😮"].map((e, i) => setTimeout(() => solta(e), 300 + i * 380));
    ts.push(setTimeout(() => solta("✋", true), 1500));
    return () => ts.forEach(clearTimeout);
  }, [etapa, solta]);

  useCena(ref, useCallback((p: number) => {
    if (innerWidth < 1024) return; // no celular, quem manda são as abas
    const passo = Math.min(N * 2 - 1, Math.floor(p * N * 2)); // meia etapa: o slide avança no meio da primeira
    if (passo === antes.current) return;
    antes.current = passo;
    setEtapa(Math.floor(passo / 2));
    setSlide(passo < 1 ? 0 : passo < 3 ? 1 : 2);
  }, []));

  // O palco tem medidas fixas e é escalado para caber na janela.
  useEffect(() => {
    const el = area.current!;
    const ro = new ResizeObserver(() => el.style.setProperty("--z", String(innerWidth < 1024 ? Math.min(1, el.clientWidth / 335) : Math.min(1.25, el.clientWidth / 1180, el.clientHeight / 560))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const escolher = (i: number) => {
    const el = ref.current;
    if (el && innerWidth >= 1024 && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * ((i + 0.6) / N), behavior: "smooth" });
    else setEtapa(i);
  };

  const prof = etapa === 0; // qual celular está em primeiro plano
  const pose = (frente: boolean, lado: 1 | -1) => ({ transform: `translateZ(${frente ? 130 : -20}px) translateY(${frente ? 0 : 34}px) rotateY(${lado * (frente ? 10 : 24)}deg)` });

  return (
    <section ref={ref} className="cena cena-flui bg-velino" style={{ "--h": "360vh" } as CSSProperties}>
      <div className="palco flex flex-col max-lg:py-24 lg:pt-28 lg:pb-8 baixa:!pt-24 baixa:!pb-4">
        <div className="folio"><h2 className="h2 baixa:!text-[46px]">{l === "en" ? <>The class <Tinta key="en" tipo="circulo" grosso={8} seed={5} className="mx-[0.12em]">talks</Tinta> back.</> : <>A aula <Tinta key="pt" tipo="circulo" grosso={8} seed={5} className="mx-[0.12em]">conversa</Tinta> de volta.</>}</h2></div>

        <div ref={area} className="relative mt-10 min-h-0 w-full flex-1 max-lg:order-last max-lg:mx-auto max-lg:h-[690px] max-lg:max-w-[335px] max-lg:flex-none lg:mt-6">
          <div className="absolute top-0 left-1/2 h-[690px] w-[335px] origin-top [perspective:1500px] palco-fixo lg:top-1/2 lg:h-[560px] lg:w-[1180px] lg:origin-center">
            <div className="relative size-full [transform-style:preserve-3d]">
              <div className="absolute top-0 left-0 h-[210px] w-full lg:top-[14px] lg:left-[170px] lg:h-[525px] lg:w-[840px]">
                <div className="relative size-full overflow-hidden rounded-[20px] border-[8px] border-noite bg-velino shadow-3 lg:rounded-[30px] lg:border-[12px]">
                  {etapa === 2 ? <Podio /> : <Slide n={slide} alto={etapa === 1} />}
                  {etapa < 2 && <Simbolo pulso={voando.at(-1)?.id ?? 0} className="absolute top-4 right-4 h-5 w-auto lg:top-9 lg:right-10 lg:h-11" />}
                  {etapa === 0 && <p className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 lg:bottom-6" aria-hidden>{[0, 1, 2].map((i) => <i key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === slide ? "w-6 bg-viva" : "w-1.5 bg-tinta/25"}`} />)}</p>}
                  {etapa === 0 && <Olhos n={presentes} className="absolute right-3 bottom-3 gap-1.5 bg-white px-3 py-1 text-[14px] font-medium text-tinta shadow-2 lg:right-[124px] lg:bottom-8 lg:gap-2.5 lg:px-5 lg:py-2 lg:text-[26px]" />}
                  {conectado && <p role="status" className="carimbo absolute top-3 left-5 flex items-center gap-2 rounded-full bg-tinta px-3 py-1.5 text-[12px] font-medium text-velino lg:top-9 lg:left-12 lg:px-5 lg:py-2.5 lg:text-[18px]"><i aria-hidden className="size-2 rounded-full bg-viva lg:size-2.5" />{t("Seu celular está na aula", "Your phone is in the class")}</p>}
                  <div aria-hidden className="pointer-events-none absolute right-8 bottom-4 [--sobe:-150px] lg:right-[230px] lg:bottom-12 lg:[--sobe:-330px]">
                    {voando.map((v) => v.mao
                      ? <span key={v.id} className="voa absolute right-0 bottom-0 flex items-center gap-1.5 rounded-full bg-viva py-1.5 pr-3 pl-2 text-[13px] font-medium whitespace-nowrap text-white shadow-2 lg:py-2.5 lg:pr-5 lg:pl-3 lg:text-[18px]" style={{ "--dx": `${v.dx}px` } as CSSProperties}><span className="text-[18px] lg:text-[26px]">✋</span>{t("Dúvida anônima", "Anonymous question")}</span>
                      : <span key={v.id} className="voa absolute right-0 bottom-0 grid size-10 place-items-center rounded-full bg-white text-[20px] shadow-2 lg:size-14 lg:text-[28px]" style={{ "--dx": `${v.dx}px` } as CSSProperties}>{v.e}</span>)}
                  </div>
                </div>
                {etapa === 1 && <div className="pulsa absolute bottom-5 left-5 size-[62px] rounded-sm lg:bottom-9 lg:left-12 lg:size-[170px]"><QR link={link} /></div>}
              </div>

              <div className={`${CELULAR} bottom-0 left-[60px] border-[#2a201e] bg-noite text-velino lg:bottom-[6px] lg:left-[40px] ${prof ? "" : "max-lg:pointer-events-none max-lg:opacity-0"}`} style={pose(prof, 1)}>
                <div className="h-[104px] shrink-0 overflow-hidden rounded-[18px]"><Slide n={slide} mini /></div>
                <div className="flex items-center justify-between"><span className="dado">24:10</span><Olhos n={presentes} className="ml-auto mr-1.5 gap-1 bg-velino text-tinta px-2.5 py-1 text-[13px]" /><span key={maos} className={`rounded-full px-2.5 py-1 text-[13px] transition-colors ${maos ? "carimbo bg-viva text-noite" : "bg-white/10"}`}>✋ {2 + maos}</span></div>
                {etapa === 1 && maos > 0 ? <div key={maos} className="viaja rounded-md bg-velino p-3 text-tinta"><p className="text-[14px] leading-snug">{t("A planta respira de noite também?", "Do plants breathe at night too?")}</p><p className="mt-1.5 text-[12px] text-sepia">{t("Dúvida anônima, agora", "Anonymous question, just now")}</p></div> : <p className="text-[13px] text-white/75">{t(`Slide ${slide + 1} de 3`, `Slide ${slide + 1} of 3`)}</p>}
                {etapa === 0 && <p className="mt-auto text-center text-[12px] text-white/70">{t("Toque nas setas", "Tap the arrows")}</p>}
                <div className={`${etapa === 0 ? "mt-2" : "mt-auto"} flex justify-between`}>
                  {([[-1, "M15 5l-7 7 7 7", t("Slide anterior", "Previous slide")], [1, "M9 5l7 7-7 7", t("Próximo slide", "Next slide")]] as const).map(([d, s, rotulo]) => (
                    <button key={d} type="button" aria-label={rotulo} disabled={slide + d < 0 || slide + d > 2} onClick={() => setSlide(slide + d)} className={`grid size-[80px] place-items-center rounded-full border border-white/20 bg-white/10 transition-colors hover:bg-rubrika-700 active:scale-95 disabled:pointer-events-none disabled:opacity-40 ${etapa === 0 && slide + d >= 0 && slide + d <= 2 ? "pulsa" : ""}`}>
                      <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={s} /></svg>
                    </button>
                  ))}
                </div>
              </div>

              <div className={`${CELULAR} bottom-0 left-[60px] border-noite bg-white lg:bottom-[6px] lg:left-[924px] ${prof ? "max-lg:pointer-events-none max-lg:opacity-0" : ""}`} style={pose(!prof, -1)}>
                {etapa === 0 ? (
                  <div className="grid flex-1 content-center justify-items-center gap-4 text-center"><div className="size-36"><QR link={link} /></div><p className="text-[14px] leading-snug text-sepia">{t("Aponte a câmera para entrar na aula", "Point your camera to join the class")}</p></div>
                ) : etapa === 2 ? (
                  <div className="entra flex min-h-0 flex-1 flex-col gap-2">
                    <p className="mb-1 text-[17px] leading-tight font-medium">{t("Onde acontece a fotossíntese?", "Where does photosynthesis happen?")}</p>
                    {t(["Raiz", "Cloroplasto", "Caule", "Flor"], ["Root", "Chloroplast", "Stem", "Flower"]).map((o, i) => <p key={o} className="rounded-sm bg-pergaminho px-3 py-2.5 text-[14px]">{i === 1 ? <Tinta tipo="circulo" grosso={4} atraso={500}>{o}</Tinta> : o}</p>)}
                    <p className="dado mt-auto">{t("+120 pontos", "+120 points")}</p>
                  </div>
                ) : (
                  <>
                    <div className="h-[104px] shrink-0 overflow-hidden rounded-[18px] border border-pergaminho-escuro"><Slide n={slide} mini /></div>
                    <p className="text-[13px] text-sepia">{t("Ao vivo, 3º B", "Live, 10th grade B")}</p>
                    {etapa === 1 && <p className="text-center text-[12px] text-sepia">{t("Toque para reagir", "Tap to react")}</p>}
                    <div role="group" aria-label={t("Reações", "Reactions")} className={`mt-auto flex justify-between rounded-full bg-pergaminho px-1.5 py-1 transition-shadow ${etapa === 1 ? "ring-3 ring-viva" : ""}`}>
                      {EMOJIS.map((e, i) => <button key={e} type="button" aria-label={ROTULO_EMOJI[l][i]} onClick={() => solta(e)} className="grid size-9 place-items-center rounded-full text-[19px] leading-none transition-transform hover:scale-125 active:scale-90">{e}</button>)}
                    </div>
                    <button type="button" onClick={() => solta("✋", true)} className="grid min-h-12 place-items-center rounded-full bg-rubrika-700 text-[14px] font-medium text-white transition-all hover:bg-rubrika-900 active:scale-95">✋ {t("Tenho uma dúvida", "I have a question")}</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="folio mt-8 shrink-0 max-lg:mt-8 lg:mt-5">
          <div className="flex items-start gap-x-6 max-lg:-mx-5 max-lg:overflow-x-auto max-lg:[scrollbar-width:none] max-lg:px-5 max-lg:pb-3 lg:grid lg:grid-cols-3">
            {ETAPAS[l].map(([nome, frase], i) => (
              <button key={i} type="button" aria-pressed={i === etapa} onClick={() => escolher(i)} className={`py-2 text-left transition-colors max-lg:w-[200px] max-lg:shrink-0 ${i === etapa ? "" : "text-sepia hover:text-tinta"}`}>
                <span className="block text-[22px] leading-tight font-medium tracking-tight"><Tinta tipo="sublinhado" passar grosso={5} seed={i + 8}>{nome}</Tinta></span>
                <span className="mt-2 block text-[15px] leading-snug">{frase}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
