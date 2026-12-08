/**
 * Calendário de aulas de 2027 (página /calendario).
 *
 * As semanas vêm do JSON gerado em Python, com os dias da semana já
 * conferidos (desenhe-playground/pecas/2026-11-calendario-2027/
 * calendario-2027.json); foram convertidas para cá sem digitar data à mão.
 * Para mudar um dia, gere o JSON de novo e reconverta: não edite as semanas.
 *
 * Mês da escola: cada mês é um bloco de 4 semanas de aula, a mesma
 * quantidade o ano inteiro. Por isso alguns meses começam ou terminam no mês
 * vizinho (abril vai de 5/4 a 8/5). A grade vai de domingo a sábado; `null`
 * é uma casa vazia (dia que não pertence ao bloco).
 *
 * O que não está no JSON e entra só aqui: as colônias de férias, o Natal
 * como feriado dentro do recesso, os nomes de cada data e os textos das
 * notas e da lista (que seguem o Figma, não o campo `notas` do JSON).
 */

export type SchoolDayType =
  | 'aula'
  /** Aula normal numa data especial (aniversário da escola, Dia do Professor). */
  | 'especial'
  | 'reposicao'
  | 'feriado'
  | 'sabado-sem-aula'
  | 'recesso'
  | 'domingo';

export interface SchoolDay {
  /** Data ISO, AAAA-MM-DD. */
  date: string;
  type: SchoolDayType;
  /** Dia de outro mês civil que conta para este mês da escola. */
  otherMonth: boolean;
}

export type CalendarMarker =
  | 'feriado'
  | 'sabado-sem-aula'
  | 'recesso'
  | 'reposicao'
  | 'especial'
  | 'colonia-verao'
  | 'colonia-inverno';

export interface SchoolMonthNote {
  /** Data em negrito, como no Figma ("15", "8 a 11", "1/5"). */
  when: string;
  text: string;
  marker: CalendarMarker;
  /** Página do evento, quando ele tem uma (a nota vira link). */
  href?: string;
}

export interface SchoolMonth {
  /** 1 a 12. */
  number: number;
  name: string;
  weeks: (SchoolDay | null)[][];
  notes: SchoolMonthNote[];
}

function d(date: string, type: SchoolDayType, otherMonth = false): SchoolDay {
  return {date, type, otherMonth};
}

