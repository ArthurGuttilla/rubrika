import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Inter, JetBrains_Mono, UnifrakturMaguntia } from "next/font/google";
import { Colofao } from "@/components/Colofao";
import { Nav } from "@/components/Nav";
import { RolagemSuave } from "@/components/RolagemSuave";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT"], variable: "--f-fraunces" });
const inter = Inter({ subsets: ["latin"], variable: "--f-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono" });
const capitular = UnifrakturMaguntia({ weight: "400", subsets: ["latin"], variable: "--f-capitular", preload: false });
const mao = Caveat({ subsets: ["latin"], variable: "--f-mao", preload: false });

const titulo = "Rubrika.AI | A sala de aula nunca mudou. Até agora.";
const descricao = "O professor sobe o material uma vez e cada aluno aprende do seu jeito: em conversa, flashcards, quiz, áudio ou vídeo. Entre na lista de espera.";

export const metadata: Metadata = {
  title: { default: titulo, template: "%s | Rubrika.AI" },
  description: descricao,
  openGraph: { title: titulo, description: descricao, locale: "pt_BR", type: "website", siteName: "Rubrika.AI" },
};
export const viewport: Viewport = { themeColor: "#F5EEE3" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={[fraunces, inter, mono, capitular, mao].map((f) => f.variable).join(" ")}>
      <body>
        <a href="#conteudo" className="btn btn-p fixed top-4 left-4 z-[60] -translate-y-24 focus:translate-y-0">Pular para o conteúdo</a>
        <RolagemSuave />
        <Nav />
        <main id="conteudo">{children}</main>
        <Colofao />
      </body>
    </html>
  );
}
