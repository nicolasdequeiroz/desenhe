import {WhatsappLogo} from '@phosphor-icons/react';
import {useLocation} from 'react-router-dom';
import {whatsappLink} from '../data/site';
import {COLONIA_EDITIONS, coloniaMessage} from '../data/colonia';

const DEFAULT_MESSAGE = 'Olá! Vim pelo site da Desenhe.';

/**
 * Botão flutuante de WhatsApp, visível em todas as páginas. Na Colônia de
 * Férias ele já abre com a mensagem de reserva, como o CTA do header.
 */
export function WhatsFloat() {
  const {pathname} = useLocation();
  const colonia = COLONIA_EDITIONS.find((edition) => edition.path === pathname);
  const message = colonia ? coloniaMessage(colonia) : DEFAULT_MESSAGE;
  return (
    <a
      href={whatsappLink(message)}
      className="whats-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
    >
      <WhatsappLogo size={28} weight="fill" aria-hidden="true" />
    </a>
  );
}