const WEEKS: {month: string; weeks: (SchoolDay | null)[][]}[] = [
  {
    month: 'Janeiro',
    weeks: [
      [null, null, null, null, null, d('2027-01-01', 'feriado'), d('2027-01-02', 'sabado-sem-aula')],
      [d('2027-01-03', 'domingo'), d('2027-01-04', 'aula'), d('2027-01-05', 'aula'), d('2027-01-06', 'aula'), d('2027-01-07', 'aula'), d('2027-01-08', 'aula'), d('2027-01-09', 'aula')],
      [d('2027-01-10', 'domingo'), d('2027-01-11', 'aula'), d('2027-01-12', 'aula'), d('2027-01-13', 'aula'), d('2027-01-14', 'aula'), d('2027-01-15', 'aula'), d('2027-01-16', 'aula')],
      [d('2027-01-17', 'domingo'), d('2027-01-18', 'aula'), d('2027-01-19', 'aula'), d('2027-01-20', 'aula'), d('2027-01-21', 'aula'), d('2027-01-22', 'aula'), d('2027-01-23', 'aula')],
      [d('2027-01-24', 'domingo'), d('2027-01-25', 'aula'), d('2027-01-26', 'aula'), d('2027-01-27', 'aula'), d('2027-01-28', 'aula'), d('2027-01-29', 'aula'), d('2027-01-30', 'aula')],
    ],
  },
  {
    month: 'Fevereiro',
    weeks: [
      [d('2027-01-31', 'domingo', true), d('2027-02-01', 'aula'), d('2027-02-02', 'aula'), d('2027-02-03', 'aula'), d('2027-02-04', 'aula'), d('2027-02-05', 'aula'), d('2027-02-06', 'aula')],
      [d('2027-02-07', 'domingo'), d('2027-02-08', 'recesso'), d('2027-02-09', 'recesso'), d('2027-02-10', 'recesso'), d('2027-02-11', 'recesso'), d('2027-02-12', 'aula'), d('2027-02-13', 'aula')],
      [d('2027-02-14', 'domingo'), d('2027-02-15', 'aula'), d('2027-02-16', 'aula'), d('2027-02-17', 'aula'), d('2027-02-18', 'aula'), d('2027-02-19', 'aula'), d('2027-02-20', 'aula')],
      [d('2027-02-21', 'domingo'), d('2027-02-22', 'aula'), d('2027-02-23', 'aula'), d('2027-02-24', 'aula'), d('2027-02-25', 'aula'), d('2027-02-26', 'aula'), d('2027-02-27', 'aula')],
      [d('2027-02-28', 'domingo'), d('2027-03-01', 'aula', true), d('2027-03-02', 'aula', true), d('2027-03-03', 'aula', true), d('2027-03-04', 'aula', true), null, null],
    ],
  },
  {
    month: 'Março',
    weeks: [
      [null, null, null, null, null, d('2027-03-05', 'aula'), d('2027-03-06', 'aula')],
      [d('2027-03-07', 'domingo'), d('2027-03-08', 'aula'), d('2027-03-09', 'aula'), d('2027-03-10', 'aula'), d('2027-03-11', 'aula'), d('2027-03-12', 'aula'), d('2027-03-13', 'aula')],
      [d('2027-03-14', 'domingo'), d('2027-03-15', 'aula'), d('2027-03-16', 'aula'), d('2027-03-17', 'aula'), d('2027-03-18', 'aula'), d('2027-03-19', 'aula'), d('2027-03-20', 'aula')],
      [d('2027-03-21', 'domingo'), d('2027-03-22', 'aula'), d('2027-03-23', 'aula'), d('2027-03-24', 'aula'), d('2027-03-25', 'aula'), d('2027-03-26', 'feriado'), d('2027-03-27', 'sabado-sem-aula')],
      [d('2027-03-28', 'domingo'), d('2027-03-29', 'feriado'), d('2027-03-30', 'aula'), d('2027-03-31', 'aula'), d('2027-04-01', 'aula', true), d('2027-04-02', 'aula', true), d('2027-04-03', 'aula', true)],
    ],
  },
  {
    month: 'Abril',
    weeks: [
      [d('2027-04-04', 'domingo'), d('2027-04-05', 'aula'), d('2027-04-06', 'aula'), d('2027-04-07', 'aula'), d('2027-04-08', 'aula'), d('2027-04-09', 'aula'), d('2027-04-10', 'aula')],
      [d('2027-04-11', 'domingo'), d('2027-04-12', 'aula'), d('2027-04-13', 'aula'), d('2027-04-14', 'aula'), d('2027-04-15', 'especial'), d('2027-04-16', 'aula'), d('2027-04-17', 'aula')],
      [d('2027-04-18', 'domingo'), d('2027-04-19', 'aula'), d('2027-04-20', 'aula'), d('2027-04-21', 'feriado'), d('2027-04-22', 'aula'), d('2027-04-23', 'aula'), d('2027-04-24', 'aula')],
      [d('2027-04-25', 'domingo'), d('2027-04-26', 'aula'), d('2027-04-27', 'aula'), d('2027-04-28', 'aula'), d('2027-04-29', 'aula'), d('2027-04-30', 'aula'), d('2027-05-01', 'feriado', true)],
      [null, null, null, null, null, null, d('2027-05-08', 'reposicao', true)],
    ],
  },
  {
    month: 'Maio',
    weeks: [
      [d('2027-05-02', 'domingo'), d('2027-05-03', 'aula'), d('2027-05-04', 'aula'), d('2027-05-05', 'aula'), d('2027-05-06', 'aula'), d('2027-05-07', 'aula'), null],
      [d('2027-05-09', 'domingo'), d('2027-05-10', 'aula'), d('2027-05-11', 'aula'), d('2027-05-12', 'aula'), d('2027-05-13', 'aula'), d('2027-05-14', 'aula'), d('2027-05-15', 'aula')],
      [d('2027-05-16', 'domingo'), d('2027-05-17', 'aula'), d('2027-05-18', 'aula'), d('2027-05-19', 'aula'), d('2027-05-20', 'aula'), d('2027-05-21', 'aula'), d('2027-05-22', 'aula')],
      [d('2027-05-23', 'domingo'), d('2027-05-24', 'aula'), d('2027-05-25', 'aula'), d('2027-05-26', 'aula'), d('2027-05-27', 'feriado'), d('2027-05-28', 'aula'), d('2027-05-29', 'aula')],
      [null, null, null, null, null, null, d('2027-06-05', 'aula', true)],
    ],
  },
  {
    month: 'Junho',
    weeks: [
      [d('2027-05-30', 'domingo', true), d('2027-05-31', 'aula', true), d('2027-06-01', 'aula'), d('2027-06-02', 'aula'), d('2027-06-03', 'aula'), d('2027-06-04', 'aula'), null],
      [d('2027-06-06', 'domingo'), d('2027-06-07', 'aula'), d('2027-06-08', 'aula'), d('2027-06-09', 'aula'), d('2027-06-10', 'aula'), d('2027-06-11', 'aula'), d('2027-06-12', 'aula')],
      [d('2027-06-13', 'domingo'), d('2027-06-14', 'aula'), d('2027-06-15', 'aula'), d('2027-06-16', 'aula'), d('2027-06-17', 'aula'), d('2027-06-18', 'aula'), d('2027-06-19', 'aula')],
      [d('2027-06-20', 'domingo'), d('2027-06-21', 'aula'), d('2027-06-22', 'aula'), d('2027-06-23', 'aula'), d('2027-06-24', 'aula'), d('2027-06-25', 'aula'), d('2027-06-26', 'aula')],
      [null, null, null, null, null, null, d('2027-07-03', 'aula', true)],
    ],
  },
  {
    month: 'Julho',
    weeks: [
      [d('2027-06-27', 'domingo', true), d('2027-06-28', 'aula', true), d('2027-06-29', 'aula', true), d('2027-06-30', 'aula', true), d('2027-07-01', 'aula'), d('2027-07-02', 'aula'), null],
      [d('2027-07-04', 'domingo'), d('2027-07-05', 'aula'), d('2027-07-06', 'aula'), d('2027-07-07', 'aula'), d('2027-07-08', 'aula'), d('2027-07-09', 'aula'), d('2027-07-10', 'aula')],
      [d('2027-07-11', 'domingo'), d('2027-07-12', 'recesso'), d('2027-07-13', 'recesso'), d('2027-07-14', 'recesso'), d('2027-07-15', 'recesso'), d('2027-07-16', 'recesso'), d('2027-07-17', 'recesso')],
      [d('2027-07-18', 'domingo'), d('2027-07-19', 'aula'), d('2027-07-20', 'aula'), d('2027-07-21', 'aula'), d('2027-07-22', 'aula'), d('2027-07-23', 'aula'), d('2027-07-24', 'aula')],
      [d('2027-07-25', 'domingo'), d('2027-07-26', 'aula'), d('2027-07-27', 'aula'), d('2027-07-28', 'aula'), d('2027-07-29', 'aula'), d('2027-07-30', 'aula'), d('2027-07-31', 'aula')],
    ],
  },
  {
    month: 'Agosto',
    weeks: [
      [d('2027-08-01', 'domingo'), d('2027-08-02', 'aula'), d('2027-08-03', 'aula'), d('2027-08-04', 'aula'), d('2027-08-05', 'aula'), d('2027-08-06', 'aula'), d('2027-08-07', 'aula')],
      [d('2027-08-08', 'domingo'), d('2027-08-09', 'aula'), d('2027-08-10', 'aula'), d('2027-08-11', 'aula'), d('2027-08-12', 'aula'), d('2027-08-13', 'aula'), d('2027-08-14', 'aula')],
      [d('2027-08-15', 'domingo'), d('2027-08-16', 'aula'), d('2027-08-17', 'aula'), d('2027-08-18', 'aula'), d('2027-08-19', 'aula'), d('2027-08-20', 'aula'), d('2027-08-21', 'aula')],
      [d('2027-08-22', 'domingo'), d('2027-08-23', 'aula'), d('2027-08-24', 'aula'), d('2027-08-25', 'aula'), d('2027-08-26', 'aula'), d('2027-08-27', 'aula'), d('2027-08-28', 'aula')],
    ],
  },
  {
    month: 'Setembro',
    weeks: [
      [d('2027-08-29', 'domingo', true), d('2027-08-30', 'aula', true), d('2027-08-31', 'aula', true), d('2027-09-01', 'aula'), d('2027-09-02', 'aula'), d('2027-09-03', 'aula'), d('2027-09-04', 'aula')],
      [d('2027-09-05', 'domingo'), d('2027-09-06', 'aula'), d('2027-09-07', 'feriado'), d('2027-09-08', 'feriado'), d('2027-09-09', 'aula'), d('2027-09-10', 'aula'), d('2027-09-11', 'aula')],
      [d('2027-09-12', 'domingo'), d('2027-09-13', 'aula'), d('2027-09-14', 'aula'), d('2027-09-15', 'aula'), d('2027-09-16', 'aula'), d('2027-09-17', 'aula'), d('2027-09-18', 'aula')],
      [d('2027-09-19', 'domingo'), d('2027-09-20', 'aula'), d('2027-09-21', 'aula'), d('2027-09-22', 'aula'), d('2027-09-23', 'aula'), d('2027-09-24', 'aula'), d('2027-09-25', 'aula')],
    ],
  },
  {
    month: 'Outubro',
    weeks: [
      [d('2027-09-26', 'domingo', true), d('2027-09-27', 'aula', true), d('2027-09-28', 'aula', true), d('2027-09-29', 'aula', true), d('2027-09-30', 'aula', true), d('2027-10-01', 'aula'), d('2027-10-02', 'aula')],
      [d('2027-10-03', 'domingo'), d('2027-10-04', 'aula'), d('2027-10-05', 'aula'), d('2027-10-06', 'aula'), d('2027-10-07', 'aula'), d('2027-10-08', 'aula'), d('2027-10-09', 'aula')],
      [d('2027-10-10', 'domingo'), d('2027-10-11', 'aula'), d('2027-10-12', 'feriado'), d('2027-10-13', 'aula'), d('2027-10-14', 'aula'), d('2027-10-15', 'especial'), d('2027-10-16', 'aula')],
      [d('2027-10-17', 'domingo'), d('2027-10-18', 'aula'), d('2027-10-19', 'aula'), d('2027-10-20', 'aula'), d('2027-10-21', 'aula'), d('2027-10-22', 'aula'), d('2027-10-23', 'aula')],
    ],
  },
  {
    month: 'Novembro',
    weeks: [
      [d('2027-10-24', 'domingo', true), d('2027-10-25', 'aula', true), d('2027-10-26', 'aula', true), d('2027-10-27', 'aula', true), d('2027-10-28', 'aula', true), d('2027-10-29', 'aula', true), d('2027-10-30', 'aula', true)],
      [d('2027-10-31', 'domingo', true), d('2027-11-01', 'aula'), d('2027-11-02', 'feriado'), d('2027-11-03', 'aula'), d('2027-11-04', 'aula'), d('2027-11-05', 'aula'), d('2027-11-06', 'aula')],
      [d('2027-11-07', 'domingo'), d('2027-11-08', 'aula'), d('2027-11-09', 'aula'), d('2027-11-10', 'aula'), d('2027-11-11', 'aula'), d('2027-11-12', 'aula'), d('2027-11-13', 'aula')],
      [d('2027-11-14', 'domingo'), d('2027-11-15', 'feriado'), d('2027-11-16', 'aula'), d('2027-11-17', 'aula'), d('2027-11-18', 'aula'), d('2027-11-19', 'aula'), d('2027-11-20', 'especial')],
    ],
  },
  {
    month: 'Dezembro',
    weeks: [
      [d('2027-11-21', 'domingo', true), d('2027-11-22', 'aula', true), d('2027-11-23', 'aula', true), d('2027-11-24', 'aula', true), d('2027-11-25', 'aula', true), d('2027-11-26', 'aula', true), d('2027-11-27', 'aula', true)],
      [d('2027-11-28', 'domingo', true), d('2027-11-29', 'aula', true), d('2027-11-30', 'aula', true), d('2027-12-01', 'aula'), d('2027-12-02', 'aula'), d('2027-12-03', 'aula'), d('2027-12-04', 'aula')],
      [d('2027-12-05', 'domingo'), d('2027-12-06', 'aula'), d('2027-12-07', 'aula'), d('2027-12-08', 'aula'), d('2027-12-09', 'aula'), d('2027-12-10', 'aula'), d('2027-12-11', 'aula')],
      [d('2027-12-12', 'domingo'), d('2027-12-13', 'aula'), d('2027-12-14', 'aula'), d('2027-12-15', 'aula'), d('2027-12-16', 'aula'), d('2027-12-17', 'aula'), d('2027-12-18', 'aula')],
      [d('2027-12-19', 'domingo'), d('2027-12-20', 'recesso'), d('2027-12-21', 'recesso'), d('2027-12-22', 'recesso'), d('2027-12-23', 'recesso'), d('2027-12-24', 'recesso'), d('2027-12-25', 'feriado')],
      [d('2027-12-26', 'domingo'), d('2027-12-27', 'recesso'), d('2027-12-28', 'recesso'), d('2027-12-29', 'recesso'), d('2027-12-30', 'recesso'), d('2027-12-31', 'recesso'), null],
    ],
  },
];

