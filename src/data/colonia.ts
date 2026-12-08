/**
 * Edições da Colônia de Férias. Cada edição é uma página própria
 * (`ColoniaDeFerias` lê o objeto pelo `path`), com URL, datas, textos e
 * pacotes dela. A galeria (COLONIA_GALLERY) é a mesma em todas.
 *
 * Para tirar uma edição de cartaz sem tirá-la do ar, use `indexed: false`:
 * ela sai do sitemap e do índice de busca, mas continua respondendo por link
 * direto. A divulgação na home e no menu é à parte, em `FEATURED_PROMOS`
 * (src/data/promo.ts).
 */

export type ColoniaSeason = 'verao' | 'inverno';

export interface ColoniaPackage {
  id: string;
  title: string;
  /** Dias de atividade (3h cada): dá as horas totais e o valor por dia do card. */
  days: number;
  /** O que o pacote oferece, numa frase (como os cursos cobertos em /precos). */
  covers: string;
  price: number;
  highlight?: boolean;
}

/** Uma semana da colônia, com as datas em ISO para os dados estruturados. */
export interface ColoniaWeek {
  /** Rótulo curto, na tira de papel e no formulário ("Semana 1"). */
  label: string;
  /** Datas curtas da tira (dd–dd/mm). */
  dates: string;
  /** Datas por extenso, para leitor de tela e formulário. */
  description: string;
  /** Primeiro e último dia (AAAA-MM-DD), para o Event do JSON-LD. */
  start: string;
  end: string;
}

/** Pergunta frequente da página, a mesma no FAQ visível e no JSON-LD. */
export interface ColoniaFaq {
  question: string;
  answer: string;
}

export interface ColoniaEdition {
  /** Rota da página, com a barra inicial. */
  path: string;
  season: ColoniaSeason;
  /** `false` tira a página do sitemap e do Google (noindex), sem tirá-la do ar. */
  indexed: boolean;
  seo: {
    title: string;
    description: string;
    /** Preview do link (JPEG ou PNG). Sem isto, vale a foto da fachada. */
    ogImage?: string;
    /** Descrição da `ogImage` (og:image:alt). */
    ogImageAlt?: string;
  };
  /** Pílula acima do H1: estação, ano e datas. */
  badge: string;
  title: string;
  /** Texto de abertura, um parágrafo por item. */
  intro: string[];
  /**
   * Cartaz ou foto da primeira dobra (retrato, recortado em 4:5). Com
   * `video`, a imagem vira o cartaz (primeiro quadro e "reduzir movimento")
   * de um vídeo mudo em loop, quadrado, que toca como um gif.
   */
  poster: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** Vídeo em loop (H.264, sem áudio, +faststart) em public/videos/colonia/. */
    video?: string;
  };
  /**
   * Ficha "Resumo da colônia", logo abaixo da primeira dobra (mesmo bloco
   * do "Resumo do curso" nas páginas de curso). Cada linha aceita mais de
   * um valor; valores e o que está incluso a página completa sozinha.
   */
  facts: {
    when: string[];
    classes: string[];
    ages: string[];
    where: string[];
  };
  /** Passos do "Como funciona", da escolha da data à reserva. */
  steps: {heading: string; description: string}[];
  /**
   * Semanas da edição. Com elas a página ganha os dados estruturados de
   * evento (uma por semana) e o formulário de reserva pergunta a semana.
   */
  weeks?: ColoniaWeek[];
  /**
   * Perguntas frequentes (FAQ visível e FAQPage no JSON-LD). A pergunta de
   * valores a página monta sozinha, a partir de `packages`. Só o que a escola
   * afirma: nada de política inventada (pagamento, desconto, alergia).
   */
  faq?: ColoniaFaq[];
  /** Lead da seção de pacotes. */
  packagesLead: string;
  packages: ColoniaPackage[];
  /** Nome da colônia nas mensagens de WhatsApp, ex.: "Colônia de Férias de verão". */
  whatsappName: string;
  /**
   * Identidade "sol de recorte" da campanha (Figma, Social Media, IDV 07):
   * primeira dobra e faixa final em papel coral fotografado, texto em
   * papel amarelo e as semanas em tiras de papel. Sem isto, a página usa a
   * primeira dobra escura e a faixa final na cor do curso infantil.
   */
  recorte?: {
    /** Texto da faixa vermelha sobre a folha amarela da primeira dobra. */
    band: string;
    /**
     * Fitas que correm em loop logo abaixo da primeira dobra, cruzadas em X:
     * a amarela com o que as crianças fazem, a vermelha com os fatos.
     */
    tapes: {activities: string[]; facts: string[]};
  };
}

