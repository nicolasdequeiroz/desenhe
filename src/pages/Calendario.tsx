import {useEffect, useState, type CSSProperties} from 'react';
import {Link} from 'react-router-dom';
import {Button} from '../ui';
import {Seo} from '../components/Seo';
import {
  asset,
  CALENDAR_2027,
  DAY_NAMES,
  DAYS_OFF,
  MONTHS,
  MONTHS_SHORT,
  WEEKDAYS,
  colonyOn,
  dateParts,
  dayOffDate,
  dayOffWeekdays,
  monthPeriod,
  nextDayOff,
  pauseText,
  recessOn,
  todayIso,
  whatsappLink,
  type CalendarMarker,
  type DayOffTag,
  type SchoolDay,
  type SchoolMonth,
} from '../data';

const WEEKDAY_INITIALS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const QUARTERS = ['Jan a mar', 'Abr a jun', 'Jul a set', 'Out a dez'];

const TAG_LABEL: Record<DayOffTag, string> = {
  feriado: 'Feriado',
  'sem-aula': 'Sem aula',
  recesso: 'Recesso',
};

/** Trimestre aberto no celular: o de hoje (antes de 2027, o primeiro; depois, o último). */
function quarterOf(today: string): number {
  const {year, month} = dateParts(today);
  if (year < 2027) return 0;
  if (year > 2027) return 3;
  return Math.floor(month / 3);
}

/**
 * Rótulo completo de um dia para leitor de tela, ex.: "quinta, 15 de abril,
 * aula normal, Aniversário da Desenhe". O tipo do dia está sempre no texto:
 * a cor nunca é o único sinal.
 */
function dayLabel(day: SchoolDay, month: SchoolMonth): string {
  const {day: n, month: m, weekday} = dateParts(day.date);
  const name = DAY_NAMES[day.date];
  const recess = recessOn(day.date);
  const parts = [`${WEEKDAYS[weekday]}, ${n} de ${MONTHS[m]}`];

  switch (day.type) {
    case 'aula':
      parts.push('aula');
      break;
    case 'especial':
      parts.push('aula normal');
      break;
    case 'reposicao':
      parts.push('aula de reposição');
      break;
    case 'feriado':
      parts.push('feriado sem aula');
      break;
    case 'sabado-sem-aula':
      parts.push('sábado sem aula');
      break;
    case 'recesso':
    case 'domingo':
      parts.push('sem aula');
      break;
  }
  if (name) parts.push(name);
  if (recess) {
    const title = recess.pauseTitle ?? recess.name;
    parts.push(day.type === 'feriado' ? `durante o ${title.toLowerCase()}` : title);
  }

  const colony = colonyOn(day.date);
  if (colony) parts.push(`colônia de férias de ${colony === 'verao' ? 'verão' : 'inverno'}`);
  if (day.otherMonth) parts.push(`conta para o mês de ${month.name.toLowerCase()} da escola`);
  return parts.join(', ');
}

/** Número do dia com o marcador do tipo. Também serve de amostra na legenda. */
function DayMark({number, mini}: {number: number; mini?: string}) {
  return (
    <span className="cal-day__mark" aria-hidden="true">
      <span className="cal-day__num">{number}</span>
      {mini && <span className="cal-day__mini">{mini}</span>}
    </span>
  );
}

function DayCell({day, month, column}: {day: SchoolDay | null; month: SchoolMonth; column: number}) {
  const classes = ['cal-day'];
  if (column === 6) classes.push('is-saturday');
  if (!day) {
    classes.push('is-empty');
    return <td className={classes.join(' ')} />;
  }

  const {day: n, month: m} = dateParts(day.date);
  const colony = colonyOn(day.date);
  classes.push(`cal-day--${day.type}`);
  if (recessOn(day.date)) classes.push('is-recess');
  if (colony) classes.push(`has-colony has-colony--${colony}`);

  return (
    <td className={classes.join(' ')}>
      <DayMark number={n} mini={day.otherMonth ? MONTHS_SHORT[m] : undefined} />
      <span className="sr-only">{dayLabel(day, month)}</span>
    </td>
  );
}