/** Notas embaixo de cada grade: texto do Figma. Junho e agosto não têm. */
const NOTES: Record<string, SchoolMonthNote[]> = {
  Janeiro: [
    {when: '1', text: 'Confraternização Universal', marker: 'feriado'},
    {when: '2', text: 'Sábado sem aula (feriado na sexta)', marker: 'sabado-sem-aula'},
    {when: '11 a 15 e 18 a 22', text: 'Colônia de férias de verão', marker: 'colonia-verao', href: '/colonia-de-ferias-de-verao'},
  ],
  Fevereiro: [{when: '8 a 11', text: 'Recesso de carnaval', marker: 'recesso'}],
  Março: [
    {when: '26', text: 'Sexta-feira Santa', marker: 'feriado'},
    {when: '27', text: 'Sábado sem aula (feriado na sexta)', marker: 'sabado-sem-aula'},
    {when: '29', text: 'Aniversário de Curitiba', marker: 'feriado'},
  ],
  Abril: [
    {when: '15', text: 'Aniversário da Desenhe, com aula', marker: 'especial'},
    {when: '21', text: 'Tiradentes', marker: 'feriado'},
    {when: '1/5', text: 'Dia do Trabalho', marker: 'feriado'},
    {when: '8/5', text: 'Reposição do 1º de maio', marker: 'reposicao'},
  ],
  Maio: [{when: '27', text: 'Corpus Christi', marker: 'feriado'}],
  Julho: [
    {when: '12 a 17', text: 'Recesso de julho', marker: 'recesso'},
    {when: '13 a 16', text: 'Colônia de férias de inverno', marker: 'colonia-inverno'},
  ],
  Setembro: [
    {when: '7', text: 'Independência', marker: 'feriado'},
    {when: '8', text: 'Padroeira de Curitiba', marker: 'feriado'},
  ],
  Outubro: [
    {when: '12', text: 'Nossa Senhora Aparecida', marker: 'feriado'},
    {when: '15', text: 'Dia do Professor, com aula', marker: 'especial'},
  ],
  Novembro: [
    {when: '2', text: 'Finados', marker: 'feriado'},
    {when: '15', text: 'Proclamação da República', marker: 'feriado'},
    {when: '20', text: 'Consciência Negra, com aula', marker: 'especial'},
  ],
  Dezembro: [
    {when: '20 a 31', text: 'Recesso de fim de ano', marker: 'recesso'},
    {when: '25', text: 'Natal', marker: 'feriado'},
  ],
};

