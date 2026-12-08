import type {ReactNode} from 'react';

export interface Benefit {
  /** Rótulo curto acima do título ("Incluso na matrícula"). */
  label: string;
  title: string;
  text: string;
  /** Ilustração no topo do card (livro, retrato, rostos da equipe). */
  visual?: ReactNode;
  /** Ação no pé do card: um Button ou WhatsCta pequeno. */
  action?: ReactNode;
}

interface Props {
  items: Benefit[];
  /** Nome da lista para leitores de tela. */
  label: string;
}

/**
 * Vantagens de um curso, uma por card: ilustração em cima, rótulo, título,
 * texto e uma ação opcional. No desktop os cards ficam lado a lado; até
 * 860px viram uma fileira que corre de lado com o próximo card espiando
 * pela direita, o mesmo carrossel dos módulos e da parede de trabalhos.
 * A cor de destaque vem de --category-color (a da página de curso), com o
 * laranja da marca fora delas.
 */
export function BenefitCarousel({items, label}: Props) {
  return (
    <ul className="benefit-carousel" aria-label={label}>
      {items.map((item) => (
        <li className="benefit-carousel__item" key={item.title}>
          {item.visual && <div className="benefit-carousel__visual">{item.visual}</div>}
          <div className="benefit-carousel__copy">
            <span className="benefit-carousel__label text-style-label">{item.label}</span>
            <h3 className="heading-style-h5">{item.title}</h3>
            <p className="text-size-regular text-color-secondary">{item.text}</p>
          </div>
          {item.action && <div className="benefit-carousel__action">{item.action}</div>}
        </li>
      ))}
    </ul>
  );
}
