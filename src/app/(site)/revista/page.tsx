import type { Metadata } from "next";
import { getImageProps } from "next/image";
import { InViewGroup, InViewItem } from "@/components/site/ScrollReveal";
import { Flipbook, type FlipbookPage } from "@/components/revista/Flipbook";
import { getRevistaPages } from "@/lib/revista";
import { revistaText } from "@/content/revista";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Revista",
  description: `Revista digital da ${site.name} — folheie as páginas online.`,
  alternates: { canonical: "/revista" },
  openGraph: { url: "/revista", title: `Revista — ${site.name}` },
};

export default async function RevistaPage() {
  const files = await getRevistaPages();

  const textOf = (src: string) => revistaText[decodeURIComponent(src.split("/").pop() ?? "")];

  const pages: FlipbookPage[] = files.map((src, i) => {
    const title = textOf(src)?.title;
    const alt = title
      ? `${title} — revista ${site.name}, página ${i + 1}`
      : `Revista ${site.name}, página ${i + 1}`;
    const { props } = getImageProps({
      src,
      alt,
      fill: true,
      quality: 75,
      sizes: "(min-width: 768px) 50vw, 100vw",
    });
    return { src: props.src, srcSet: props.srcSet, sizes: props.sizes, alt };
  });

  return (
    <section className="w-full bg-cloud px-5 pt-36 pb-24 sm:px-8 sm:pt-44 sm:pb-32 lg:px-14">
      <InViewGroup className="flex w-full flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <InViewItem>
          <span className="text-[0.6875rem] font-semibold tracking-[0.3em] text-gold uppercase">Edição digital</span>
          <h1 className="mt-3 font-display text-[4.5rem] leading-[0.9] font-semibold tracking-tight text-espresso sm:text-[7rem] lg:text-[10rem]">
            Revista
          </h1>
        </InViewItem>
        <InViewItem>
          <p className="max-w-sm text-[1rem] leading-relaxed text-espresso/60 lg:pb-5 lg:text-right">
            Folheie como uma revista de verdade: puxe o canto da página, use as setas ou toque nas miniaturas.
          </p>
        </InViewItem>
      </InViewGroup>

      <div className="mt-14 sm:mt-20">
        {pages.length > 0 ? (
          <>
            <Flipbook pages={pages} />
            <details className="group mt-16 w-full border-t border-espresso/10 pt-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.6875rem] font-semibold tracking-[0.3em] text-espresso/60 uppercase transition-colors hover:text-gold [&::-webkit-details-marker]:hidden">
                Ler o texto da revista
                <span className="text-[1.25rem] leading-none transition-transform duration-500 group-open:rotate-45">+</span>
              </summary>
              <ol className="mt-10 grid grid-cols-1 gap-x-14 gap-y-12 md:grid-cols-2">
                {files.map((src, i) => {
                  const page = textOf(src);
                  if (!page) return null;
                  return (
                    <li key={src}>
                      <span className="text-[0.625rem] font-semibold tracking-[0.3em] text-gold tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h2 className="mt-2 font-display text-[1.5rem] leading-tight font-semibold text-espresso">
                        {page.title}
                      </h2>
                      {page.text.map((t) => (
                        <p key={t} className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-espresso/65">
                          {t}
                        </p>
                      ))}
                    </li>
                  );
                })}
              </ol>
            </details>
          </>
        ) : (
          <div className="flex min-h-[40vh] w-full items-center justify-center rounded-sm border border-dashed border-espresso/20">
            <p className="font-display text-[1.75rem] text-espresso/50">Em breve.</p>
          </div>
        )}
      </div>
    </section>
  );
}