export const CALENDAR_2027: SchoolMonth[] = WEEKS.map((block, index) => ({
  number: index + 1,
  name: block.month,
  weeks: block.weeks,
  notes: NOTES[block.month] ?? [],
}));

/**
 * Nome de cada data marcada, para o rótulo de leitor de tela ("quinta,
 * 15 de abril, aula normal, Aniversário da Desenhe"). Os recessos ganham o
 * nome do período em `DAYS_OFF`.
 */
export const DAY_NAMES: Record<string, string> = {
  '2027-01-01': 'Confraternização Universal',
  '2027-01-02': 'pelo feriado de sexta',
  '2027-03-26': 'Sexta-feira Santa',
  '2027-03-27': 'pelo feriado de sexta',
  '2027-03-29': 'Aniversário de Curitiba',
  '2027-04-15': 'Aniversário da Desenhe',
  '2027-04-21': 'Tiradentes',
  '2027-05-01': 'Dia do Trabalho, com reposição em 8 de maio',
  '2027-05-08': 'pelo feriado de 1º de maio',
  '2027-05-27': 'Corpus Christi',
  '2027-09-07': 'Independência',
  '2027-09-08': 'Padroeira de Curitiba',
  '2027-10-12': 'Nossa Senhora Aparecida',
  '2027-10-15': 'Dia do Professor',
  '2027-11-02': 'Finados',
  '2027-11-15': 'Proclamação da República',
  '2027-11-20': 'Consciência Negra',
  '2027-12-25': 'Natal',
};

