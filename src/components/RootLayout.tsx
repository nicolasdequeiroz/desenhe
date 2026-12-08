import {useEffect} from 'react';
import {Outlet, ScrollRestoration, useLocation, useNavigate} from 'react-router-dom';
import {SiteHeader} from './SiteHeader';
import {SiteFooter} from './SiteFooter';
import {WhatsFloat} from './WhatsFloat';

/**
 * Âncoras da própria página (`<a href="#pacotes">`) passam pelo roteador.
 * Deixadas com o navegador, o salto vira uma entrada de histórico sem
 * chave, que o ScrollRestoration confunde com a da carga inicial (as duas
 * são "default") e "restaura" para uma posição antiga: no primeiro clique a
 * página voltava para o topo em vez de ir à seção. Como navegação do
 * roteador a entrada ganha chave própria e o ScrollRestoration rola até o
 * elemento do hash.
 */
function useHashLinks() {
  const navigate = useNavigate();
  const {pathname, search} = useLocation();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      const hash = link?.getAttribute('href') ?? '';
      if (hash.length < 2 || !document.getElementById(decodeURIComponent(hash.slice(1)))) return;
      event.preventDefault();
      navigate({pathname, search, hash});
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate, pathname, search]);
}

export function RootLayout() {
  useHashLinks();

  return (
    <>
      <SiteHeader />
      {/*
       * O conteúdo é uma camada opaca por cima do rodapé, que fica preso ao
       * fundo da viewport (sticky). Ao chegar no fim da página esta camada
       * desliza e revela o rodapé por baixo, como uma gaveta.
       *
       * O header fica FORA dessa camada de propósito: o recorte dos cantos
       * arredondados é `overflow: clip`, com `hidden` de reserva para
       * navegador antigo, e o `hidden` transforma o ancestral num "scroll
       * container" para efeitos de `position: sticky`; como ninguém rola essa
       * div (quem rola é a janela), o header dentro dela nunca grudaria no
       * topo. Com o header como irmão, ele soma sua rolagem à da janela.
       */}
      <main className="site-shell">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsFloat />
      <ScrollRestoration />
    </>
  );
}
