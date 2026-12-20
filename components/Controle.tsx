"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { EMOJIS, TIPOS, type TipoEvento } from "@/lib/aula";
import { useIdioma } from "./Idioma";
import { Letreiro, Simbolo } from "./Marca";

const NOMES = { pt: ["Surpreso", "Entendi", "Pensando", "Adorei", "Aplausos"], en: ["Surprised", "Got it", "Thinking", "Love it", "Applause"] };
const ULTIMO = TIPOS.slide;

/** O celular de quem leu o QR Code: reage como aluno ou passa os slides como professor. */
export function Controle({ sala }: { sala: string }) {
  const { l, t } = useIdioma();
  const [papel, setPapel] = useState<"aluno" | "professor">("aluno");
  const [slide, setSlide] = useState(0);
  const [pulso, setPulso] = useState(0);
  const [recado, setRecado] = useState("");
  const entrou = useRef(false);

  const manda = useCallback(async (tipo: TipoEvento, valor = 0) => {
    try {
      const r = await fetch(`/api/aula/${sala}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tipo, valor }) });
      setRecado(r.ok ? "" : r.status === 429 ? t("Muitos toques. Espere um pouco.", "Too many taps. Wait a moment.") : t("Não chegou na tela. Tente de novo.", "That didn't reach the screen. Try again."));
      if (r.ok) setPulso((p) => p + 1);
      return r.ok;
    } catch {
      setRecado(t("Sem conexão. Confira sua internet.", "No connection. Check your internet."));
      return false;
    }
  }, [sala, t]);

  useEffect(() => {
    if (entrou.current) return;
    entrou.current = true;
    void manda("entrou");
  }, [manda]);

  const passa = async (d: number) => {
    const n = slide + d;
    if (n < 0 || n > ULTIMO) return;
    setSlide(n);
    if (!(await manda("slide", n))) setSlide(slide);
  };

  return (
    <section className="flex min-h-svh flex-col bg-noite px-5 pt-6 pb-8 text-velino">
      <div className="flex items-center justify-between">
        <a href="/" className="flex items-center gap-2.5 text-[24px]"><Simbolo className="h-[0.719em] w-auto" /><Letreiro /></a>
        <div role="group" aria-label={t("Quem é você na aula", "Your role in the class")} className="flex rounded-full bg-white/10 p-1 text-[14px] font-medium">
          {([["aluno", t("Aluno", "Student")], ["professor", t("Professor", "Teacher")]] as const).map(([p, x]) => <button key={p} type="button" aria-pressed={papel === p} onClick={() => setPapel(p)} className={`min-h-9 rounded-full px-3.5 transition-colors ${papel === p ? "bg-velino text-tinta" : "text-white/70"}`}>{x}</button>)}
        </div>
      </div>

      <div className="grid flex-1 place-content-center justify-items-center gap-6 py-8 text-center">
        <Simbolo pulso={pulso} className="h-24 w-auto" />
        <h1 className="text-[34px] leading-[1.05] font-medium tracking-[-0.035em]">{papel === "aluno" ? t("Você está na aula.", "You're in the class.") : t("A aula está na sua mão.", "The class is in your hand.")}</h1>
        <p className="max-w-[28ch] text-[17px] leading-snug text-white/75">{papel === "aluno" ? t("Toque em uma reação e olhe para a tela do computador.", "Tap a reaction and look at the computer screen.") : t("Passe os slides e olhe para a tela do computador.", "Change slides and look at the computer screen.")}</p>
      </div>

      <p role="status" className="min-h-6 pb-3 text-center text-[14px] text-rubrika-300">{recado}</p>

      {papel === "aluno" ? (
        <>
          <div role="group" aria-label={t("Reações", "Reactions")} className="flex justify-between rounded-full bg-white/10 p-1.5">
            {EMOJIS.map((e, i) => <button key={e} type="button" aria-label={NOMES[l][i]} onClick={() => void manda("reacao", i)} className="grid size-14 place-items-center rounded-full text-[30px] transition-transform active:scale-75">{e}</button>)}
          </div>
          <button type="button" onClick={() => void manda("duvida")} className="btn btn-p mt-3 !min-h-16 w-full !text-[18px]">✋ {t("Tenho uma dúvida", "I have a question")}</button>
        </>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {([[-1, "M15 5l-7 7 7 7", t("Slide anterior", "Previous slide")], [1, "M9 5l7 7-7 7", t("Próximo slide", "Next slide")]] as const).map(([d, s, x]) => (
            <button key={d} type="button" aria-label={x} disabled={slide + d < 0 || slide + d > ULTIMO} onClick={() => void passa(d)} className="grid h-36 place-items-center rounded-[28px] border border-white/20 bg-white/10 transition active:scale-95 active:bg-rubrika-700 disabled:opacity-35">
              <svg viewBox="0 0 24 24" className="size-12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={s} /></svg>
            </button>
          ))}
        </div>
      )}
      <a href="/#lista" className="mt-6 text-center text-[15px] text-white/75 underline">{t("Quero isso na minha sala de aula", "I want this in my classroom")}</a>
    </section>
  );
}
