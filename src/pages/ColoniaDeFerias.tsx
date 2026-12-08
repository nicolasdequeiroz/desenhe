import {
  Backpack,
  Baby,
  Check,
  CalendarBlank,
  ChatCircle,
  Clock,
  CurrencyDollar,
  MapPin,
  Palette,
  Package,
  Scissors,
  UsersThree,
} from '@phosphor-icons/react';
import type {CSSProperties, ReactNode} from 'react';
import {Link} from 'react-router-dom';
import {Head} from 'vite-react-ssg';
import {Badge, Button, Card, Divider, Heading, Text} from '../ui';
import {Seo} from '../components/Seo';
import {Section} from '../components/Section';
import {NoteGrid} from '../components/NoteGrid';
import {Timeline} from '../components/Timeline';
import {CourseGallery} from '../components/CourseGallery';
import {WhatsCta} from '../components/WhatsCta';
import {LoopVideo} from '../components/LoopVideo';
import {PaperTapes} from '../components/PaperTapes';
import {WorksArc} from '../components/WorksArc';
import {PaperSun} from '../components/PaperSun';
import {JsonLd} from '../components/JsonLd';
import {FaqItem} from '../components/FaqItem';
import {ColoniaReservaForm} from '../components/ColoniaReservaForm';
import {
  COLONIA_EDITIONS,
  COLONIA_GALLERY,
  COLONIA_TRABALHOS,
  SITE,
  asset,
  breadcrumbSchema,
  coloniaEventSchemas,
  coloniaMessage,
  faqSchema,
  formatBRL,
  whatsappLink,
} from '../data';

/*
 * A colônia segue a metodologia do Laboratório de Desenho Infantil, então,
 * depois da primeira dobra própria (cartaz e ficha), a página veste a roupa
 * da página desse curso (.course-page--infantil): linha do tempo, galeria de
 * polaroids e faixa final na cor da categoria.
 */

const GALLERY_IMAGES = COLONIA_GALLERY.map((img) => img.src);
const GALLERY_ALTS = COLONIA_GALLERY.map((img) => img.alt);
/** Margem das polaroids: o que a turma está fazendo, no lugar da técnica. */
const GALLERY_CREDITS = COLONIA_GALLERY.map((img) => ({technique: img.label}));
const GALLERY_CAPTION = 'Turmas da Colônia de Férias da Desenhe';

const HIGHLIGHTS = [
  {
    icon: () => <Palette size={24} weight="light" aria-hidden="true" />,
    title: 'Arte de verdade',
    text: 'Desenho, pintura, recorte e colagem com técnica, sempre de um jeito leve e divertido.',
  },
  {
    icon: () => <UsersThree size={24} weight="light" aria-hidden="true" />,
    title: 'Pensado por idade',
    text: 'Propostas adaptadas para cada faixa etária, do iniciante ao mais experiente.',
  },
  {
    icon: () => <Backpack size={24} weight="light" aria-hidden="true" />,
    title: 'É só chegar',
    text: 'Materiais e lanche inclusos. Você traz a criança cheia de vontade, a gente cuida do resto.',
  },
];


/** Vale em todos os pacotes: checklist abaixo dos cards, como em /precos. */
const INCLUDED = [
  {title: 'Materiais inclusos', detail: 'Todo o material de arte do dia'},
  {title: 'Lanche incluso', detail: 'Em todos os dias de atividade'},
  {title: 'Manhã ou tarde', detail: '9h às 12h ou 14h às 17h'},
  {title: 'Propostas por idade', detail: 'Adaptadas para cada faixa etária'},
];

/**
 * Retalhos de papel da identidade "sol de recorte": sobras do próprio sol,
 * recortadas das fotos, nos dois cantos de cima da primeira dobra e
 * cortados pela borda (regra 8 do Figma). As posições ficam no CSS, por
 * nome (.colonia-scrap--nome).
 */
const SCRAPS = [
  {name: 'tira-amarela', width: 289, height: 93},
  {name: 'tira-rosa', width: 215, height: 97},
  {name: 'caracol', width: 71, height: 84},
  {name: 'tira-laranja', width: 299, height: 105},
  {name: 'triangulo-amarelo', width: 157, height: 135},
  {name: 'sobra', width: 64, height: 58},
];

