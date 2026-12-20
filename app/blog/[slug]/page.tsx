import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TextoDoBlog } from "@/components/Blog";
import { peloSlug } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };
const SITE = "https://www.rubrika.ai";
const acha = async ({ params }: Props) => peloSlug((await params).slug) ?? notFound();

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { post: p, lingua } = await acha(props);
  const { titulo: title, resumo: description } = p[lingua];
  const url = (l: "pt" | "en") => `${SITE}/blog/${p.slug[l]}`;
  return {
    title, description, authors: [{ name: p.autor }],
    alternates: { canonical: url(lingua), languages: { "pt-BR": url("pt"), en: url("en") } }, // diz ao Google que são o mesmo texto em dois idiomas
    openGraph: { title, description, url: url(lingua), locale: lingua === "en" ? "en_US" : "pt_BR", type: "article", publishedTime: p.data, authors: [p.autor], siteName: "Rubrika.AI", images: p.capa ? [`${SITE}${p.capa}`] : undefined },
  };
}

export default async function Texto(props: Props) {
  return <TextoDoBlog {...await acha(props)} />;
}