export type DayOffTag = 'feriado' | 'sem-aula' | 'recesso';

export interface DayOff {
  start: string;
  end: string;
  /** Nome na lista "Datas sem aula". */
  name: string;
  tag: DayOffTag;
  /** Título no quadro "Próxima pausa", quando difere do nome da lista. */
  pauseTitle?: string;
  /** Frase extra no quadro "Próxima pausa". */
  pauseNote?: string;
}

/** Datas e períodos sem aula, em ordem: a lista do fim da página e a "Próxima pausa". */
export const DAYS_OFF: DayOff[] = [
  {start: '2027-01-01', end: '2027-01-01', name: 'Confraternização Universal', tag: 'feriado'},
  {
    start: '2027-01-02',
    end: '2027-01-02',
    name: 'Sábado depois do feriado',
    tag: 'sem-aula',
    pauseTitle: 'Sábado sem aula',
  },
  {start: '2027-02-08', end: '2027-02-11', name: 'Recesso de carnaval', tag: 'recesso'},
  {start: '2027-03-26', end: '2027-03-26', name: 'Sexta-feira Santa', tag: 'feriado'},
  {
    start: '2027-03-27',
    end: '2027-03-27',
    name: 'Sábado depois do feriado',
    tag: 'sem-aula',
    pauseTitle: 'Sábado sem aula',
  },
  {start: '2027-03-29', end: '2027-03-29', name: 'Aniversário de Curitiba', tag: 'feriado'},
  {start: '2027-04-21', end: '2027-04-21', name: 'Tiradentes', tag: 'feriado'},
  {
    start: '2027-05-01',
    end: '2027-05-01',
    name: 'Dia do Trabalho, com reposição em 8/5',
    tag: 'feriado',
    pauseTitle: 'Dia do Trabalho',
    pauseNote: 'A reposição é no sábado, 8/5.',
  },
  {start: '2027-05-27', end: '2027-05-27', name: 'Corpus Christi', tag: 'feriado'},
  {start: '2027-07-12', end: '2027-07-17', name: 'Recesso de julho', tag: 'recesso'},
  {start: '2027-09-07', end: '2027-09-07', name: 'Independência', tag: 'feriado'},
  {start: '2027-09-08', end: '2027-09-08', name: 'Padroeira de Curitiba', tag: 'feriado'},
  {start: '2027-10-12', end: '2027-10-12', name: 'Nossa Senhora Aparecida', tag: 'feriado'},
  {start: '2027-11-02', end: '2027-11-02', name: 'Finados', tag: 'feriado'},
  {start: '2027-11-15', end: '2027-11-15', name: 'Proclamação da República', tag: 'feriado'},
  {
    start: '2027-12-20',
    end: '2027-12-31',
    name: 'Recesso de fim de ano (Natal no dia 25)',
    tag: 'recesso',
    pauseTitle: 'Recesso de fim de ano',
  },
];

