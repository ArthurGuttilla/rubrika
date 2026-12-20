import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Geist, JetBrains_Mono } from "next/font/google";
import { Colofao } from "@/components/Colofao";
import { IdiomaProvider } from "@/components/Idioma";
import { Nav } from "@/components/Nav";
import { BarraDeTinta } from "@/components/BarraDeTinta";
import { Medicao } from "@/components/Medicao";
import { Moldura } from "@/components/Moldura";
import { DicaDeRolagem } from "@/components/DicaDeRolagem";
import { RolagemSuave } from "@/components/RolagemSuave";
import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--f-fraunces" });
const geist = Geist({ subsets: ["latin"], variable: "--f-geist" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono" });
const mao = Caveat({ subsets: ["latin"], variable: "--f-mao", preload: false });

export async function generateMetadata(): Promise<Metadata> {
  const l = await idioma();
  const titulo = tr(l, "Rubrika.AI | A sala de aula nunca mudou. Até agora.", "Rubrika.AI | The classroom never changed. Until now.");
  const descricao = tr(l,
    "O professor sobe o material uma vez e cada aluno aprende do seu jeito: em conversa, flashcards, quiz, áudio ou vídeo. Entre na lista de espera.",
    "Teachers upload their material once and every student learns their own way: chat, flashcards, quizzes, audio or video. Join the waitlist.");
  return {
    title: { default: titulo, template: "%s | Rubrika.AI" },
    description: descricao,
    openGraph: { title: titulo, description: descricao, locale: tr(l, "pt_BR", "en_US"), type: "website", siteName: "Rubrika.AI" },
  };
}
export const viewport: Viewport = { themeColor: "#120D0C" };

export default async function Layout({ children }: { children: React.ReactNode }) {
  const l = await idioma();
  return (
    <html lang={tr(l, "pt-BR", "en")} className={[fraunces, geist, mono, mao].map((f) => f.variable).join(" ")}>
      <body>
        <IdiomaProvider inicial={l}>
          <a href="#conteudo" className="btn btn-p fixed top-4 left-4 z-[60] -translate-y-24 focus:translate-y-0">{tr(l, "Pular para o conteúdo", "Skip to content")}</a>
          <RolagemSuave />
          <Moldura>
            <BarraDeTinta />
            <DicaDeRolagem />
            <Nav />
          </Moldura>
          <main id="conteudo">{children}</main>
          <Moldura>
            <Colofao />
            <Medicao />
          </Moldura>
        </IdiomaProvider>
      </body>
    </html>
  );
}
