import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ImagePlaceholder } from "@/components/site/ImagePlaceholder";
import { InViewGroup, InViewItem } from "@/components/site/ScrollReveal";
import { Button } from "@/components/site/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArrowIcon } from "@/components/icons";
import { techJsonLd } from "@/lib/structured-data";
import { getTechPage, techPages, techPath } from "@/config/tecnologias";
import { clinics, site } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return techPages.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tech = getTechPage(slug);
  if (!tech) return {};
  const url = techPath(tech.slug);
  return {
    title: tech.metaTitle,
    description: tech.metaDescription,
    keywords: [
      ...tech.aliases,
      `${tech.name} Ipanema`,
      `${tech.name} Niterói`,
      `${tech.name} Rio de Janeiro`,
      "Dra. Bianca De Franco",
      "dermatologista",
    ],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${tech.metaTitle} — ${site.name}`,
      description: tech.metaDescription,
      images: [{ url: tech.image, alt: tech.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${tech.metaTitle} — ${site.name}`,
      description: tech.metaDescription,
      images: [tech.image],
    },
  };
}

export default async function TechPageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tech = getTechPage(slug);
  if (!tech) notFound();

  const others = techPages.filter((t) => t.slug !== tech.slug);

  return (
    <>
      <JsonLd data={techJsonLd(tech)} />

      {/* Abertura: H1 + parágrafo-resposta (o trecho que buscadores e IAs citam). */}
      <section className="w-full bg-sand-soft px-5 pt-36 pb-16 sm:px-8 sm:pt-44 sm:pb-20 lg:px-14">
        <nav aria-label="Navegação estrutural">
          <InViewItem>
            <Link
              href="/tratamentos"
              className="inline-flex items-center gap-1.5 text-[0.75rem] font-medium tracking-[0.12em] text-espresso/50 uppercase transition-colors hover:text-gold"
            >
              <ArrowIcon className="size-3.5 rotate-180" />
              Tratamentos
            </Link>
          </InViewItem>
        </nav>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <InViewItem>
              <p className="text-[0.6875rem] font-semibold tracking-[0.3em] text-gold uppercase">
                Tecnologia · {tech.kind}
              </p>
            </InViewItem>
            <InViewItem className="mt-4">
              <h1 className="font-display text-[2.5rem] leading-[1.04] font-semibold tracking-tight text-espresso sm:text-[3.5rem] lg:text-[4.25rem]">
                {tech.fullName}
              </h1>
            </InViewItem>
            <InViewItem className="mt-3">
              <p className="font-display text-xl text-espresso/70 sm:text-2xl">
                com a Dra. Bianca De Franco · Ipanema e Niterói
              </p>
            </InViewItem>
            <InViewItem className="mt-8">
              <p className="max-w-2xl text-[1.0625rem] leading-relaxed text-espresso/75">
                {tech.summary}
              </p>
            </InViewItem>
            <InViewItem className="mt-10 flex flex-wrap gap-3">
              <Button href={tech.whatsapp} variant="primary" external>
                Agendar avaliação de {tech.name}
              </Button>
            </InViewItem>
          </div>
          <InViewItem className="lg:col-span-5">
            <ImagePlaceholder
              src={tech.image}
              alt={tech.imageAlt}
              aspect="aspect-[4/5]"
              priority
              sizes="(min-width:1024px) 40vw, 100vw"
            />
          </InViewItem>
        </div>
      </section>

      {/* Como funciona */}
      <section className="w-full bg-cloud px-5 py-20 sm:px-8 sm:py-24 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <InViewItem className="lg:col-span-4">
            <h2 className="font-display text-[2rem] leading-[1.1] font-semibold tracking-tight text-espresso sm:text-[2.5rem]">
              Como o {tech.name} funciona
            </h2>
          </InViewItem>
          <InViewGroup className="flex flex-col gap-5 lg:col-span-8">
            {tech.howItWorks.map((p) => (
              <InViewItem key={p}>
                <p className="text-[1.0625rem] leading-relaxed text-espresso/70">{p}</p>
              </InViewItem>
            ))}
          </InViewGroup>
        </div>
      </section>

      {/* Indicações e áreas */}
      <section className="w-full bg-cloud px-5 pb-20 sm:px-8 sm:pb-24 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          <div>
            <InViewItem>
              <h2 className="font-display text-2xl font-semibold text-espresso sm:text-3xl">
                Para quem o {tech.name} é indicado
              </h2>
            </InViewItem>
            <InViewGroup className="mt-6 border-t border-espresso/12">
              {tech.indications.map((item, i) => (
                <InViewItem key={item} className="flex items-baseline gap-5 border-b border-espresso/12 py-4">
                  <span className="font-display text-[0.8125rem] tracking-[0.2em] text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1rem] leading-relaxed text-espresso/80">{item}</span>
                </InViewItem>
              ))}
            </InViewGroup>
          </div>
          <div>
            <InViewItem>
              <h2 className="font-display text-2xl font-semibold text-espresso sm:text-3xl">
                Áreas tratadas com {tech.name}
              </h2>
            </InViewItem>
            <InViewGroup className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
              {(
                [
                  ["Rosto e pescoço", tech.areas.face],
                  ["Corpo", tech.areas.body],
                ] as const
              ).map(([title, list]) => (
                <InViewItem key={title}>
                  <h3 className="text-[0.6875rem] font-semibold tracking-[0.2em] text-gold uppercase">
                    {title}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {list.map((area) => (
                      <li
                        key={area}
                        className="rounded-full border border-espresso/15 px-4 py-1.5 text-sm text-espresso/75"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </InViewItem>
              ))}
            </InViewGroup>
            <InViewItem className="mt-10">
              <p className="text-[0.9375rem] leading-relaxed text-espresso/60">{tech.combines}</p>
            </InViewItem>
          </div>
        </div>
      </section>

      {/* Etapas */}
      <section className="w-full bg-espresso px-5 py-20 text-cloud sm:px-8 sm:py-24 lg:px-14">
        <InViewItem>
          <h2 className="font-display text-[2rem] leading-[1.1] font-semibold tracking-tight sm:text-[2.5rem]">
            Como é o tratamento com {tech.name}
          </h2>
        </InViewItem>
        <InViewGroup className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {tech.steps.map((step, i) => (
            <InViewItem key={step.title} className="border-t border-cloud/15 pt-6">
              <span className="font-display text-[0.8125rem] tracking-[0.2em] text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl font-medium">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cloud/60">{step.text}</p>
            </InViewItem>
          ))}
        </InViewGroup>
      </section>

      {/* Perguntas frequentes — o mesmo conteúdo vai no FAQPage do JSON-LD. */}
      <section className="w-full bg-cloud px-5 py-20 sm:px-8 sm:py-24 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <InViewItem className="lg:col-span-4">
            <h2 className="font-display text-[2rem] leading-[1.1] font-semibold tracking-tight text-espresso sm:text-[2.5rem]">
              Perguntas frequentes sobre o {tech.name}
            </h2>
          </InViewItem>
          <div className="border-t border-espresso/12 lg:col-span-8">
            {tech.faq.map((f) => (
              <details key={f.q} className="group border-b border-espresso/12">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg font-medium text-espresso transition-colors hover:text-gold sm:text-xl [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <span
                    aria-hidden
                    className="text-2xl leading-none text-gold transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 text-[1rem] leading-relaxed text-espresso/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Onde fazer — reforça a associação tecnologia ↔ médica ↔ local. */}
      <section className="w-full bg-sand-soft px-5 py-20 sm:px-8 sm:py-24 lg:px-14">
        <InViewItem>
          <h2 className="font-display text-[2rem] leading-[1.1] font-semibold tracking-tight text-espresso sm:text-[2.5rem]">
            Onde fazer {tech.name} no Rio de Janeiro
          </h2>
        </InViewItem>
        <InViewItem className="mt-4">
          <p className="max-w-2xl text-[1rem] leading-relaxed text-espresso/65">
            O {tech.name} é realizado pela dermatologista {site.name} ({site.crm}), membro da
            Sociedade Brasileira de Dermatologia, nas clínicas de Ipanema e de Niterói.
          </p>
        </InViewItem>
        <InViewGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {clinics.map((clinic) => (
            <InViewItem key={clinic.id}>
              <div className="flex h-full flex-col rounded-[1.5rem] border border-espresso/10 bg-cloud/60 p-8">
                <h3 className="font-display text-xl font-semibold text-espresso">
                  {tech.name} em {clinic.id === "ipanema" ? "Ipanema" : "Niterói"}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso/60">{clinic.address}</p>
                <p className="mt-1 text-[0.9375rem] text-espresso/60">{clinic.hours}</p>
                <div className="mt-6">
                  <Button href={clinic.whatsapp} variant="ghost" external>
                    WhatsApp {clinic.phoneLabel}
                  </Button>
                </div>
              </div>
            </InViewItem>
          ))}
        </InViewGroup>

        {others.length > 0 ? (
          <InViewItem className="mt-14">
            <p className="text-[0.6875rem] font-semibold tracking-[0.2em] text-gold uppercase">
              Conheça também
            </p>
            <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={techPath(o.slug)}
                  className="group inline-flex items-center gap-2 font-display text-xl font-medium text-espresso transition-colors hover:text-gold"
                >
                  {o.fullName}
                  <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </InViewItem>
        ) : null}

        <InViewItem className="mt-14">
          <p className="max-w-2xl text-[0.8125rem] leading-relaxed text-espresso/45">
            Conteúdo educativo, sem promessa de resultado. A indicação, o número de sessões e a
            resposta ao tratamento variam de pessoa para pessoa e são definidos em consulta médica.
          </p>
        </InViewItem>
      </section>
    </>
  );
}
