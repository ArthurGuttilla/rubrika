"use client";
import { useEffect, useState } from "react";
import { linkDoConvite } from "@/lib/convidar";
import { LUGARES_POR_CONVITE } from "@/lib/regras";
import { mede } from "@/lib/medicao";
import { useIdioma } from "./Idioma";

/** Lugar na fila e link para chamar colegas. */
export function Convite({ codigo, inicial, aoSumir }: { codigo: string; inicial?: { posicao: number; convidados: number }; aoSumir?: () => void }) {
  const { l, t } = useIdioma();
  const [s, setS] = useState(inicial);
  const [copiou, setCopiou] = useState(false);
  const [link, setLink] = useState("");

  useEffect(() => {
    setLink(linkDoConvite(codigo));
    let vivo = true;
    fetch(`/api/convite?c=${codigo}`).then(async (r) => {
      if (!vivo) return;
      if (r.status === 404) return aoSumir?.(); // o cadastro foi apagado
      if (r.ok) setS((await r.json()) as { posicao: number; convidados: number });
    }).catch(() => {});
    return () => { vivo = false; };
  }, [codigo, aoSumir]);

  const copia = async () => {
    try { await navigator.clipboard.writeText(link); } catch { return; }
    setCopiou(true);
    mede("convite_copiado");
    setTimeout(() => setCopiou(false), 2200);
  };
  const texto = t(`Entrei na lista de espera da Rubrika, que transforma o material do professor em conversa, quiz, áudio e vídeo. Entra também: ${link}`, `I joined the Rubrika waitlist. It turns a teacher's material into chat, quizzes, audio and video. Join too: ${link}`);
  const n = s?.convidados ?? 0;

  return (
    <div className="w-full max-w-[420px] text-left">
      {s && (
        <p className="mb-5 flex items-end justify-between gap-4 border-b border-pergaminho-escuro pb-4">
          <span><span className="block text-[14px] text-sepia">{t("Seu lugar na fila", "Your place in line")}</span><span className="text-[52px] leading-none font-medium tracking-[-0.05em] tabular-nums">{s.posicao.toLocaleString(l === "en" ? "en-US" : "pt-BR")}{t("º", "")}</span></span>
          <span className="pb-1 text-right text-[14px] text-sepia">{n === 0 ? t("Nenhum convite aceito ainda", "No invites accepted yet") : n === 1 ? t("1 convite aceito", "1 invite accepted") : t(`${n} convites aceitos`, `${n} invites accepted`)}</span>
        </p>
      )}
      <p className="text-[17px] leading-snug">{t(`Chame colegas ou a escola toda. Cada pessoa que entrar pelo seu link sobe você ${LUGARES_POR_CONVITE} lugares.`, `Invite colleagues or your whole school. Each person who joins with your link moves you up ${LUGARES_POR_CONVITE} places.`)}</p>
      <input readOnly value={link} onFocus={(e) => e.target.select()} aria-label={t("Seu link de convite", "Your invite link")} className="mt-4 h-12 w-full rounded-md border border-pergaminho-escuro bg-velino px-4 text-[15px]" />
      <div className="mt-2 grid grid-cols-2 gap-2">
        <button type="button" onClick={copia} className="btn btn-p !px-3"><span aria-live="polite">{copiou ? t("Copiado", "Copied") : t("Copiar link", "Copy link")}</span></button>
        <a href={`https://wa.me/?text=${encodeURIComponent(texto)}`} target="_blank" rel="noreferrer" onClick={() => mede("convite_whatsapp")} className="btn border border-tinta !px-3 hover:bg-tinta hover:text-velino">WhatsApp</a>
      </div>
    </div>
  );
}
