/**
 * Texto de cada página da revista, pelo nome do arquivo em `public/revista`.
 * Vira o `alt` da imagem (title) e a transcrição abaixo do flipbook — é o que
 * o Google e os leitores de tela conseguem ler, já que as páginas são imagens.
 */
export type RevistaPageText = { title: string; text: string[] };

export const revistaText: Record<string, RevistaPageText> = {
  "01.jpg": {
    title: "Capa — Dermatologia: ciência, tecnologia e naturalidade",
    text: ["Dermatologia. Ciência, tecnologia e naturalidade.", "Dra. Bianca De Franco — Dermatologia."],
  },
  "02.jpg": {
    title: "Sobre nós — Cuidar da pele é entender o seu tempo",
    text: [
      "Na nossa clínica, acreditamos que a beleza real nasce do equilíbrio entre ciência, saúde e naturalidade.",
      "Cada pele tem uma história e necessidade únicas. Por isso, nosso acompanhamento é personalizado, unindo prevenção, promoção à saúde e tratamentos que respeitam a sua individualidade e o seu tempo — hoje e no futuro.",
      "Nosso objetivo é cuidar da sua pele em todas as fases da vida.",
      "Dra. Bianca De Franco, dermatologista: médica dermatologista pela UERJ, especialista em tricologia, dermatologia clínica e cosmiatria. Abordagem individualizada, com foco em saúde da pele, naturalidade e gerenciamento do envelhecimento.",
      "Dr. Carlos Arthur Athayde, dermatologista: médico dermatologista pela UNIRIO, especialista em oncologia cutânea pelo INCA. Atua em dermatologia clínica, avaliação de pintas e mapeamento corporal com FotoFinder, ao lado da Dra. Bianca no cuidado integral de cada paciente.",
    ],
  },
  "03.jpg": {
    title: "Nossa abordagem — Cada pele tem uma história, cada tratamento, uma estratégia",
    text: [
      "Acreditamos que a dermatologia abrange o cuidado integral do maior órgão do corpo humano, prevenindo doenças e melhorando sua autoestima. É sobre entender a sua pele, o seu tempo e os seus objetivos para criar um plano de cuidado único, seguro e eficaz.",
      "Combinamos ciência, tecnologia e um olhar individualizado para promover resultados reais, que respeitam a sua beleza natural e acompanham cada fase da sua vida.",
      "“Cuidar da pele e entender o tempo.”",
    ],
  },
  "04.jpg": {
    title: "Tecnologias que você encontra aqui — Linear Z, XERF e Laser Intense",
    text: [
      "Ciência e tecnologia a serviço da firmeza, da qualidade da pele e da naturalidade.",
      "Linear Z: ultrassom micro e macrofocado que estimula a produção de colágeno para o tratamento da flacidez. Pode promover efeito lifting, firmeza e definição dos contornos, em tratamentos faciais e corporais.",
      "XERF: radiofrequência que aquece camadas profundas da pele, estimulando o colágeno e contribuindo para a firmeza e a qualidade da pele.",
      "Laser Intense: tecnologia voltada ao estímulo de colágeno e à melhora da qualidade da pele, com indicação e recuperação avaliadas individualmente.",
    ],
  },
  "05.jpg": {
    title: "Lasers — Luz, renovação e cuidado",
    text: [
      "Tecnologias que contribuem para a renovação da pele e para a melhora da textura, poros, manchas, cicatrizes e rugas.",
      "01. Laser de picossegundos: pigmentação, textura e poros, luminosidade, rejuvenescimento.",
      "02. Laser fracionado ablativo: rejuvenescimento e rugas, cicatrizes, textura.",
      "03. Laser não ablativo: rejuvenescimento, cicatrizes, qualidade da pele.",
      "04. Luz intensa pulsada: dano solar, manchas, vasos, qualidade da pele.",
      "05. Indicações personalizadas: rosácea, acne e cicatrizes, olheiras, envelhecimento do colo, estrias e manchas no dorso das mãos.",
      "A escolha da tecnologia depende da avaliação da sua pele.",
    ],
  },
  "06.jpg": {
    title: "Saúde da pele — Dermatologia além da estética",
    text: [
      "A dermatologia também está presente no diagnóstico e tratamento de condições que impactam a saúde, o conforto e a qualidade de vida.",
      "Rosácea · Acne · Melasma · Micose de unha · Dermatites e alergias · Avaliação e acompanhamento de pintas · Câncer de pele · Psoríase.",
    ],
  },
  "07.jpg": {
    title: "Couro cabeludo — Tricologia e alopecias",
    text: [
      "A queda de cabelo pode ter diferentes causas. Por isso, o tratamento começa pela investigação, pelo diagnóstico e pela avaliação individual do couro cabeludo.",
      "Cuidados e procedimentos: tricoscopia, MMP capilar e laser capilar.",
    ],
  },
  "08.jpg": {
    title: "Bioestimulação e injetáveis — Estimular. Estruturar. Preservar.",
    text: [
      "Sculptra + Radiesse: estímulo de colágeno, sustentação, qualidade da pele. Tratamento da flacidez facial e corporal, incluindo abdome e glúteos, conforme indicação.",
      "Toxina botulínica: rosto e pescoço, expressão preservada, aparência descansada.",
      "Toxina botulínica axilar: tratamento do suor excessivo.",
      "Skinbooster / NCTF / Profhilo: hidratação, viço, textura, revitalização. Cuidado com rugas finas e qualidade da pele.",
      "Preenchimento: estrutura, contorno, proporção, naturalidade.",
    ],
  },
  "09.jpg": {
    title: "Nossa estratégia — Nem toda pele precisa do mesmo tratamento",
    text: [
      "Tecnologia, procedimentos e skincare são ferramentas. O diferencial está em saber quando, como e por que utilizá-los.",
      "Cada paciente é examinado individualmente para que diferentes recursos possam ser combinados em uma estratégia coerente, segura e personalizada.",
      "01 Avaliação — 02 Diagnóstico — 03 Estratégia — 04 Tratamento — 05 Manutenção.",
    ],
  },
  "10.jpg": {
    title: "Contracapa — Cuidar da pele é entender o seu tempo",
    text: [
      "Cuidar da pele é entender o seu tempo. E respeitar a história de cada pessoa.",
      "Clínica Ipanema: Rua Visconde de Pirajá, nº 608, salas 604/605, Ipanema, Rio de Janeiro – RJ. (21) 97765-9559.",
      "Clínica Niterói: Rua Miguel de Frias, nº 150, sala 1212, Icaraí, Niterói – RJ, CEP 24220-003. (21) 99571-8080.",
      "Dra. Bianca De Franco · CRM 52102361-6. Responsável técnico: Dr. Carlos Arthur Athayde, CRM-RJ 52.101.999-6.",
    ],
  },
};
