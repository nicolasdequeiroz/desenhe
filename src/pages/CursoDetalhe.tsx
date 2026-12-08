import {useCallback, useRef} from 'react';
import {Link} from 'react-router-dom';
import {
  CalendarCheck,
  ChatCircleDots,
  Clock,
  Compass,
  CurrencyDollar,
  Eye,
  PaintBrush,
  PencilSimple,
  Users,
} from '@phosphor-icons/react';
import {Button, Heading, Text} from '../ui';
import {BenefitCarousel, type Benefit} from '../components/BenefitCarousel';
import {GuideBooklet} from '../components/GuideBooklet';
import {Seo} from '../components/Seo';
import {Section} from '../components/Section';
import {CourseCard} from '../components/CourseCard';
import {CourseGallery} from '../components/CourseGallery';
import {StrandAccordions} from '../components/StrandAccordions';
import {Timeline} from '../components/Timeline';
import {useWorkLightbox} from '../components/WorkLightbox';
import {WhatsCta} from '../components/WhatsCta';
import {
  COURSES,
  PRICING,
  SCHEDULE,
  SCHEDULE_DAYS,
  asset,
  formatBRL,
  getCourse,
  weeklyRowsForCourse,
} from '../data';

/** Ícones dos módulos, em rodízio pelo índice: não há categoria própria por módulo. */
const MODULE_ICONS = [PencilSimple, Compass, PaintBrush, Eye];

/**
 * Só na primeira dobra de História da Arte (curso "teórico"): no lugar do
 * baralho de fotos, quatro peças recortadas que a escola enviou (relicário,
 * máscara, retrato, globo). São PNGs com fundo transparente, sem moldura,
 * soltos sobre a carta-mapa. O visual fica todo no CSS (.course-deck__relic).
 */
const RELICS = [
  '/images/cursos/historia-da-arte/retrato.webp',
  '/images/cursos/historia-da-arte/relicario.webp',
  '/images/cursos/historia-da-arte/globo.webp',
  '/images/cursos/historia-da-arte/mascara.webp',
];

/**
 * Trio que leciona História da Arte, com mini bios próprias, exibido só
 * nessa página (antes da galeria). Fica fora da lista global de TEACHERS
 * porque lá as bios e as fotos seguem outro padrão.
 */
const HISTORIA_TEACHERS = [
  {
    name: 'Roberta Bentes Surkamp',
    credential: 'Doutora em História pela UFPR',
    bio: 'Graduada em História (UNOPAR) e em Artes (UNESPAR), com mestrado e doutorado em História pela UFPR. Trajetória interdisciplinar voltada ao olhar crítico sobre a história e a sociedade, com a análise criteriosa e a escuta ativa no centro do ensino.',
    photo: '/images/cursos/historia-da-arte/prof-roberta.webp',
  },
  {
    name: 'Mateus Dukevicz',
    credential: 'Mestre em História e Teoria da Arte pela UDESC',
    bio: 'Licenciado em Artes Visuais (UNESPAR) e mestre em História e Teoria da Arte (UDESC), passou por PIBID, Iniciação Científica e Residência Pedagógica. Pesquisa a produção artística brasileira do século XIX e acompanha de perto o processo de cada aluno na Desenhe.',
    photo: '/images/cursos/historia-da-arte/prof-mateus.webp',
  },
  {
    name: 'Renan Negrão',
    credential: 'Mestre e doutorando em História pela UFPR',
    bio: 'Licenciado em Artes Visuais e mestre e doutorando em História pela UFPR. Pesquisa cultura material, história da cor e arte islâmica medieval na Península Ibérica. Há mais de 14 anos leciona práticas artísticas, estimulando a experimentação e o pensamento crítico.',
    photo: '/images/cursos/historia-da-arte/prof-renan.webp',
  },
];

/** Professor com quem o interessado em História da Arte conversa antes de se matricular. */
const HISTORIA_CONTACT = HISTORIA_TEACHERS[2];

/**
 * Vantagens de História da Arte, pedidas pela escola: o guia impresso que
 * vem com a matrícula, a conversa com o professor antes da matrícula e a
 * equipe de professores pesquisadores (os mesmos da seção "Quem dá as aulas").
 */