function Swatch({marker}: {marker: CalendarMarker}) {
  return <span className={`cal-swatch cal-swatch--${marker}`} aria-hidden="true" />;
}

function MonthCard({month, hiddenOnMobile}: {month: SchoolMonth; hiddenOnMobile: boolean}) {
  const titleId = `cal-mes-${month.number}`;
  return (
    <article
      className={`cal-month${hiddenOnMobile ? ' is-other-quarter' : ''}`}
      aria-labelledby={titleId}
    >
      <header className="cal-month__head">
        <h3 id={titleId} className="cal-month__title">
          <span className="cal-month__number">{String(month.number).padStart(2, '0')}</span>{' '}
          <span className="cal-month__name">{month.name}</span>
        </h3>
        <p className="cal-month__period">{monthPeriod(month)}</p>
      </header>
      <table className="cal-grid" aria-labelledby={titleId}>
        <thead>
          <tr>
            {WEEKDAY_INITIALS.map((initial, index) => (
              <th
                key={index}
                scope="col"
                className={index === 0 ? 'is-sunday' : index === 6 ? 'is-saturday' : undefined}
              >
                <span aria-hidden="true">{initial}</span>
                <span className="sr-only">{WEEKDAYS[index]}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {month.weeks.map((week, row) => (
            <tr key={row}>
              {week.map((day, column) => (
                <DayCell key={column} day={day} month={month} column={column} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {month.notes.length > 0 && (
        <ul className="cal-notes">
          {month.notes.map((note) => (
            <li key={note.when + note.text} className="cal-note">
              <Swatch marker={note.marker} />
              <span>
                <strong>{note.when}</strong>{' '}
                {note.href ? <Link to={note.href}>{note.text}</Link> : note.text}
              </span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

/**
 * Legenda em três grupos fixos (os do texto da peça): o que tem aula, o que
 * não tem e os sinais extras. No celular os grupos se desfazem numa grade
 * de 2 por 4, na ordem de `mobileOrder`, e "Aula" (número limpo) sai.
 */
interface LegendItem {
  label: string;
  type: string;
  number: number;
  mini?: string;
  /** Posição na grade do celular; sem ela, o item só aparece no desktop. */
  mobileOrder?: number;
}

const LEGEND: {title: string; key: string; items: LegendItem[]}[] = [
  {
    title: 'Com aula',
    key: 'com-aula',
    items: [
      {label: 'Aula', type: 'aula', number: 12},
      {label: 'Reposição', type: 'reposicao', number: 8, mobileOrder: 4},
      {label: 'Aula em data especial', type: 'especial', number: 15, mobileOrder: 5},
    ],
  },
  {
    title: 'Sem aula',
    key: 'sem-aula',
    items: [
      {label: 'Feriado sem aula', type: 'feriado', number: 21, mobileOrder: 1},
      {label: 'Sábado sem aula', type: 'sabado-sem-aula', number: 2, mobileOrder: 2},
      {label: 'Recesso', type: 'recesso is-recess', number: 13, mobileOrder: 3},
    ],
  },
  {
    title: 'E ainda',
    key: 'e-ainda',
    items: [
      {label: 'Dia do mês vizinho', type: 'aula', number: 1, mini: 'mar', mobileOrder: 6},
      {label: 'Colônia de verão', type: 'aula has-colony has-colony--verao', number: 11, mobileOrder: 7},
      {label: 'Colônia de inverno', type: 'aula has-colony has-colony--inverno', number: 13, mobileOrder: 8},
    ],
  },
];

export function Calendario() {
  // Hoje só existe no navegador: o HTML do build sai sem data e o quadro
  // da próxima pausa e a aba do trimestre se acertam depois de montar.
  const [today, setToday] = useState<string | null>(null);
  const [quarter, setQuarter] = useState(0);
  const [listOpen, setListOpen] = useState(false);

  useEffect(() => {
    const now = todayIso();
    setToday(now);
    setQuarter(quarterOf(now));
  }, []);

  const pause = nextDayOff(today ?? '2027-01-01');
  const half = Math.ceil(DAYS_OFF.length / 2);

  return (
    <>
      <Seo
        title="Calendário de Aulas 2027"
        description="Calendário de aulas 2027 da Desenhe, em Curitiba: os 12 meses da escola, feriados, recessos, sábados sem aula, reposições e colônias de férias. Baixe o PDF para imprimir."
        path="/calendario"
      />
      <section className="section cal-page">
        <div className="container">
          <header className="cal-head">
            <div className="cal-head__copy">
              <span className="section__eyebrow">Ano letivo 2027</span>
              <h1 className="heading-style-display">Calendário de aulas</h1>
              <p className="text-size-large text-color-secondary">
                Todo mês da escola tem 4 semanas de aula, a mesma quantidade o ano inteiro. Por
                isso, alguns meses começam ou terminam no mês vizinho. Domingo não tem aula.
              </p>
            </div>
            <div className="cal-head__actions">
              <Button
                variant="primary"
                label="Baixar PDF para imprimir"
                href={asset('/calendario-2027.pdf')}
                download="Desenhe - Calendário de aulas 2027.pdf"
              />
              <Button
                className="cal-head__whatsapp"
                label="Dúvidas no WhatsApp"
                href={whatsappLink('Olá! Tenho uma dúvida sobre o calendário de aulas de 2027.')}
                target="_blank"
                rel="noopener noreferrer"
              />
            </div>
          </header>

          <div className="cal-overview">
            {pause && (
              <div className={`cal-pause${today ? '' : ' is-pending'}`} aria-live="polite">
                <p className="cal-label cal-label--accent">Próxima pausa</p>
                <p className="cal-pause__title">{pause.pauseTitle ?? pause.name}</p>
                <p className="cal-pause__text">{pauseText(pause)}</p>
              </div>
            )}

            <div className="cal-tabs" role="group" aria-label="Trimestre">
              {QUARTERS.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  className={`cal-tabs__tab${index === quarter ? ' is-active' : ''}`}
                  aria-pressed={index === quarter}
                  onClick={() => setQuarter(index)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="cal-legend">
              {/* Título só para leitor de tela: os grupos já se explicam. */}
              <h2 className="sr-only">Como ler</h2>
              <div className="cal-legend__groups">
                {LEGEND.map((group) => (
                  <div key={group.key} className={`cal-legend__group cal-legend__group--${group.key}`}>
                    <h3 className="cal-legend__heading">{group.title}</h3>
                    <ul className="cal-legend__list">
                      {group.items.map((item) => (
                        <li
                          key={item.label}
                          className={`cal-legend__item${item.mobileOrder ? '' : ' is-desktop-only'}`}
                          style={{'--mobile-order': item.mobileOrder ?? 0} as CSSProperties}
                        >
                          <span className={`cal-day cal-day--${item.type}`}>
                            <DayMark number={item.number} mini={item.mini} />
                          </span>
                          {item.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="cal-months">
            {CALENDAR_2027.map((month) => (
              <MonthCard
                key={month.number}
                month={month}
                hiddenOnMobile={Math.floor((month.number - 1) / 3) !== quarter}
              />
            ))}
          </div>

          <section className="cal-off" aria-labelledby="cal-off-title">
            <h2 id="cal-off-title" className="cal-off__title">
              Datas sem aula em 2027
            </h2>
            <h2 className="cal-off__toggle-head">
              <button
                type="button"
                className={`cal-off__toggle${listOpen ? ' is-open' : ''}`}
                aria-expanded={listOpen}
                aria-controls="cal-off-panel"
                onClick={() => setListOpen((open) => !open)}
              >
                Datas sem aula em 2027
                <span className="cal-off__icon" aria-hidden="true" />
              </button>
            </h2>
            <div id="cal-off-panel" className={`cal-off__panel${listOpen ? ' is-open' : ''}`}>
              <div className="cal-off__inner">
                <ul
                  className="cal-off__list"
                  style={{'--rows': half} as CSSProperties}
                >
                  {DAYS_OFF.map((item) => (
                    <li key={item.start} className="cal-off__row">
                      <span className="cal-off__date">{dayOffDate(item)}</span>
                      <span className="cal-off__weekday">{dayOffWeekdays(item)}</span>
                      <span className="cal-off__name">{item.name}</span>
                      <span className={`cal-off__tag cal-off__tag--${item.tag}`}>
                        {TAG_LABEL[item.tag]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
