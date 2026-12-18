import { waFor } from "./content";

/**
 * Páginas individuais das tecnologias (/tecnologias/[slug]).
 *
 * Pensadas para busca tradicional (SEO) e para buscas com IA (GEO): cada página
 * associa, em texto e em dados estruturados, o nome da tecnologia à Dra. Bianca
 * De Franco e às clínicas de Ipanema e Niterói. Por isso o nome da médica e das
 * cidades aparece de forma natural ao longo do texto — sem repetição forçada,
 * que o Google penaliza como "keyword stuffing".
 *
 * Linguagem: educativa e sem promessa de resultado (Resolução CFM 2.336/2023).
 * Revise com a Dra. Bianca antes de publicar qualquer alteração.
 */

export type TechFaq = { q: string; a: string };

export type TechPage = {
  slug: string;
  /** Nome curto, como as pessoas pesquisam. */
  name: string;
  /** Nome completo usado no H1. */
  fullName: string;
  /** Categoria da tecnologia, para o eyebrow e o schema. */
  kind: string;
  /** Outras grafias e termos de busca. */
  aliases: string[];
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  /** Parágrafo-resposta logo abaixo do H1 — é o trecho que IAs e o Google costumam citar. */
  summary: string;
  howItWorks: string[];
  indications: string[];
  areas: { face: string[]; body: string[] };
  steps: { title: string; text: string }[];
  combines: string;
  faq: TechFaq[];
  whatsapp: string;
};