/**
 * Fotos das turmas em atividade (colônias de verão e de inverno de 2026), as
 * mesmas em todas as edições, para a galeria de polaroids da página, com
 * `label` na margem de cada uma. Seis fecham duas fileiras de três no desktop.
 * Criança pode aparecer, mas nunca com o rosto de frente, e a legenda
 * descreve o que está na foto, sem supor técnica ou material que não dá para
 * ver.
 */
export const COLONIA_GALLERY: {src: string; alt: string; label: string}[] = [
  {
    src: '/images/colonia/galeria/circulo-cromatico.webp',
    label: 'Círculo cromático',
    alt: 'Criança de lápis na mão ao lado de um círculo cromático pintado, numa mesa forrada de papel kraft',
  },
  {
    src: '/images/colonia/galeria/pintura.webp',
    label: 'Pintura',
    alt: 'Crianças pintando com pincel e tinta laranja e amarela, com um caderno de desenhos de animais aberto na mesa',
  },
  {
    src: '/images/colonia/galeria/solidos-de-madeira.webp',
    label: 'Sólidos de madeira',
    alt: 'Cone, cilindro e cubos de madeira sobre a mesa, como modelo para o desenho de observação',
  },
  {
    src: '/images/colonia/galeria/molduras.webp',
    label: 'Molduras pintadas',
    alt: 'Molduras pintadas pelas crianças com faixas de várias cores, sobre a mesa',
  },
  {
    src: '/images/colonia/galeria/foguete.webp',
    label: 'Foguete',
    alt: 'Crianças desenhando a lápis no papel kraft da mesa, ao lado de um foguete colorido, dois fantasmas e uma cena a grafite dentro de um círculo',
  },
  {
    src: '/images/colonia/galeria/mural.webp',
    label: 'Mural da turma',
    alt: 'Menino de costas, com a mão sobre uma colagem presa no mural de trabalhos da turma',
  },
];

/**
 * Trabalhos e turmas das colônias de verão e de inverno de 2026, em quadrado,
 * para o arco de trabalhos logo abaixo do resumo. São fotos diferentes das da
 * galeria, recortadas com folga (sem zoom). Criança pode aparecer, mas nunca
 * com o rosto de frente: de costas, de perfil ou de cima.
 */
export const COLONIA_TRABALHOS: string[] = [
  'girafa',
  'cores-primarias',
  'exposicao',
  'chamas',
  'pintura-azul',
  'carimbo',
  'pintura-vermelha',
  'mural',
  'paisagem',
  'lapis-de-cor',
].map((name) => `/images/colonia/trabalhos/${name}.webp`);

const WHERE = 'Rua Padre Anchieta, 265A, Mercês, Curitiba';