function historiaBenefits(): Benefit[] {
  const firstName = HISTORIA_CONTACT.name.split(' ')[0];
  const teacherNames = HISTORIA_TEACHERS.map((t) => t.name.split(' ')[0]);
  const teacherList = `${teacherNames.slice(0, -1).join(', ')} e ${teacherNames.at(-1)}`;

  return [
    {
      label: 'Incluso na matrícula',
      title: 'Guia impresso do curso',
      text: 'A taxa de matrícula inclui o material didático impresso do curso, com os principais conceitos e a bibliografia completa.',
      visual: (
        <GuideBooklet src="/images/cursos/historia-da-arte/guia-livro.webp" />
      ),
    },
    {
      label: 'Antes de se matricular',
      title: 'Conversa com o professor',
      text: `Antes de se matricular, você marca uma conversa com o professor ${HISTORIA_CONTACT.name} para conhecer o curso e tirar suas dúvidas.`,
      visual: (
        <div className="course-benefits__portrait">
          <span className="course-benefits__portrait-frame">
            <img src={asset(HISTORIA_CONTACT.photo)} alt="" loading="lazy" />
          </span>
          <span className="course-benefits__bubble" aria-hidden="true">
            <ChatCircleDots size={24} weight="fill" />
          </span>
        </div>
      ),
      action: (
        <WhatsCta
          message={`Olá! Tenho interesse no curso de História da Arte e gostaria de conversar com o professor ${firstName} antes de me matricular.`}
          label="Marcar conversa"
          size="sm"
          variant="secondary"
        />
      ),
    },
    {
      label: 'Quem dá as aulas',
      title: 'Professores pesquisadores',
      text: `As aulas ficam com ${teacherList}, pesquisadores com mestrado e doutorado em História e em Teoria da Arte.`,
      visual: (
        <div className="course-benefits__team" aria-hidden="true">
          {HISTORIA_TEACHERS.map((teacher) => (
            <span className="course-benefits__team-face" key={teacher.name}>
              <img src={asset(teacher.photo)} alt="" loading="lazy" />
            </span>
          ))}
        </div>
      ),
      action: (
        <Button
          label="Conhecer a equipe"
          href="#professores"
          size="sm"
          variant="secondary"
        />
      ),
    },
  ];
}