const linearZ: TechPage = {
  slug: "linear-z-ultrassom-microfocado",
  name: "Linear Z",
  fullName: "Linear Z — Ultrassom Microfocado",
  kind: "Ultrassom micro e macrofocado",
  aliases: ["Linear Z", "LinearZ", "Linear-Z", "ultrassom microfocado", "lifting sem cortes"],
  metaTitle: "Linear Z (Ultrassom Microfocado) em Ipanema e Niterói",
  metaDescription:
    "Linear Z com a dermatologista Dra. Bianca De Franco, em Ipanema (RJ) e Niterói: ultrassom micro e macrofocado que estimula colágeno para tratar a flacidez do rosto e do corpo, sem cortes.",
  image: "/equipamentos/linear-z-dra-bianca-de-franco.jpg",
  imageAlt: "Aparelho Linear Z de ultrassom microfocado no consultório da Dra. Bianca De Franco",
  summary:
    "O Linear Z é uma tecnologia de ultrassom micro e macrofocado que estimula a produção de colágeno para tratar a flacidez. A dermatologista Dra. Bianca De Franco realiza o Linear Z em suas clínicas de Ipanema, no Rio de Janeiro, e de Niterói, em tratamentos faciais e corporais que buscam efeito lifting, firmeza e definição dos contornos — sem dor, sem cortes e sem afastamento da rotina.",
  howItWorks: [
    "O Linear Z emite feixes de ultrassom concentrados em pontos e profundidades controladas da pele. Nesses pontos, a energia gera um aquecimento preciso que estimula o organismo a produzir colágeno novo.",
    "Por trabalhar tanto com ultrassom microfocado quanto macrofocado, o Linear Z alcança camadas diferentes: das mais profundas, que sustentam o contorno do rosto, às mais superficiais, ligadas à textura e à firmeza da pele.",
    "O colágeno se reorganiza nas semanas seguintes. Por isso a evolução é gradual e progressiva, com aspecto natural.",
    "O Linear Z não dói e, segundo o fabricante, é o ultrassom mais rápido do mundo atualmente — o que torna as sessões mais curtas e confortáveis.",
  ],
  indications: [
    "Flacidez leve a moderada do rosto e do pescoço",
    "Perda de definição do contorno facial e do ângulo da mandíbula",
    "Papada e flacidez na região abaixo do queixo",
    "Flacidez nas pálpebras e ao redor dos olhos",
    "Flacidez corporal em braços, coxas, culote e abdome",
    "Prevenção e manutenção do envelhecimento da pele",
  ],
  areas: {
    face: ["Bochechas", "Pálpebras", "Papada", "Contorno da mandíbula", "Pescoço"],
    body: ["Face interna dos braços", "Coxas", "Culote", "Abdome"],
  },
  steps: [
    {
      title: "Consulta médica com a dermatologista",
      text: "Na consulta médica, a Dra. Bianca avalia o grau de flacidez, a espessura da pele e o objetivo de cada paciente para decidir se o Linear Z é indicado e como desenhar o tratamento.",
    },
    {
      title: "Aplicação",
      text: "O procedimento é feito no consultório e não dói. Como o Linear Z é, segundo o fabricante, o ultrassom mais rápido do mundo atualmente, a aplicação é ágil.",
    },
    {
      title: "Depois do Linear Z",
      text: "É possível retomar a rotina logo após a sessão. Vermelhidão leve ou sensibilidade local podem acontecer e costumam passar em pouco tempo.",
    },
    {
      title: "Evolução",
      text: "O estímulo de colágeno é progressivo e segue por semanas a meses. O número de sessões e o intervalo de manutenção são definidos na consulta.",
    },
  ],
  combines:
    "O Linear Z pode ser combinado à radiofrequência XERF, a bioestimuladores de colágeno e à toxina botulínica em um plano de tratamento da flacidez. A combinação ideal é definida pela Dra. Bianca De Franco na consulta médica.",
  faq: [
    {
      q: "O que é o Linear Z?",
      a: "O Linear Z é um aparelho de ultrassom micro e macrofocado usado para estimular a produção de colágeno e tratar a flacidez do rosto e do corpo, sem cortes.",
    },
    {
      q: "Onde fazer Linear Z no Rio de Janeiro?",
      a: "A dermatologista Dra. Bianca De Franco realiza o Linear Z na clínica de Ipanema (Rua Visconde de Pirajá, 608) e na clínica de Niterói (Icaraí). O agendamento da consulta médica é feito pelo WhatsApp.",
    },
    {
      q: "Linear Z é a mesma coisa que ultrassom microfocado?",
      a: "O Linear Z é um equipamento que utiliza ultrassom microfocado e também macrofocado. “Ultrassom microfocado” é o nome da tecnologia; Linear Z é o nome do aparelho.",
    },
    {
      q: "O Linear Z dói?",
      a: "Não. O Linear Z não dói, e por ser, segundo o fabricante, o ultrassom mais rápido do mundo atualmente, a sessão também é rápida e confortável.",
    },
    {
      q: "Quando aparece o resultado do Linear Z?",
      a: "Como o Linear Z age estimulando colágeno novo, a evolução é gradual: costuma ser percebida ao longo de semanas e continuar por alguns meses. A resposta varia entre os pacientes.",
    },
    {
      q: "Quantas sessões de Linear Z são necessárias?",
      a: "Depende do grau de flacidez, da área tratada e do objetivo. O número de sessões e a manutenção são definidos individualmente na consulta com a Dra. Bianca De Franco.",
    },
    {
      q: "Qual a diferença entre Linear Z e XERF?",
      a: "Os dois estimulam colágeno, mas com energias diferentes: o Linear Z usa ultrassom focado em pontos e profundidades específicas, e o XERF usa radiofrequência, que aquece a pele de forma mais ampla. Em muitos casos eles são combinados.",
    },
  ],
  whatsapp: waFor("Linear Z (Ultrassom Microfocado)"),
};

