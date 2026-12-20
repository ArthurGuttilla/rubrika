import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TextoDoBlog } from "@/components/Blog";
import { POSTS } from "@/lib/blog";
import { idioma } from "@/lib/idiomaServidor";

type Props = { params: Promise<{ slug: string }> };
const acha = async ({ params }: Props) => { const { slug } = await params; return POSTS.find((p) => p.slug === slug) ?? notFound(); };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await acha(props);
  const { titulo: title, resumo: description } = p[await idioma()];
  return { title, description, authors: [{ name: p.autor }], openGraph: { title, description, type: "article", publishedTime: p.data, authors: [p.autor], siteName: "Rubrika.AI", images: p.capa ? [`https://www.rubrika.ai${p.capa}`] : undefined } };
}

export default async function Texto(props: Props) {
  return <TextoDoBlog post={await acha(props)} />;
}