/** Colônia de inverno 2026 (13 a 17 de julho): já passou, fica escondida. */
export const COLONIA_INVERNO_2026_PAGE: ColoniaEdition = {
  path: '/colonia-de-ferias',
  season: 'inverno',
  indexed: false,
  seo: {
    title: 'Colônia de Férias de Arte para Crianças',
    description:
      'Colônia de férias de arte em Curitiba para crianças de 6 a 12 anos: desenho à mão livre, guache, lápis de cor e colagem, com materiais e lanche inclusos.',
    ogImage: '/images/colonia/poster-hero.jpg',
  },
  badge: 'Inverno 2026 · 13 a 17 de julho',
  title: 'Colônia de Férias: Ateliê de Inverno',
  intro: [
    'Cinco dias de muita arte nas férias de inverno. Desenho à mão livre, guache, lápis de cor e colagem, sempre de um jeito leve e divertido, com técnica de verdade.',
    'Para crianças de 6 a 12 anos, em turmas da manhã (9h às 12h) ou da tarde (14h às 17h). Materiais e lanche inclusos em todos os pacotes.',
  ],
  poster: {
    src: '/images/colonia/poster-hero.jpg',
    alt: 'Cartaz da Colônia de Férias de Inverno 2026 da Desenhe',
    width: 819,
    height: 1024,
  },
  facts: {
    when: ['13 a 17 de julho de 2026'],
    classes: ['Manhã (9h–12h) ou tarde (14h–17h)'],
    ages: ['Crianças de 6 a 12 anos'],
    where: [WHERE],
  },
  steps: [
    {
      heading: 'Escolha o período',
      description: 'Manhã (9h às 12h) ou tarde (14h às 17h), de 13 a 17 de julho.',
    },
    {
      heading: 'Monte o pacote',
      description: 'Um dia, três dias ou a semana completa. Materiais e lanche estão sempre inclusos.',
    },
    {
      heading: 'Reserve pelo WhatsApp',
      description: 'As turmas são pequenas: a vaga fica garantida com a reserva.',
    },
  ],
  packagesLead:
    'De 13 a 17/07, crianças de 6 a 12 anos vão explorar desenho, pintura e colagem de forma lúdica. Todos os pacotes incluem material e lanche.',
  packages: [
    {
      id: 'diaria',
      title: 'Diária',
      days: 1,
      covers: 'Um dia de atividades para ter contato com diferentes técnicas.',
      price: 105,
    },
    {
      id: '3-dias',
      title: '3 dias',
      days: 3,
      covers: 'Três dias à sua escolha, com desenvolvimento prático e divertido.',
      price: 285,
      highlight: true,
    },
    {
      id: 'semana',
      title: 'Semana completa',
      days: 5,
      covers: 'Os cinco dias da semana, passando por todas as técnicas propostas.',
      price: 430,
    },
  ],
  whatsappName: 'Colônia de Férias de inverno',
};

/**
 * Colônia de verão 2027: duas semanas em janeiro (as mesmas datas de
 * COLONIES, em calendario-2027.ts). Valores por criança, por período.
 */
