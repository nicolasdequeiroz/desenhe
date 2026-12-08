import {asset} from '../data/site';

interface Props {
  /**
   * Mockup do livro com a capa de verdade, gerado por scripts/book-mockup.py
   * a partir da capa exportada do Figma (WebP transparente, 493x600, em
   * public/). Ex.: o guia de História da Arte, com o primeiro slice do post
   * carrossel aprovado do curso.
   */
  src: string;
  className?: string;
}

/**
 * Material impresso entregue ao aluno, mostrado como um livro de capa dura:
 * a capa vem do Figma e nunca é redesenhada aqui; o volume vem do mockup.
 * Fica levemente torto e endireita quando o card em volta recebe o mouse.
 * É ilustração: o que o material contém vem no texto ao lado, então sai do
 * leitor de tela.
 */
export function GuideBooklet({src, className}: Props) {
  return (
    <img
      className={['guide-booklet', className].filter(Boolean).join(' ')}
      src={asset(src)}
      alt=""
      aria-hidden="true"
      width={493}
      height={600}
      loading="lazy"
    />
  );
}
