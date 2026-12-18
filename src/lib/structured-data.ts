import { site, clinics, clinicSchema, socialLinks } from "@/config/site";
import { techPages } from "@/config/tecnologias";

const abs = (path: string) => new URL(path, site.url).toString();

const sameAs = socialLinks
  .map((l) => l.href)
  .filter((h): h is string => typeof h === "string" && h.startsWith("http"));

/**
 * Grafo principal do site: perfil da dermatologista, as duas clínicas
 * (MedicalClinic) e o WebSite. Serve tanto para rich results do Google quanto
 * para dar contexto factual às buscas com IA (AI Overviews, ChatGPT, Perplexity).
 */
export function siteJsonLd() {
  const personId = `${site.url}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "pt-BR",
        publisher: { "@id": personId },
      },
      {
        "@type": ["Person", "Physician"],
        "@id": personId,
        name: site.name,
        jobTitle: "Dermatologista",
        medicalSpecialty: "Dermatologic",
        image: abs(site.ogImage),
        url: site.url,
        description: site.description,
        sameAs,
        memberOf: {
          "@type": "MedicalOrganization",
          name: "Sociedade Brasileira de Dermatologia",
        },
        knowsAbout: [
          ...techPages.flatMap((t) => [t.name, t.fullName]),
          "Ultrassom microfocado",
          "Radiofrequência",
          "Tricologia",
          "Dermatologia estética",
        ],
        makesOffer: techPages.map((t) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "MedicalProcedure",
            "@id": `${site.url}/tecnologias/${t.slug}#procedure`,
            name: t.fullName,
            url: `${site.url}/tecnologias/${t.slug}`,
          },
        })),
      },
      ...clinics.map((c) => {
        const s = clinicSchema[c.id];
        return {
          "@type": "MedicalClinic",
          "@id": `${site.url}/#clinic-${c.id}`,
          name: `${site.name} — ${c.name}`,
          url: site.url,
          image: abs(site.ogImage),
          telephone: s.telephone,
          medicalSpecialty: "Dermatologic",
          priceRange: "$$",
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "19:00",
          },
          address: {
            "@type": "PostalAddress",
            streetAddress: s.streetAddress,
            addressLocality: s.locality,
            addressRegion: s.region,
            ...(s.postalCode ? { postalCode: s.postalCode } : {}),
            addressCountry: "BR",
          },
          founder: { "@id": personId },
        };
      }),
    ],
  };
}

/** Dados estruturados de um artigo do blog (MedicalWebPage + BlogPosting). */
export function articleJsonLd(post: {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image?: string;
  category: string;
}) {
  const urlAbs = `${site.url}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${urlAbs}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "pt-BR",
    articleSection: post.category,
    image: post.image ? abs(post.image) : abs(site.ogImage),
    mainEntityOfPage: { "@type": "WebPage", "@id": urlAbs },
    author: { "@type": "Person", name: site.name, url: site.url },
    publisher: { "@type": "Person", name: site.name, url: site.url },
  };
}

/**
 * Página de tecnologia: MedicalWebPage + procedimento + FAQPage + breadcrumbs.
 * Liga o nome do aparelho (Linear Z, XERF) à médica e às clínicas pelos mesmos
 * @id do grafo principal — é essa associação explícita que buscadores e IAs leem.
 */
export function techJsonLd(tech: {
  slug: string;
  name: string;
  fullName: string;
  kind: string;
  aliases: string[];
  metaDescription: string;
  summary: string;
  image: string;
  indications: string[];
  areas: { face: string[]; body: string[] };
  faq: { q: string; a: string }[];
}) {
  const urlAbs = `${site.url}/tecnologias/${tech.slug}`;
  const personId = `${site.url}/#person`;
  const clinicRefs = clinics.map((c) => ({ "@id": `${site.url}/#clinic-${c.id}` }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${urlAbs}#webpage`,
        url: urlAbs,
        name: `${tech.fullName} — ${site.name}`,
        description: tech.metaDescription,
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${urlAbs}#procedure` },
        mainEntity: { "@id": `${urlAbs}#procedure` },
        primaryImageOfPage: abs(tech.image),
        author: { "@id": personId },
        reviewedBy: { "@id": personId },
        lastReviewed: new Date().toISOString().slice(0, 10),
        audience: { "@type": "PeopleAudience", geographicArea: "Rio de Janeiro e Niterói, RJ" },
        breadcrumb: { "@id": `${urlAbs}#breadcrumb` },
      },
      {
        "@type": "MedicalProcedure",
        "@id": `${urlAbs}#procedure`,
        name: tech.fullName,
        alternateName: tech.aliases,
        description: tech.summary,
        procedureType: "https://schema.org/NoninvasiveProcedure",
        bodyLocation: [...tech.areas.face, ...tech.areas.body],
        image: abs(tech.image),
        url: urlAbs,
        relevantSpecialty: "Dermatologic",
        howPerformed: `Aplicação de ${tech.kind.toLowerCase()} em consultório dermatológico.`,
        indication: tech.indications.map((name) => ({ "@type": "MedicalIndication", name })),
        provider: [{ "@id": personId }, ...clinicRefs],
      },
      {
        "@type": "Service",
        "@id": `${urlAbs}#service`,
        name: `${tech.name} com a Dra. Bianca De Franco`,
        serviceType: tech.fullName,
        provider: { "@id": personId },
        areaServed: [
          { "@type": "City", name: "Rio de Janeiro" },
          { "@type": "City", name: "Niterói" },
        ],
        availableChannel: clinicRefs.map((ref) => ({
          "@type": "ServiceChannel",
          serviceLocation: ref,
        })),
        url: urlAbs,
      },
      {
        "@type": "FAQPage",
        "@id": `${urlAbs}#faq`,
        mainEntity: tech.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${urlAbs}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Tratamentos", item: `${site.url}/tratamentos` },
          { "@type": "ListItem", position: 3, name: tech.fullName, item: urlAbs },
        ],
      },
    ],
  };
}