export const COLONIA_VERAO_2027_PAGE: ColoniaEdition = {
  path: '/colonia-de-ferias-de-verao',
  season: 'verao',
  indexed: true,
  seo: {
    title: 'Colônia de Férias de Arte em Curitiba: Verão 2027',
    description:
      'Colônia de férias de arte em Curitiba para crianças de 6 a 12 anos: 11 a 15 e 18 a 22 de janeiro, manhã ou tarde, com materiais e lanche inclusos.',
    ogImage: '/images/og/colonia-verao-2027-og.jpg',
    ogImageAlt:
      'Colônia de Férias de Verão 2027 da Desenhe, em Curitiba: de 11 a 15 e de 18 a 22 de janeiro, para crianças de 6 a 12 anos, de manhã ou à tarde',
  },
  badge: 'Verão 2027 · 11 a 22 de janeiro',
  title: 'Colônia de Férias: Verão 2027',
  intro: [
    'Nas férias, a Desenhe abre o ateliê para uma imersão no mundo da arte, para quem mora em Curitiba ou está visitando a cidade.',
    'A colônia segue a metodologia do nosso Laboratório de Desenho Infantil: desenho, pintura, dobradura, recorte e colagem, em atividades lúdicas que estimulam a criatividade e a descoberta de materiais.',
  ],
  poster: {
    src: '/images/colonia/verao-2027-poster.webp',
    alt: 'Cartaz animado da Colônia de Férias de Verão 2027 da Desenhe: um sol de papel recortado, com as datas de 11 a 15 e 18 a 22 de janeiro',
    width: 720,
    height: 720,
    video: '/videos/colonia/verao-2027-loop.mp4',
  },
  facts: {
    when: ['Semana 1: 11 a 15 de janeiro', 'Semana 2: 18 a 22 de janeiro'],
    classes: ['Manhã (9h–12h) ou tarde (14h–17h)'],
    ages: ['Crianças de 6 a 12 anos', 'Propostas adaptadas por faixa etária'],
    where: [WHERE],
  },
  steps: [
    {
      heading: 'Escolha a semana e o período',
      description: 'Semana 1 (11 a 15/01) ou semana 2 (18 a 22/01), de manhã (9h às 12h) ou à tarde (14h às 17h). Dá para vir nas duas.',
    },
    {
      heading: 'Monte o pacote',
      description: 'Toda atividade começa e termina no mesmo dia: escolha um, dois, três dias ou a semana inteira.',
    },
    {
      heading: 'Reserve pelo WhatsApp',
      description: 'As turmas são pequenas: a vaga fica garantida com a reserva.',
    },
    {
      heading: 'Leve a arte para casa',
      description: 'Quem vem a semana toda leva um portfólio com tudo o que produziu, um registro da experiência.',
    },
  ],
  weeks: [
    {label: 'Semana 1', dates: '11–15/01', description: 'De 11 a 15 de janeiro', start: '2027-01-11', end: '2027-01-15'},
    {label: 'Semana 2', dates: '18–22/01', description: 'De 18 a 22 de janeiro', start: '2027-01-18', end: '2027-01-22'},
  ],
  faq: [
    {
      question: 'Para que idade é a colônia?',
      answer:
        'Para crianças de 6 a 12 anos. As propostas são adaptadas para cada faixa etária, do iniciante ao mais experiente.',
    },
    {
      question: 'Quais são as datas e os horários?',
      answer:
        'Duas semanas em janeiro de 2027: de 11 a 15 e de 18 a 22. Nas duas há turma de manhã, das 9h às 12h, e de tarde, das 14h às 17h.',
    },
    {
      question: 'Meu filho precisa saber desenhar ou ser aluno da Desenhe?',
      answer:
        'Não. A colônia é para qualquer criança de 6 a 12 anos, inclusive para quem vem visitar Curitiba nas férias, e as propostas vão do iniciante ao mais experiente.',
    },
    {
      question: 'Preciso mandar material ou lanche?',
      answer:
        'Não. Todo o material de arte do dia e o lanche estão inclusos em todos os pacotes: é só a criança chegar.',
    },
    {
      question: 'No pacote de 3 dias, os dias precisam ser seguidos?',
      answer:
        'Não, são três dias à sua escolha. Toda atividade começa e termina no mesmo dia, então dá para montar a semana do jeito que for melhor para a família.',
    },
    {
      question: 'Dá para fazer as duas semanas?',
      answer: 'Dá. Na reserva, é só escolher o pacote de cada semana.',
    },
    {
      question: 'Como faço a reserva?',
      answer:
        'Pelo WhatsApp: escolha a semana, o período e o pacote, e a vaga fica garantida com a reserva. As turmas são pequenas, então vale reservar cedo.',
    },
    {
      question: 'Onde fica a colônia?',
      answer: `Na Desenhe, ${WHERE}.`,
    },
  ],
  packagesLead:
    'Toda atividade começa e termina no mesmo dia: escolha um, dois, três dias ou a semana inteira. Valores por criança, por período, com materiais e lanche inclusos.',
  packages: [
    {
      id: 'diaria',
      title: 'Diária',
      days: 1,
      covers: 'Um dia de atividades para ter contato com diferentes técnicas.',
      price: 110,
    },
    {
      id: '3-dias',
      title: '3 dias',
      days: 3,
      covers: 'Três dias à sua escolha, com desenvolvimento prático e divertido.',
      price: 300,
      highlight: true,
    },
    {
      id: 'semana',
      title: 'Semana completa',
      days: 5,
      covers: 'Os cinco dias da semana, passando por todas as técnicas propostas, e um portfólio com tudo o que a criança produziu.',
      price: 450,
    },
  ],
  whatsappName: 'Colônia de Férias de verão',
  recorte: {
    band: 'Inscrições abertas',
    tapes: {
      activities: ['Desenho', 'Pintura', 'Dobradura', 'Recorte', 'Colagem', 'Papéis', 'Portfólio'],
      facts: ['6 a 12 anos', 'Manhã ou tarde', 'Materiais inclusos', 'Lanche incluso', 'Duas semanas em janeiro', 'Vagas limitadas'],
    },
  },
};

/**
 * Mensagem de reserva pelo WhatsApp: a frase de abertura e, embaixo, os
 * campos que a escola precisa para responder de primeira (semana, período,
 * idade), em branco para a família completar.
 */
export function coloniaMessage(edition: ColoniaEdition, opening?: string): string {
  return [
    opening ?? `Olá! Quero inscrever meu filho(a) na ${edition.whatsappName} da Desenhe.`,
    '',
    (edition.weeks?.length ?? 0) > 1 && 'Semana: ',
    'Período (manhã ou tarde): ',
    'Idade da criança: ',
  ]
    .filter((line) => line !== false)
    .join('\n');
}

/** Todas as edições com página. Cada uma vira uma rota em src/routes.tsx. */
export const COLONIA_EDITIONS: ColoniaEdition[] = [
  COLONIA_VERAO_2027_PAGE,
  COLONIA_INVERNO_2026_PAGE,
];
