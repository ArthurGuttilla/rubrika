import type { ReactNode } from "react";

/** Palavra-chave em itálico vinho, com o fio de rubrica que se desenha no scroll. */
export function Marcado({ children, claro }: { children: ReactNode; claro?: boolean }) {
  return (
    <em className={`relative inline-block ${claro ? "text-rubrika-300" : "text-rubrika-700"}`}>
      {children}
      <svg className="sublinha" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden>
        <path className="fio" style={claro ? { stroke: "#E3A9B2" } : undefined} pathLength={1} d="M2 7 C60 2 110 10 168 5 S262 3 298 8" />
      </svg>
    </em>
  );
}

export function Capitular({ letra, cor }: { letra: string; cor: "rubrika" | "lazuli" }) {
  return (
    <svg viewBox="0 0 96 96" className="size-full" aria-hidden>
      <rect width="96" height="96" fill="#B8893B" />
      <rect x="2" y="2" width="92" height="92" fill="#F5EEE3" />
      <rect x="4" y="4" width="88" height="88" fill="#B8893B" />
      <rect x="6" y="6" width="84" height="84" fill={cor === "rubrika" ? "#8B1E32" : "#2B4C8C"} />
      <path fill="none" stroke="#B8893B" strokeWidth="1.5" opacity=".65" d="M10 86C6 60 26 60 18 40S22 14 40 12s14 14 4 12M86 10c4 26-16 26-8 46s-4 26-22 28-14-14-4-12M18 40c10 0 12 8 6 12M78 56c-10 0-12-8-6-12M12 66c8 2 14 8 12 16M84 30c-8-2-14-8-12-16" />
      <text x="48" y="70" textAnchor="middle" fontSize="66" fill="#FBF8F3" style={{ fontFamily: "var(--font-capitular)" }}>{letra}</text>
    </svg>
  );
}