export type ColonyKind = 'verao' | 'inverno';

/** Colônias de férias: não estão no JSON. A de verão tem aula normal; a de inverno cai no recesso de julho. */
export const COLONIES: {kind: ColonyKind; start: string; end: string}[] = [
  {kind: 'verao', start: '2027-01-11', end: '2027-01-15'},
  {kind: 'verao', start: '2027-01-18', end: '2027-01-22'},
  {kind: 'inverno', start: '2027-07-13', end: '2027-07-16'},
];

/* ---------- Ajudantes de data (datas ISO comparam como texto) ---------- */

export const WEEKDAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
export const WEEKDAYS_SHORT = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
export const MONTHS = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];
export const MONTHS_SHORT = MONTHS.map((month) => month.slice(0, 3));

/** Partes de uma data ISO, sem fuso: dia, mês (0 a 11) e dia da semana (0 = domingo). */
export function dateParts(iso: string) {
  const [year, month, day] = iso.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return {year, month: month - 1, day, weekday};
}

/** Hoje em ISO, no fuso de quem abre a página. */
export function todayIso(now = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** "1 a 30 jan", "5 abr a 8 mai": do primeiro dia do bloco (sem domingo) ao último. */
export function monthPeriod(month: SchoolMonth): string {
  const days = month.weeks.flat().filter((day): day is SchoolDay => day !== null);
  const first = days.find((day) => day.type !== 'domingo') ?? days[0];
  const last = days[days.length - 1];
  const a = dateParts(first.date);
  const b = dateParts(last.date);
  return a.month === b.month
    ? `${a.day} a ${b.day} ${MONTHS_SHORT[b.month]}`
    : `${a.day} ${MONTHS_SHORT[a.month]} a ${b.day} ${MONTHS_SHORT[b.month]}`;
}

/** "8 a 11 fev", "1 jan": data da lista "Datas sem aula". */
export function dayOffDate(item: DayOff): string {
  const a = dateParts(item.start);
  const b = dateParts(item.end);
  if (item.start === item.end) return `${a.day} ${MONTHS_SHORT[a.month]}`;
  return a.month === b.month
    ? `${a.day} a ${b.day} ${MONTHS_SHORT[b.month]}`
    : `${a.day} ${MONTHS_SHORT[a.month]} a ${b.day} ${MONTHS_SHORT[b.month]}`;
}

/** "sex", "seg a qui": dia da semana da lista. */
export function dayOffWeekdays(item: DayOff): string {
  const a = WEEKDAYS_SHORT[dateParts(item.start).weekday];
  return item.start === item.end ? a : `${a} a ${WEEKDAYS_SHORT[dateParts(item.end).weekday]}`;
}

export function colonyOn(date: string): ColonyKind | undefined {
  return COLONIES.find((colony) => date >= colony.start && date <= colony.end)?.kind;
}

/** Recesso que cobre a data (inclui o domingo no meio do recesso de fim de ano). */
export function recessOn(date: string): DayOff | undefined {
  return DAYS_OFF.find((item) => item.tag === 'recesso' && date >= item.start && date <= item.end);
}

const CLASS_DAYS = CALENDAR_2027.flatMap((month) => month.weeks.flat())
  .filter((day): day is SchoolDay => day !== null && ['aula', 'especial', 'reposicao'].includes(day.type))
  .map((day) => day.date)
  .sort();

/** Próxima data ou período sem aula que ainda não terminou; `undefined` depois de 31/12/2027. */
export function nextDayOff(today: string): DayOff | undefined {
  return DAYS_OFF.find((item) => item.end >= today);
}

function dayWithMonth(iso: string): string {
  const {day, month} = dateParts(iso);
  return `${day === 1 ? '1º' : day} de ${MONTHS[month]}`;
}

/**
 * Texto do quadro "Próxima pausa":
 * período: "8 a 11 de fevereiro, de segunda a quinta. Na sexta, 12/2, as aulas voltam."
 * dia único: "Quarta, 21 de abril."
 */
export function pauseText(item: DayOff): string {
  const a = dateParts(item.start);
  const b = dateParts(item.end);
  let text: string;
  if (item.start === item.end) {
    const weekday = WEEKDAYS[a.weekday];
    text = `${weekday[0].toUpperCase()}${weekday.slice(1)}, ${dayWithMonth(item.start)}.`;
  } else {
    const range =
      a.month === b.month
        ? `${a.day} a ${b.day} de ${MONTHS[b.month]}`
        : `${dayWithMonth(item.start)} a ${dayWithMonth(item.end)}`;
    text = `${range}, de ${WEEKDAYS[a.weekday]} a ${WEEKDAYS[b.weekday]}.`;
    const back = CLASS_DAYS.find((date) => date > item.end);
    if (back) {
      const c = dateParts(back);
      const prep = c.weekday === 0 || c.weekday === 6 ? 'No' : 'Na';
      text += ` ${prep} ${WEEKDAYS[c.weekday]}, ${c.day}/${c.month + 1}, as aulas voltam.`;
    }
  }
  return item.pauseNote ? `${text} ${item.pauseNote}` : text;
}
