import {asset} from '../data';

/*
 * Duas fitas de papel cruzadas em X, correndo em loop em sentidos opostos
 * (campanha "sol de recorte" da colônia de verão). Cada fita repete o
 * conteúdo duas vezes para o loop emendar sem salto: a animação anda metade
 * da trilha. Só a primeira cópia é lida por leitor de tela; com "reduzir
 * movimento" as fitas param (ver .paper-tapes em site.css).
 */

interface TapeProps {
  items: string[];
  tone: 'amarela' | 'vermelha';
  label: string;
}

const SUN = {
  amarela: '/images/colonia/recorte/sol-giz-laranja.webp',
  vermelha: '/images/colonia/recorte/sol-giz-amarelo.webp',
};

function Tape({items, tone, label}: TapeProps) {
  const copy = (hidden: boolean) => (
    <ul className="paper-tape__run" aria-hidden={hidden || undefined} aria-label={hidden ? undefined : label}>
      {items.map((item) => (
        <li className="paper-tape__item" key={item}>
          <span>{item}</span>
          <img className="paper-tape__sun" src={asset(SUN[tone])} alt="" width={96} height={96} loading="lazy" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`paper-tape paper-tape--${tone}`}>
      <div className="paper-tape__track">
        {copy(false)}
        {copy(true)}
      </div>
    </div>
  );
}

interface PaperTapesProps {
  activities: string[];
  facts: string[];
}

export function PaperTapes({activities, facts}: PaperTapesProps) {
  return (
    <div className="paper-tapes">
      <Tape items={facts} tone="vermelha" label="Informações da colônia" />
      <Tape items={activities} tone="amarela" label="Atividades da colônia" />
    </div>
  );
}