const xerf: TechPage = {
  slug: "xerf-radiofrequencia",
  name: "XERF",
  fullName: "XERF — Radiofrequência",
  kind: "Radiofrequência",
  aliases: ["XERF", "Xerf", "radiofrequência XERF", "radiofrequência para flacidez"],
  metaTitle: "XERF (Radiofrequência) em Ipanema e Niterói",
  metaDescription:
    "XERF com a dermatologista Dra. Bianca De Franco, em Ipanema (RJ) e Niterói: radiofrequência que aquece camadas profundas da pele e estimula colágeno, para firmeza e qualidade da pele do rosto e do corpo.",
  image: "/equipamentos/xerf-radiofrequencia-dra-bianca-de-franco.jpg",
  imageAlt: "Aparelho XERF de radiofrequência no consultório da Dra. Bianca De Franco",
  summary:
    "O XERF é uma tecnologia de radiofrequência que aquece as camadas profundas da pele para estimular a produção de colágeno, contribuindo para a firmeza e a qualidade da pele. A dermatologista Dra. Bianca De Franco realiza o XERF em suas clínicas de Ipanema, no Rio de Janeiro, e de Niterói, no rosto e no corpo, com aplicação confortável e sem afastamento da rotina.",
  howItWorks: [
    "O XERF transmite energia de radiofrequência para a pele, gerando um aquecimento controlado das camadas profundas.",
    "Esse aquecimento estimula a pele a produzir e reorganizar o colágeno, que dá sustentação e firmeza à pele. Dessa forma, o XERF contribui para o reposicionamento da pele.",
    "Os efeitos aparecem de forma progressiva, conforme o colágeno se renova nas semanas seguintes à aplicação.",
  ],
  indications: [
    "Flacidez do rosto e do pescoço",
    "Perda de firmeza e de qualidade da pele",
    "Papada e contorno facial pouco definido",
    "Flacidez nas pálpebras e ao redor dos olhos",
    "Flacidez corporal em braços, coxas, culote e abdome",
    "Manutenção dos resultados de outros tratamentos de colágeno",
  ],
  areas: {
    face: ["Bochechas", "Pálpebras", "Papada", "Contorno da mandíbula", "Pescoço"],
    body: ["Face interna dos braços", "Coxas", "Culote", "Abdome"],
  },
  steps: [
    {
      title: "Consulta médica com a dermatologista",
      text: "Na consulta médica, a Dra. Bianca avalia a pele, o grau de flacidez e o objetivo de cada paciente para indicar o XERF e definir as áreas e a intensidade da aplicação.",
    },
    {
      title: "Aplicação",
      text: "O XERF é aplicado no consultório, com anestésico tópico quando indicado. A sensação mais comum é de calor na área tratada.",
    },
    {
      title: "Depois do XERF",
      text: "Não há afastamento da rotina. Vermelhidão leve pode aparecer logo após a sessão e costuma passar rapidamente.",
    },
    {
      title: "Evolução",
      text: "A melhora da firmeza é progressiva ao longo das semanas. O número de sessões e a manutenção são definidos na consulta.",
    },
  ],
  combines:
    "O XERF pode ser associado ao ultrassom microfocado Linear Z, a bioestimuladores de colágeno, a skinboosters e a lasers em um plano de rejuvenescimento. A combinação ideal é definida pela Dra. Bianca De Franco na consulta médica.",
  faq: [
    {
      q: "O que é o XERF?",
      a: "O XERF é um aparelho de radiofrequência que aquece as camadas profundas da pele para estimular colágeno, sendo usado no tratamento da flacidez e na melhora da qualidade da pele do rosto e do corpo.",
    },
    {
      q: "Onde fazer XERF no Rio de Janeiro?",
      a: "A dermatologista Dra. Bianca De Franco realiza o XERF na clínica de Ipanema (Rua Visconde de Pirajá, 608) e na clínica de Niterói (Icaraí). O agendamento da consulta médica é feito pelo WhatsApp.",
    },
    {
      q: "O XERF dói?",
      a: "A aplicação costuma ser confortável. A sensação mais comum é de calor, e pode ser usado anestésico tópico. A tolerância varia de pessoa para pessoa.",
    },
    {
      q: "Precisa de afastamento depois do XERF?",
      a: "Não. É possível voltar às atividades logo após a sessão. Vermelhidão leve pode acontecer e costuma passar em pouco tempo.",
    },
    {
      q: "Quando aparece o resultado do XERF?",
      a: "A evolução é progressiva, acompanhando a produção de colágeno novo ao longo das semanas. A resposta varia entre os pacientes.",
    },
    {
      q: "Quantas sessões de XERF são necessárias?",
      a: "Depende da área, do grau de flacidez e do objetivo. O protocolo é definido individualmente na consulta com a Dra. Bianca De Franco.",
    },
    {
      q: "Qual a diferença entre XERF e Linear Z?",
      a: "O XERF usa radiofrequência, que aquece a pele de forma mais ampla, e o Linear Z usa ultrassom focado em pontos e profundidades específicas. Os dois estimulam colágeno e muitas vezes são combinados no mesmo plano de tratamento.",
    },
  ],
  whatsapp: waFor("XERF (Radiofrequência)"),
};

export const techPages: TechPage[] = [linearZ, xerf];

export const getTechPage = (slug: string) => techPages.find((t) => t.slug === slug);

export const techPath = (slug: string) => `/tecnologias/${slug}`;
