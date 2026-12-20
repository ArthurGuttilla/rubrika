"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIAS, dataDoPost, minutos, type Categoria, type Post } from "@/lib/blog";
import { tr, type Idioma } from "@/lib/idioma";
import { CapaBlog } from "./Desenhos";
import { useIdioma } from "./Idioma";
import { Tinta } from "./Tinta";

function Assinatura({ post, l, className = "" }: { post: Post; l: Idioma; className?: string }) {
  const t = (pt: string, en: string) => tr(l, pt, en);
  const n = minutos(post[l]);
  return (
    <div className={`flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-sepia ${className}`}>
      <span className="font-medium text-tinta">{t("Por", "By")} {post.autor}</span>
      <time dateTime={post.data}>{dataDoPost(post, l)}</time>
      <span>{t(`${n} min de leitura`, `${n} min read`)}</span>
    </div>
  );
}

export function ListaDoBlog({ posts, inicial }: { posts: Post[]; inicial: Categoria | null }) {
  const { l, t } = useIdioma();
  const [filtro, setFiltro] = useState(inicial);
  const categorias = (Object.keys(CATEGORIAS) as Categoria[]).filter((c) => posts.some((p) => p.categoria === c));
  const filtra = (c: Categoria | null) => {
    setFiltro(c);
    history.replaceState(null, "", c ? `/blog?category=${c}` : "/blog"); // o endereço guarda o filtro, para compartilhar
  };
  return (
    <div className="bg-pergaminho pt-36 pb-24 lg:pt-44 lg:pb-36">
      <div className="folio">
        <h1 className="h1 max-w-[14ch]">{t("Notas de", "Notes from")} <Tinta key={l} tipo="sublinhado" grosso={9}>{t("margem.", "the margin.")}</Tinta></h1>
        <p className="corpo-l mt-8 max-w-[48ch]">{t("Sobre a sala de aula, a tecnologia e as regras que mudam as duas.", "On the classroom, technology, and the rules that change both.")}</p>
        <div role="group" aria-label={t("Filtrar por categoria", "Filter by category")} className="mt-12 flex flex-wrap gap-2 lg:mt-16">
          {[null, ...categorias].map((c) => (
            <button key={c ?? "todas"} type="button" aria-pressed={filtro === c} onClick={() => filtra(c)} className={`min-h-11 rounded-full border px-5 text-[15px] font-medium transition-colors ${filtro === c ? "border-tinta bg-tinta text-white" : "border-tinta/20 text-tinta hover:border-tinta/60"}`}>{c ? CATEGORIAS[c][l] : t("Todos", "All")}</button>
          ))}
        </div>
        <ul className="mt-10 lg:mt-14">
          {posts.filter((p) => !filtro || p.categoria === filtro).map((p) => (
            <li key={p.slug.pt} className="border-t border-tinta/15 last:border-b">
              <Link href={`/blog/${p.slug[l]}`} className="group grid items-center gap-x-14 gap-y-7 py-9 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:py-12">
                <CapaBlog nome={p.desenho} className="aspect-[4/3] w-full" />
                <div>
                  <p className="text-[15px] font-medium text-rubrika-700">{CATEGORIAS[p.categoria][l]}</p>
                  <h2 className="mt-3 max-w-[24ch] text-[clamp(26px,3vw,46px)] leading-[1.08] font-medium tracking-[-0.03em] transition-colors group-hover:text-rubrika-700">{p[l].titulo}</h2>
                  <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-sepia">{p[l].resumo}</p>
                  <Assinatura post={p} l={l} className="mt-6" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** O endereço manda no idioma: quem abre um link em inglês lê em inglês. Depois, o botão PT/EN troca o texto e o endereço. */
export function TextoDoBlog({ post, lingua }: { post: Post; lingua: Idioma }) {
  const { l: escolhida, muda } = useIdioma();
  const router = useRouter();
  const [pronto, setPronto] = useState(false); // o resto do site já está no idioma do endereço
  useEffect(() => {
    if (escolhida === lingua) setPronto(true);
    else if (pronto) router.replace(`/blog/${post.slug[escolhida]}`, { scroll: false });
    else muda(lingua);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [escolhida, lingua]);
  const l = pronto ? escolhida : lingua;
  const t = (pt: string, en: string) => tr(l, pt, en);
  const { titulo, resumo, partes } = post[l];
  return (
    <article lang={t("pt-BR", "en")} className="bg-velino pt-32 pb-24 lg:pt-40 lg:pb-36">
      <div className="folio">
        <div className="mx-auto max-w-[760px]">
          <Link href="/blog" className="inline-flex min-h-11 items-center text-[15px] text-rubrika-700 hover:underline">← Blog</Link>
          <p className="mt-5 text-[15px] font-medium"><Link href={`/blog?category=${post.categoria}`} className="text-rubrika-700 hover:underline">{CATEGORIAS[post.categoria][l]}</Link></p>
          <h1 className="h2 mt-3">{titulo}</h1>
          <p className="corpo-l mt-6 text-sepia">{resumo}</p>
          <Assinatura post={post} l={l} className="mt-7" />
          <CapaBlog nome={post.desenho} className="mt-10 aspect-[4/3] w-full sm:aspect-[16/9] sm:p-[3%]" />
          <div className="mt-12 flex flex-col gap-12">
            {partes.map((s, i) => (
              <section key={i}>
                {s.titulo && <h2 className="h3">{s.titulo}</h2>}
                {s.imagem && (
                  <figure className="mt-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.imagem.src} alt={s.imagem.alt} width={1200} height={Math.round(1200 / s.imagem.prop)} loading="lazy" decoding="async" className="h-auto w-full rounded-md" />
                    <figcaption className="mt-3 text-[14px] text-sepia">{s.imagem.legenda}</figcaption>
                  </figure>
                )}
                {s.paragrafos.map((x) => <p key={x} className="mt-4 text-[18px] leading-[1.7] first:mt-0">{x}</p>)}
              </section>
            ))}
          </div>
          <Link href={post.chamada?.href ?? "/#lista"} className="btn btn-p mt-16">{post.chamada?.[l] ?? t("Entrar na lista de espera", "Join the waitlist")}</Link>
        </div>
      </div>
    </article>
  );
}
