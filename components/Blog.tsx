"use client";
import Link from "next/link";
import { dataDoPost, minutos, type Post } from "@/lib/blog";
import { CapaBlog } from "./Desenhos";
import { useIdioma } from "./Idioma";
import { Tinta } from "./Tinta";

function Assinatura({ post, className = "" }: { post: Post; className?: string }) {
  const { l, t } = useIdioma();
  const n = minutos(post[l]);
  return (
    <div className={`flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-sepia ${className}`}>
      <span className="font-medium text-tinta">{t("Por", "By")} {post.autor}</span>
      <time dateTime={post.data}>{dataDoPost(post, l)}</time>
      <span>{t(`${n} min de leitura`, `${n} min read`)}</span>
    </div>
  );
}

export function ListaDoBlog({ posts }: { posts: Post[] }) {
  const { l, t } = useIdioma();
  return (
    <div className="bg-pergaminho pt-36 pb-24 lg:pt-44 lg:pb-36">
      <div className="folio">
        <h1 className="h1 max-w-[14ch]">{t("Notas de", "Notes from")} <Tinta key={l} tipo="sublinhado" grosso={9}>{t("margem.", "the margin.")}</Tinta></h1>
        <p className="corpo-l mt-8 max-w-[48ch]">{t("Sobre a sala de aula, a tecnologia e as regras que mudam as duas.", "On the classroom, technology, and the rules that change both.")}</p>
        <ul className="mt-16 lg:mt-24">
          {posts.map((p) => (
            <li key={p.slug} className="border-t border-tinta/15 last:border-b">
              <Link href={`/blog/${p.slug}`} className="group grid items-center gap-x-14 gap-y-7 py-9 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:py-12">
                <CapaBlog nome={p.desenho} className="aspect-[4/3] w-full" />
                <div>
                  <p className="text-[15px] font-medium text-rubrika-700">{p[l].tema}</p>
                  <h2 className="mt-3 max-w-[24ch] text-[clamp(26px,3vw,46px)] leading-[1.08] font-medium tracking-[-0.03em] transition-colors group-hover:text-rubrika-700">{p[l].titulo}</h2>
                  <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-sepia">{p[l].resumo}</p>
                  <Assinatura post={p} className="mt-6" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function TextoDoBlog({ post }: { post: Post }) {
  const { l, t } = useIdioma();
  const { tema, titulo, resumo, partes } = post[l];
  return (
    <article className="bg-velino pt-32 pb-24 lg:pt-40 lg:pb-36">
      <div className="folio">
        <div className="mx-auto max-w-[760px]">
          <Link href="/blog" className="inline-flex min-h-11 items-center text-[15px] text-rubrika-700 hover:underline">← Blog</Link>
          <p className="mt-5 text-[15px] font-medium text-rubrika-700">{tema}</p>
          <h1 className="h2 mt-3">{titulo}</h1>
          <p className="corpo-l mt-6 text-sepia">{resumo}</p>
          <Assinatura post={post} className="mt-7" />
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
          <Link href="/#lista" className="btn btn-p mt-16">{t("Entrar na lista de espera", "Join the waitlist")}</Link>
        </div>
      </div>
    </article>
  );
}
