import type {MouseEventHandler, ReactNode} from 'react';
import {Link} from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'ghost' | 'tint';
type Size = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  label: string;
  children?: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  target?: string;
  rel?: string;
  /**
   * Baixa o arquivo em vez de abrir (atributo `download`). Força um <a>
   * comum mesmo com caminho interno, que não é rota do site.
   */
  download?: boolean | string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler;
  className?: string;
}

/**
 * Botão do site. O visual vem do CSS `.btn` (mantido do design
 * anterior). Renderiza <Link> para rotas internas, <a> para URLs externas
 * e <button> quando não há href.
 */
export function Button({
  label,
  children,
  variant = 'secondary',
  size = 'md',
  href,
  target,
  rel,
  download,
  type = 'button',
  onClick,
  className,
}: ButtonProps) {
  const classes = [
    'btn',
    variant,
    size !== 'md' ? size : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const content = <span>{children ?? label}</span>;
  // Âncora da própria página (#pacotes) também sai como <a>: o <Link> do
  // react-router trocaria a rota sem rolar até a seção.
  const isExternal = href ? /^(https?:|mailto:|tel:|#)/.test(href) : false;

  if (href && (isExternal || download)) {
    return (
      <a
        className={classes}
        href={href}
        target={target}
        rel={rel}
        download={download === true ? '' : download || undefined}
        aria-label={label}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  if (href) {
    return (
      <Link className={classes} to={href} aria-label={label} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} type={type} aria-label={label} onClick={onClick}>
      {content}
    </button>
  );
}
