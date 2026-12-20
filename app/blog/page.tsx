import type { Metadata } from "next";
import { ListaDoBlog } from "@/components/Blog";
import { POSTS } from "@/lib/blog";
import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Blog", description: tr(await idioma(), "Textos da Rubrika sobre sala de aula, tecnologia e as regras da educação.", "Rubrika's writing on classrooms, technology and education rules.") };
}

export default function Blog() {
  return <ListaDoBlog posts={POSTS} />;
}
