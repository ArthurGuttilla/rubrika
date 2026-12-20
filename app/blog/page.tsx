import type { Metadata } from "next";
import { ListaDoBlog } from "@/components/Blog";
import { ehCategoria, POSTS } from "@/lib/blog";
import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Blog", description: tr(await idioma(), "Textos da Rubrika sobre sala de aula, tecnologia e as regras da educação.", "Rubrika's writing on classrooms, technology and education rules.") };
}

export default async function Blog({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const { category } = await searchParams;
  const inicial = ehCategoria(category) ? category : null;
  return <ListaDoBlog key={inicial} posts={POSTS} inicial={inicial} />;
}
