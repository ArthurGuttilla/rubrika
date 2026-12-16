const LETRA = "M6 3h4v38H6zM13 3h4v38h-4zM17 3h6c8 0 13 4.6 13 11s-5 11-13 11h-6zM21 25c3 6 8 11 15 16-8-.5-15-5-19-13z";

/** Símbolo: R construído a partir do ¶ (haste dupla, bojo em gota, perna em ponta de pena). */
export function Simbolo({ className }: { className?: string }) {
  return <svg viewBox="0 0 40 44" className={className} aria-hidden fill="currentColor"><path d={LETRA} /></svg>;
}

export function Logotipo() {
  return (
    <span className="inline-flex items-center gap-2">
      <Simbolo className="h-6 w-auto text-rubrika-700" />
      <span className="font-display text-[22px] leading-none tracking-tight">
        Rubrika<span className="font-mono text-[13px] text-rubrika-700">.AI</span>
      </span>
    </span>
  );
}

export function Lacre({ className = "", tamanho = 120 }: { className?: string; tamanho?: number }) {
  return (
    <svg viewBox="0 0 120 120" width={tamanho} height={tamanho} className={className} aria-hidden>
      <defs>
        <radialGradient id="cera" cx=".36" cy=".3" r=".8">
          <stop offset="0" stopColor="#C2475B" />
          <stop offset=".5" stopColor="#8B1E32" />
          <stop offset="1" stopColor="#5A0F1C" />
        </radialGradient>
      </defs>
      <path fill="url(#cera)" d="M60 4c12-2 17 7 28 10s19 9 21 20 9 15 7 27-9 15-12 26-12 17-23 18-15 10-27 9-17-8-27-13S12 91 11 79 2 64 5 52s9-14 13-25S34 13 43 11 51 5 60 4z" />
      <circle cx="60" cy="60" r="37" fill="none" stroke="#5A0F1C" strokeWidth="2.5" />
      <circle cx="60" cy="61.5" r="37" fill="none" stroke="#D9778A" opacity=".6" />
      <path transform="translate(41.8 39.2)" fill="#D9778A" opacity=".6" d={LETRA} />
      <path transform="translate(41 38)" fill="#5A0F1C" d={LETRA} />
    </svg>
  );
}
