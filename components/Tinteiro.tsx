const CORES = {
  rubi: ["#D2566C", "#8B1E32", "#5F1020"],
  lazuli: ["#6E8FCE", "#2B4C8C", "#1B3263"],
  ouri: ["#E3BC75", "#B8893B", "#85601F"],
  velin: ["#FFFDF8", "#EADFCB", "#C9B899"],
} as const;

/** Mascotes provisórios em SVG, até a modelagem 3D em feltro prevista no design.md §7.4. */
export function Tinteiro({ quem, className }: { quem: keyof typeof CORES; className?: string }) {
  const [luz, cor, sombra] = CORES[quem];
  const id = `t-${quem}`;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <radialGradient id={id} cx=".36" cy=".3" r=".85">
          <stop offset="0" stopColor={luz} />
          <stop offset=".55" stopColor={cor} />
          <stop offset="1" stopColor={sombra} />
        </radialGradient>
        <filter id={`${id}-f`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" result="r" />
          <feDisplacementMap in="SourceGraphic" in2="r" scale="3" />
        </filter>
      </defs>
      <path filter={`url(#${id}-f)`} fill={`url(#${id})`} d="M52 6c3 10 12 16 21 26 10 11 15 23 13 37-3 18-18 27-36 27S17 87 14 69c-2-14 3-26 13-37C36 23 47 18 52 6z" />
      <ellipse cx="39" cy="53" rx="4.5" ry="6" fill="#1F1A17" />
      <ellipse cx="61" cy="53" rx="4.5" ry="6" fill="#1F1A17" />
      <circle cx="40.5" cy="50.5" r="1.5" fill="#fff" />
      <circle cx="62.5" cy="50.5" r="1.5" fill="#fff" />
      <path d="M46 63q4 3 8 0" fill="none" stroke="#1F1A17" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
