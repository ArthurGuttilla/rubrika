"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Cabeçalho, rodapé e enfeites do site. A tela do celular na aula ao vivo (/aula) fica sem eles. */
export function Moldura({ children }: { children: ReactNode }) {
  return usePathname().startsWith("/aula/") ? null : children;
}