/** Página de detalhe de curso: descrição, módulos, horários, preço e CTA. */
export function CursoDetalhe({slug}: {slug: string}) {
  const course = getCourse(slug);
  const pricing = PRICING.find((t) => t.id === course.pricingTier);
  const schedule = SCHEDULE.find((s) => s.courseSlug === course.slug);
  const weeklyRows = schedule ? weeklyRowsForCourse(schedule) : [];
  const enrollMessage = `Olá! Tenho interesse no curso de ${course.shortTitle} e gostaria de mais informações.`;

  // Cursos relacionados: primeiro os da mesma categoria, completando com os
  // demais até três, para nunca deixar a faixa curta.
  const relatedCourses = [
    ...COURSES.filter(
      (c) => c.slug !== course.slug && c.category === course.category,
    ),
    ...COURSES.filter(
      (c) => c.slug !== course.slug && c.category !== course.category,
    ),
  ].slice(0, 3);

  const galleryCaption =
    course.galleryCaption ?? `Trabalhos do curso de ${course.shortTitle}`;
  // As cartas do baralho abrem o mesmo visor da galeria lá embaixo, e o
  // visitante navega dali por toda a série sem precisar rolar a página.
  const deckCardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const deckLightbox = useWorkLightbox({
    images: course.gallery,
    caption: galleryCaption,
    credits: course.galleryCredits,
    getOrigin: useCallback((index: number) => deckCardRefs.current[index], []),
    onClosed: useCallback((index: number) => {
      deckCardRefs.current[index]?.focus();
    }, []),
  });

  // Cursos recém-abertos ainda não têm todos os dados (duração, valores):
  // as cartas sem conteúdo saem da faixa em vez de ficarem vazias.
  const factCards = [
    {
      icon: Users,
      title: 'Para quem',
      items: [course.audience],
    },
    {
      icon: Clock,
      title: 'Duração',
      items: [course.classLength, course.totalHours].filter(
        (item): item is string => Boolean(item),
      ),
    },
    {
      icon: CalendarCheck,
      title: 'Matrículas',
      items: [
        course.enrollment,
        course.requiresDrawing
          ? 'Recomendado conhecimento prévio em desenho'
          : null,
      ].filter((item): item is string => Boolean(item)),
    },
    {
      icon: CurrencyDollar,
      title: 'Mensalidade',
      items: pricing
        ? [`A partir de ${formatBRL(pricing.plans[0].monthly)}/mês`]
        : (course.priceNotes ?? []),
    },
  ].filter((card) => card.items.length > 0);

  return (
    <div className={`course-page course-page--${course.category}`}>
      <Seo
        title={course.metaTitle}
        description={course.metaDescription}
        path={`/cursos/${course.slug}`}
        image={course.ogImage}
      />

      <section
        className={`course-deck course-deck--${course.category}${
          course.gallery.length === 0 ? ' course-deck--bare' : ''
        }`}
      >
        {course.category === 'teorico' && (
          <div className="course-deck__background" aria-hidden="true">
            <img
              src={asset('/images/cursos/historia-da-arte/fundo.webp')}
              alt=""
              className="course-deck__background-image"
            />
            <div className="course-deck__background-veil" />
          </div>
        )}
        <div className="container">
          {(() => {
            // Cursos com título próprio (hoje só História da Arte): o
            // título vira o h1 e a chamada (tagline) entra no começo do
            // texto de apoio, sem virar uma linha solta.
            const named = course.title !== course.shortTitle;
            return (
              <div className="course-deck__header">
                <div className="course-deck__heading">
                  <span className="course-deck__eyebrow">
                    {course.shortTitle}
                  </span>
                  <Heading level={1}>
                    {named ? course.title : course.tagline}
                  </Heading>
                </div>
                <p className="course-deck__lead">
                  {named ? `${course.tagline} ${course.excerpt}` : course.excerpt}
                </p>
              </div>
            );
          })()}

          {/* História da Arte: as peças recortadas entram no lugar do baralho
              de fotos, com um display próprio (ver .course-deck__relic). */}
          {course.category === 'teorico' ? (
          <div className="course-deck__relics" aria-hidden="true">
            {RELICS.map((src, i) => (
              <img
                key={src}
                src={asset(src)}
                alt=""
                className={`course-deck__relic course-deck__relic--${i + 1}`}
                loading="lazy"
              />
            ))}
          </div>
          ) : course.gallery.length > 0 ? (
          /* Cursos novos podem entrar no ar antes das fotos: sem galeria,
             a primeira dobra fica só com o título e a chamada. */
          <div className="course-deck__cards">
            {/*
              Uma trilha só, com o conjunto de cartas duplicado dentro dela
              (o segundo conjunto, oculto no desktop via `display: none` por
              carta). No mobile a trilha vira uma fileira contínua de 8
              cartas e anima com translateX(-50%): como os dois conjuntos são
              idênticos, exatamente metade do percurso equivale a exatamente
              um conjunto (cartas + gaps), então o loop reinicia sem costura,
              sem depender de medir pixels. No desktop a trilha e o wrapper
              do segundo conjunto viram `display: contents`, então só as 4
              cartas reais participam do baralho estático de sempre.
            */}
            <div className="course-deck__track">
              {course.gallery.slice(0, 4).map((img, i) => (
                <button
                  key={img}
                  type="button"
                  className={`course-deck__card course-deck__card--${i + 1}`}
                  ref={(node) => {
                    deckCardRefs.current[i] = node;
                  }}
                  onClick={(event) =>
                    deckLightbox.openWork(i, event.currentTarget)
                  }
                  aria-label={`Ampliar trabalho ${i + 1}`}
                >
                  <img
                    src={asset(img)}
                    alt={`${galleryCaption}, imagem ${i + 1}`}
                  />
                </button>
              ))}
              {/*
                No marquee do mobile as cópias também são clicáveis: a carta
                que o dedo alcança pode ser qualquer uma das duas, e o voo sai
                justamente da que foi tocada (ver openWork).
              */}
              <div className="course-deck__track-duplicate" aria-hidden="true">
                {course.gallery.slice(0, 4).map((img, i) => (
                  <button
                    key={`dup-${img}`}
                    type="button"
                    tabIndex={-1}
                    className={`course-deck__card course-deck__card--${i + 1} course-deck__card--duplicate`}
                    onClick={(event) =>
                      deckLightbox.openWork(i, event.currentTarget)
                    }
                  >
                    <img src={asset(img)} alt="" />
                  </button>
                ))}
              </div>
            </div>
          </div>
          ) : null}
        </div>
        {deckLightbox.lightbox}
      </section>

      {/*
        A seção é uma pilha de blocos nomeados: a descrição (com o convite
        para tirar dúvidas ao lado, preenchendo a coluna que sobrava), as
        linguagens do curso e o resumo em fatos. Cada bloco tem um rótulo
        próprio, para a leitura não virar três caixas soltas na mesma cor.
      */}
      <div className="container course-intro">
        <div className="course-intro__top">
          <div className="prose course-intro__prose">
            {course.description.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <aside className="course-intro__aside">
            <span className="course-intro__label">Ainda em dúvida?</span>
            <Text as="p" type="supporting">
              Conte para a gente o que você quer aprender e a gente indica o
              melhor caminho dentro do curso de {course.shortTitle}.
            </Text>
            {/* Ação de apoio: a conversão principal da página é o CTA do fim
                e o "Matricule-se" do header, ambos primários. */}
            <WhatsCta
              message={enrollMessage}
              label="Fale com a gente"
              size="sm"
              variant="secondary"
            />
          </aside>
        </div>

        {/*
          Curso guarda-chuva: um bloco por linguagem reunida no curso, cada
          um com título próprio (ex.: Mangá, HQ e Cartoon). Cards lado a lado
          no desktop; accordions no mobile (ver StrandAccordions).
        */}
        {course.strands && (
          <div className="course-intro__block">
            <span className="course-intro__label">
              As {course.strands.length} linguagens deste curso
            </span>
            <StrandAccordions strands={course.strands} />
          </div>
        )}

        <div className="course-intro__block">
          <span className="course-intro__label">Resumo do curso</span>
          {/*
            Ficha do curso: uma definição por linha (rótulo à esquerda,
            valores à direita), separadas por fios finos. É a mesma linguagem
            editorial do resto da página (fios em vez de caixas), e lê como
            uma ficha técnica, que é o que este bloco é.
          */}
          <dl className="course-summary">
            {factCards.map(({icon: Icon, title, items}) => (
              <div className="course-summary__row" key={title}>
                <dt className="course-summary__term">
                  <Icon
                    size={18}
                    weight="light"
                    className="course-summary__icon"
                    aria-hidden="true"
                  />
                  {title}
                </dt>
                <dd className="course-summary__detail">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                  {title === 'Mensalidade' && pricing && (
                    <Link to="/precos" className="course-summary__link">
                      Ver planos completos
                      <span
                        className="course-summary__link-arrow"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </Link>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {course.category === 'teorico' && (
        <Section
          kicker="Além das aulas"
          title="O que vem junto com o curso"
          className="course-benefits"
        >
          <BenefitCarousel
            items={historiaBenefits()}
            label="Vantagens do curso de História da Arte"
          />
        </Section>
      )}

      <Timeline
        kicker="Conteúdo"
        title="Como o curso é estruturado"
        lead="Ensino individualizado: os cronogramas são adaptáveis e personalizados para alinhar com os objetivos e interesses de cada aluno, seja iniciante ou avançado."
        items={course.modules.map((mod) => ({
          label: mod.title,
          heading: mod.heading,
          description: mod.description,
        }))}
        icons={MODULE_ICONS}
        tone={course.category}
      />

      {schedule && (
        <Section kicker="Horários" title="Turmas desta modalidade">
          <div className="timetable">
            <div className="timetable__scroll">
              <div className="timetable__board">
                <div className="timetable__row timetable__row--head">
                  <span className="timetable__corner" />
                  {SCHEDULE_DAYS.map((day) => (
                    <span key={day} className="timetable__day-head">
                      {day.slice(0, 3)}
                    </span>
                  ))}
                </div>

                {weeklyRows.map((row) => (
                  <div key={row.period} className="timetable__row">
                    <span className="timetable__period">{row.label}</span>
                    {row.cells.map((cell) => (
                      <div
                        key={cell.day}
                        className={`timetable__cell${
                          cell.times.length === 0 ? ' is-empty' : ''
                        }`}
                      >
                        <span className="timetable__cell-day">{cell.day}</span>
                        {cell.times.length > 0 ? (
                          cell.times.map(({time, note}) => (
                            <span key={time} className="timetable__time">
                              {time}
                              {note && (
                                <span className="timetable__time-note">
                                  {note}
                                </span>
                              )}
                            </span>
                          ))
                        ) : (
                          <span className="timetable__empty" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
          {schedule.note && (
            <div style={{marginTop: 16}}>
              <Text type="supporting">{schedule.note}</Text>
            </div>
          )}
          <div style={{marginTop: 24}} className="text-center">
            <WhatsCta
              message={`Olá! Gostaria de confirmar a disponibilidade de vagas no curso de ${course.shortTitle}.`}
              label="Confirmar vaga pelo WhatsApp"
              size="sm"
            />
            <div style={{marginTop: 12}}>
              <Text type="supporting">
                Ou <Link to="/horarios">veja a grade completa</Link> antes de decidir.
              </Text>
            </div>
          </div>
        </Section>
      )}

      {course.category === 'teorico' && (
        <Section id="professores" kicker="Equipe" title="Quem dá as aulas">
          <div className="course-teachers">
            {HISTORIA_TEACHERS.map((teacher) => (
              <article className="course-teacher" key={teacher.name}>
                <span className="course-teacher__frame">
                  <img
                    className="course-teacher__photo"
                    src={asset(teacher.photo)}
                    alt={`Retrato de ${teacher.name}`}
                    loading="lazy"
                  />
                </span>
                <div className="course-teacher__text">
                  <h3 className="course-teacher__name">{teacher.name}</h3>
                  <p className="course-teacher__role">{teacher.credential}</p>
                  <p className="course-teacher__bio">{teacher.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>
      )}

      {course.gallery.length > 0 && (
        <Section
          kicker="Galeria"
          title={course.galleryCaption ?? 'Trabalhos de alunos'}
          lead="Abra qualquer imagem para ver de perto."
          muted
        >
          <CourseGallery
            images={course.gallery}
            caption={galleryCaption}
            credits={course.galleryCredits}
            videos={course.galleryVideos}
            variant={course.category === 'teorico' ? 'plain' : 'polaroid'}
          />
        </Section>
      )}

      {relatedCourses.length > 0 && (
        <Section
          kicker="Continue explorando"
          title="Cursos relacionados"
          lead="Outros caminhos para seguir dentro da escola."
          muted
        >
          <div className="course-grid">
            {relatedCourses.map((related) => (
              <CourseCard key={related.slug} course={related} />
            ))}
          </div>
        </Section>
      )}

      {/*
        Faixa final na cor da categoria do curso, como a primeira dobra:
        fecha a página no mesmo tom em que ela abriu. Layout inspirado em
        https://www.flowbase.co/preview/cycle-cta-03 (chamada grande à
        esquerda, com um trecho em destaque).
      */}
      <section className={`course-cta course-cta--${course.category}`}>
        <div className="container course-cta__inner">
          <div className="course-cta__copy">
            {/* História da Arte abre em turma fechada e não tem aula
                experimental (ver HISTORY_OF_ART em pricing.ts): a chamada
                de entrada contínua dos cursos de ateliê não vale para ele. */}
            {course.category === 'teorico' ? (
              <>
                <span className="course-cta__eyebrow">Turmas em datas específicas</span>
                <Heading level={2} className="course-cta__headline">
                  Entre na lista de espera.
                </Heading>
                <Text
                  type="large"
                  color="inherit"
                  display="block"
                  className="course-cta__lead"
                >
                  A turma abre em datas específicas ao longo do ano. Antes de
                  se matricular, converse com o professor{' '}
                  {HISTORIA_CONTACT.name.split(' ')[0]} e tire suas dúvidas
                  sobre o curso.
                </Text>
              </>
            ) : (
              <>
                <span className="course-cta__eyebrow">Matrículas abertas o ano todo</span>
                <Heading level={2} className="course-cta__headline">
                  Comece quando quiser.
                </Heading>
                <Text
                  type="large"
                  color="inherit"
                  display="block"
                  className="course-cta__lead"
                >
                  O curso acompanha o seu ritmo, do primeiro traço à técnica
                  avançada. Venha fazer a primeira aula (experimental).
                </Text>
              </>
            )}
            <div className="course-cta__action">
              <WhatsCta
                message={enrollMessage}
                label="Entre em contato"
                size="sm"
                variant="secondary"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