const RECORTE_DIR = '/images/colonia/recorte';

/** Curso cuja metodologia a colônia segue: o nome vira link no texto. */
const LAB_NAME = 'Laboratório de Desenho Infantil';
const LAB_PATH = '/cursos/desenho-infantil';

/** Parágrafo de abertura com o nome do curso infantil linkado, se aparecer. */
function introParagraph(text: string): ReactNode {
  const at = text.indexOf(LAB_NAME);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <Link to={LAB_PATH}>{LAB_NAME}</Link>
      {text.slice(at + LAB_NAME.length)}
    </>
  );
}

/** Ícones do "Como funciona", em rodízio pelo índice. */
const STEP_ICONS = [CalendarBlank, Package, ChatCircle, Scissors];

interface ColoniaDeFeriasProps {
  /** Rota da edição em COLONIA_EDITIONS (src/data/colonia.ts). */
  path: string;
}

export function ColoniaDeFerias({path}: ColoniaDeFeriasProps) {
  const edition = COLONIA_EDITIONS.find((item) => item.path === path);
  if (!edition) throw new Error(`Colônia de Férias sem edição para ${path}`);

  const message = coloniaMessage(edition);
  const lowestPrice = Math.min(...edition.packages.map((pkg) => pkg.price));
  const priceNote = `A partir de ${formatBRL(lowestPrice)} por dia, com materiais e lanche`;
  const weeks = edition.weeks ?? [];

  // FAQ: as perguntas da edição com a de valores, montada dos pacotes para
  // nunca desencontrar dos cards. Entra em terceiro, depois de datas.
  const packagesSentence = edition.packages
    .map((pkg) => `${pkg.title.toLowerCase()} ${formatBRL(pkg.price)}`)
    .join(', ');
  const faq = edition.faq
    ? [
        ...edition.faq.slice(0, 2),
        {
          question: 'Quanto custa a colônia?',
          answer: `Os valores são por criança, por período, com materiais e lanche inclusos: ${packagesSentence}.`,
        },
        ...edition.faq.slice(2),
      ]
    : [];

  // "Resumo da colônia": as linhas da edição mais valores e o que está
  // incluso, em número par para fechar as duas colunas do desktop.
  const summary = [
    {icon: CalendarBlank, title: 'Quando', items: edition.facts.when},
    {icon: Clock, title: 'Turmas', items: edition.facts.classes},
    {icon: Baby, title: 'Idades', items: edition.facts.ages},
    {icon: MapPin, title: 'Onde', items: edition.facts.where},
    {
      icon: CurrencyDollar,
      title: 'Valores',
      items: [`A partir de ${formatBRL(lowestPrice)} por dia`, 'Por criança, por período'],
      link: true,
    },
    {icon: Backpack, title: 'Incluso', items: ['Materiais de arte e lanche', 'Em todos os pacotes']},
  ];

  const recorte = edition.recorte;
  // Título da folha em duas linhas fixas, quebrando depois dos dois-pontos:
  // "Colônia de Férias:" / "Verão 2027".
  const titleLines = edition.title.split(/(?<=:)\s+/);
  // Fotos de papel da campanha, como variáveis: o caminho passa por asset()
  // por causa do BASE_PATH do GitHub Pages.
  const paperStyle = recorte
    ? ({
        '--recorte-papel-coral': `url(${asset(`${RECORTE_DIR}/papel-coral.webp`)})`,
        '--recorte-papel-amarelo': `url(${asset(`${RECORTE_DIR}/papel-amarelo.webp`)})`,
      } as CSSProperties)
    : undefined;

  const heroMedia = edition.poster.video ? (
    /* Cartaz animado: toca mudo e em loop como um gif, sem controles.
       O vídeo é decorativo (as datas estão no texto); a descrição fica
       no `role="img"` do invólucro. */
    <div className="colonia-hero__poster colonia-hero__poster--square" role="img" aria-label={edition.poster.alt}>
      <LoopVideo src={edition.poster.video} poster={edition.poster.src} className="colonia-hero__video" />
    </div>
  ) : (
    <img
      className="colonia-hero__poster"
      src={asset(edition.poster.src)}
      alt={edition.poster.alt}
      width={edition.poster.width}
      height={edition.poster.height}
      loading="eager"
    />
  );

  return (
    <div
      className={`course-page course-page--infantil colonia-page colonia-page--${edition.season}${recorte ? ' colonia-page--recorte' : ''}`}
      style={paperStyle}
    >
      <Seo
        title={edition.seo.title}
        description={edition.seo.description}
        path={edition.path}
        image={edition.seo.ogImage}
        imageAlt={edition.seo.ogImageAlt}
        /*
         * Edição fora de temporada fica escondida: sai do sitemap e do índice
         * de busca, mas continua no ar por link direto (inclusive pelos links
         * antigos do Wix). Ver `indexed` em src/data/colonia.ts.
         */
        noindex={!edition.indexed}
      />
      {/* Evento (uma semana cada), FAQ e trilha só na edição em cartaz:
          a escondida não tem por que anunciar datas que já passaram. */}
      {edition.indexed && (
        <JsonLd
          graph={[
            breadcrumbSchema([{name: 'Colônia de Férias', path: edition.path}]),
            ...coloniaEventSchemas(edition),
            faq.length > 0 ? faqSchema(faq) : null,
          ]}
        />
      )}
      {/* O papel coral é fundo de CSS da primeira dobra: sem o preload, o
          navegador só o descobre depois de ler a folha de estilos. */}
      {recorte && (
        <Head>
          <link rel="preload" as="image" href={asset(`${RECORTE_DIR}/papel-coral.webp`)} fetchPriority="high" />
        </Head>
      )}

      {recorte ? (
        <>
          {/*
           * Primeira dobra da campanha: papel coral fotografado, retalhos nos
           * cantos e o texto numa folha de papel amarelo (café sobre amarelo:
           * o bege sobre o coral não teria contraste para texto corrido). Ao
           * lado, no lugar do cartaz em vídeo (que repetia o texto da folha),
           * o sol de recorte nasce por trás das fitas, no canto de baixo.
           */}
          <section className="colonia-paper colonia-hero">
            <div className="colonia-paper__scraps" aria-hidden="true">
              {SCRAPS.map((scrap) => (
                <img
                  key={scrap.name}
                  className={`colonia-scrap colonia-scrap--${scrap.name}`}
                  src={asset(`${RECORTE_DIR}/${scrap.name}.webp`)}
                  alt=""
                  width={scrap.width}
                  height={scrap.height}
                />
              ))}
            </div>

            {/* Mesmo corte diagonal do papel: o sol some por baixo da fita
                vermelha e nunca aparece sobre o fundo escuro. */}
            <div className="colonia-paper__sun">
              <PaperSun eager />
            </div>

            <div className="container colonia-paper__grid">
              <div className="colonia-paper__sheet">
                <span className="colonia-paper__band">{recorte.band}</span>
                {/* "Colônia de Férias:" fica inteiro na primeira linha. */}
                <Heading level={1} className="colonia-paper__title">
                  {titleLines.map((line) => (
                    <span className="colonia-paper__title-line" key={line}>
                      {line}
                    </span>
                  ))}
                </Heading>
                {/* As semanas em tiras de papel laranja, coladas na folha. */}
                <ul className="colonia-weeks" aria-label="Semanas da colônia">
                  {weeks.map((week) => (
                    <li className="colonia-weeks__strip" key={week.label}>
                      <span className="colonia-weeks__label">{week.label}</span>
                      <span className="colonia-weeks__dates" aria-hidden="true">
                        {week.dates}
                      </span>
                      <span className="sr-only">{week.description}</span>
                    </li>
                  ))}
                </ul>
                <div className="prose colonia-paper__prose">
                  {edition.intro.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{introParagraph(paragraph)}</p>
                  ))}
                </div>
                <div className="colonia-paper__action">
                  <WhatsCta message={message} label="Reserve por WhatsApp" size="sm" variant="secondary" />
                  <span className="colonia-paper__note text-size-small">{priceNote}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Fitas de papel em loop, cruzadas sobre a borda de baixo da dobra. */}
          <PaperTapes activities={recorte.tapes.activities} facts={recorte.tapes.facts} />
        </>
      ) : (
        <div className="container course-hero colonia-hero">
          <div className="course-hero__intro">
            <span className="colonia-hero__badge">
              <span className="colonia-hero__badge-dot" aria-hidden="true" />
              {edition.badge}
            </span>
            <Heading level={1}>{edition.title}</Heading>
            <div className="prose">
              {edition.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{introParagraph(paragraph)}</p>
              ))}
            </div>

            <WhatsCta message={message} label="Reserve por WhatsApp" size="sm" />
          </div>

          {heroMedia}
        </div>
      )}

      {/* Mesmo bloco do "Resumo do curso" das páginas de curso. */}
      <div className="container course-intro colonia-summary">
        <div className="course-intro__block">
          <span className="course-intro__label">Resumo da colônia</span>
          <dl className="course-summary">
            {summary.map(({icon: Icon, title, items, link}) => (
              <div className="course-summary__row" key={title}>
                <dt className="course-summary__term">
                  <Icon size={18} weight="light" className="course-summary__icon" aria-hidden="true" />
                  {title}
                </dt>
                <dd className="course-summary__detail">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                  {link && (
                    <a href="#pacotes" className="course-summary__link">
                      Ver pacotes
                      <span className="course-summary__link-arrow" aria-hidden="true">
                        →
                      </span>
                    </a>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Mesmo arco de trabalhos da página Sobre, com o que as crianças fizeram. */}
      <section className="works-arc-section">
        <div className="container">
          <div className="works-arc-section__head">
            <span className="section__eyebrow">Trabalhos das crianças</span>
            <Heading level={2}>Feito na colônia</Heading>
            <Text as="p" type="large" color="secondary">
              Desenhos, pinturas e colagens das turmas das colônias de verão e de
              inverno de 2026.
            </Text>
          </div>
        </div>
        <WorksArc images={COLONIA_TRABALHOS} caption="Trabalho de criança da Colônia de Férias da Desenhe" />
      </section>

      <Timeline
        kicker="Como funciona"
        title="Do sim à primeira pincelada"
        lead="Poucos passos entre escolher as datas e deixar a criança no ateliê."
        items={edition.steps.map((step, i) => ({
          label: `Passo ${i + 1}`,
          heading: step.heading,
          description: step.description,
        }))}
        icons={STEP_ICONS}
        tone="infantil"
      />

      <Section>
        <div className="coworking-highlights">
          <NoteGrid eyebrow="Por que a colônia da Desenhe" items={HIGHLIGHTS} columns={3} />
        </div>
      </Section>

      <Section
        id="pacotes"
        kicker="Pacotes"
        title="Escolha o formato ideal"
        lead={edition.packagesLead}
        muted
      >
        {/* Mesmos cards dos cursos em /precos: faixa na cor da categoria no
            topo, o nome como maior texto, o fio e o preço logo abaixo. */}
        <div className="pricing-grid pricing-grid--3">
          {edition.packages.map((pkg) => (
            <Card
              key={pkg.id}
              padding={6}
              className="pricing-card pricing-card--course pricing-card--infantil"
            >
              <div className="pricing-card__head">
                <div className="pricing-card__title-row">
                  <Heading level={3} className="pricing-card__name">
                    {pkg.title}
                  </Heading>
                  {pkg.highlight && <Badge label="Mais escolhido" variant="orange" />}
                </div>
                <p className="pricing-card__covers">{pkg.covers}</p>
                <Text type="supporting" display="block">
                  {pkg.days === 1 ? '3h de atividades' : `${pkg.days} dias, ${pkg.days * 3}h de atividades`}
                </Text>
              </div>

              <Divider />

              <div className="pricing-card__hero">
                <div className="pricing-card__price">
                  <span className="pricing-card__price-value">{formatBRL(pkg.price)}</span>
                </div>
                <Text type="supporting" display="block">
                  {pkg.days === 1 ? (
                    'Por criança, por período'
                  ) : (
                    <>
                      Sai a{' '}
                      <span className="pricing-card__total-value">
                        {formatBRL(pkg.price / pkg.days)}
                      </span>{' '}
                      por dia
                    </>
                  )}
                </Text>
              </div>

              <div className="pricing-card__cta">
                <WhatsCta
                  message={coloniaMessage(
                    edition,
                    `Olá! Quero reservar a vaga no pacote "${pkg.title}" da ${edition.whatsappName} da Desenhe.`,
                  )}
                  label="Reservar esse pacote"
                  size="sm"
                />
              </div>
            </Card>
          ))}
        </div>

        <div className="pricing-common">
          <span className="pricing-common__label">Incluso em todos os pacotes</span>
          <ul className="pricing-common__list">
            {INCLUDED.map((item) => (
              <li key={item.title} className="pricing-check pricing-common__item">
                <Check size={14} weight="bold" className="pricing-check__icon" aria-hidden="true" />
                <span className="pricing-common__text">
                  <span className="pricing-common__title">{item.title}</span>
                  <span className="pricing-common__detail">{item.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Reserva em poucos toques: a família escolhe semana, período, pacote
          e idade, e a mensagem abre pronta no WhatsApp. */}
      <section id="reserva" className="section colonia-reserva">
        <div className="container">
          <div className="ic-contact">
            <div className="ic-contact__copy">
              <span className="section__eyebrow">Reserva</span>
              <h2 className="heading-style-h3">Monte a reserva em 30 segundos</h2>
              <p className="ic-head__lead text-size-large text-color-secondary">
                Escolha a semana, o período e o pacote. A mensagem abre pronta no
                WhatsApp e a vaga fica garantida com a reserva.
              </p>
              <dl className="ic-contact__details">
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
                      {SITE.whatsappDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Onde</dt>
                  <dd>
                    {SITE.address.street}, {SITE.address.neighborhood}, {SITE.address.city}
                  </dd>
                </div>
              </dl>
            </div>

            <ColoniaReservaForm edition={edition} />
          </div>
        </div>
      </section>

      <Section
        kicker="Galeria"
        title="As turmas em atividade"
        lead="Abra qualquer foto para ver de perto."
        muted
      >
        <CourseGallery
          images={GALLERY_IMAGES}
          alts={GALLERY_ALTS}
          caption={GALLERY_CAPTION}
          credits={GALLERY_CREDITS}
        />
      </Section>

      {faq.length > 0 && (
        <section className="section section--muted">
          <div className="container ic-faq">
            <header className="ic-head">
              <span className="section__eyebrow">Dúvidas</span>
              <h2 className="heading-style-h2">Perguntas frequentes</h2>
              <p className="ic-head__lead text-size-regular text-color-secondary">
                Não achou a sua? Chame no{' '}
                <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                .
              </p>
            </header>
            <div className="coworking-faq">
              {faq.map((item) => (
                <FaqItem key={item.question} question={item.question} answer={item.answer} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={`course-cta ${recorte ? 'course-cta--recorte' : 'course-cta--infantil'}`}>
        <div className="container course-cta__inner">
          <div className={`course-cta__copy${recorte ? ' colonia-paper__sheet' : ''}`}>
            <span className="course-cta__eyebrow">Vagas limitadas por turma</span>
            <Heading level={2} className="course-cta__headline">
              Garanta a vaga do seu pequeno artista.
            </Heading>
            <Text type="large" color="inherit" display="block" className="course-cta__lead">
              As turmas são pequenas e as vagas acabam rápido. Quanto antes a
              reserva, maior a chance de pegar o período ideal.
            </Text>
            <div className="course-cta__action">
              <WhatsCta message={message} label="Reserve a vaga" size="sm" variant="secondary" />
              <Button label="Monte a reserva" variant="ghost" size="sm" href="#reserva" />
            </div>
          </div>
        </div>
        {recorte && <PaperSun />}
      </section>
    </div>
  );
}
