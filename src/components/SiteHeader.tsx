import {useEffect, useState} from 'react';
import {NavLink, Link, useLocation} from 'react-router-dom';
import {List, X} from '@phosphor-icons/react';
import {WhatsCta} from './WhatsCta';
import {NavCoursesDropdown} from './NavCoursesDropdown';
import {NavDropdown} from './NavDropdown';
import {BrandLogo} from './BrandLogo';
import {
  COLONIA_EDITIONS,
  COURSES,
  FEATURED_PROMOS,
  IN_COMPANY_FORMATS,
  IN_COMPANY_MESSAGE,
} from '../data';

const HORARIOS_ITEM = {to: '/horarios', label: 'Horários'};
const PROFESSORES_ITEM = {to: '/professores', label: 'Professores'};
// In Company leva junto as páginas de cada formato, listadas no menu.
const IN_COMPANY_PAGES = IN_COMPANY_FORMATS.filter((format) => format.page).map((format) => ({
  to: `/in-company/${format.slug}`,
  label: format.title,
}));
const EMPRESAS_ITEM = {
  to: '/in-company',
  label: 'In Company (para empresas)',
  children: IN_COMPANY_PAGES,
};
const COWORKING_ITEM = {to: '/coworking-artistico', label: 'Coworking'};

/** In Company e Coworking ficam juntos num menu "Outros serviços" no desktop. */
const SERVICE_ITEMS = [EMPRESAS_ITEM, COWORKING_ITEM];
const PRECOS_ITEM = {to: '/precos', label: 'Preços'};
const SOBRE_ITEM = {to: '/sobre', label: 'Sobre'};
const CONTATO_ITEM = {to: '/contato', label: 'Contato'};
const BLOG_ITEM = {to: '/blog', label: 'Blog'};

// Cada campanha em destaque (Colônia de Férias, Coworking, etc.) entra na nav
// como um link enquanto estiver em `FEATURED_PROMOS` (ver src/data/promo.ts).
// In Company e Coworking são permanentes (menu "Outros serviços"): se também
// estiverem em cartaz, o link da campanha não duplica o do menu.
// Campanha sem página própria (um evento que abre pop-up) não entra na nav.
const PROMO_ITEMS = FEATURED_PROMOS.filter(
  (promo): promo is typeof promo & {path: string} =>
    Boolean(promo.path) && !SERVICE_ITEMS.some((item) => item.to === promo.path),
).map(
  (promo) => ({
    to: promo.path,
    label: promo.nav.label,
  }),
);

const NAV_ITEMS = [HORARIOS_ITEM, PROFESSORES_ITEM, ...PROMO_ITEMS];

/** Itens auxiliares (Preços, Blog, Sobre, Contato) agrupados perto das ações. */
const AUX_NAV_ITEMS = [PRECOS_ITEM, BLOG_ITEM, SOBRE_ITEM, CONTATO_ITEM];

/** Itens do menu mobile: mesma ordem lógica da nav + Cursos como link direto. */
const MOBILE_NAV_ITEMS = [
  {to: '/cursos', label: 'Cursos'},
  HORARIOS_ITEM,
  PRECOS_ITEM,
  PROFESSORES_ITEM,
  ...SERVICE_ITEMS,
  ...PROMO_ITEMS,
  BLOG_ITEM,
  SOBRE_ITEM,
  CONTATO_ITEM,
];

export function SiteHeader() {
  const {pathname} = useLocation();
  // Página de uma edição da Colônia de Férias: veste a roupa do curso
  // infantil, então o botão do header ganha a cor dele. A edição com a
  // campanha "sol de recorte" abre em papel coral: ali o header flutua por
  // cima da dobra como na home (transparente no topo, ganha fundo ao
  // rolar); a de dobra escura não flutua.
  const colonia = COLONIA_EDITIONS.find((edition) => edition.path === pathname);
  const coloniaPaper = Boolean(colonia?.recorte);
  // A home, o Sobre, os Preços, as páginas de curso e os posts do blog deixam o header flutuar
  // por cima do conteúdo (transparente no topo, ganha fundo ao rolar), em vez
  // de empurrar tudo com uma faixa opaca.
  const overlay =
    pathname === '/' ||
    pathname === '/sobre' ||
    pathname === '/precos' ||
    pathname === '/coworking-artistico' ||
    pathname.startsWith('/in-company') ||
    coloniaPaper ||
    /^\/cursos\/[^/]+$/.test(pathname) ||
    // Post do blog: a capa sangra até o topo, por trás do header.
    /^\/blog\/[^/]+$/.test(pathname);
  // /precos flutua como o Sobre, mas já entra com o fundo do estado rolado
  // (nada de transparência sobre o conteúdo antes do primeiro scroll).
  const alwaysScrolled = pathname === '/precos';
  // Nas páginas In Company o CTA do header vira pedido de proposta.
  const empresas = pathname.startsWith('/in-company');
  // Na Colônia de Férias ele vira reserva de vaga.
  const ctaMessage = empresas
    ? IN_COMPANY_MESSAGE
    : colonia
      ? `Olá! Quero inscrever meu filho(a) na ${colonia.whatsappName} da Desenhe.`
      : 'Olá! Gostaria de mais informações sobre os cursos da Desenhe.';
  const ctaLabel = empresas ? 'Peça uma proposta' : colonia ? 'Reserve a vaga' : 'Matricule-se';
  // Na página de um curso o botão do header veste a cor da categoria dele,
  // como o botão principal da própria página (ver .site-header--course).
  const course = COURSES.find((c) => pathname === `/cursos/${c.slug}`);
  const courseCategory = course?.category ?? (colonia ? 'infantil' : undefined);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Fecha o menu ao navegar para outra página.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Header transparente no topo; ganha fundo ao rolar a página.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fecha com Escape (padrão de disclosure acessível).
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`site-header${overlay ? ' site-header--overlay' : ''}${scrolled || alwaysScrolled ? ' site-header--scrolled' : ''}${menuOpen ? ' is-menu-open' : ''}${coloniaPaper ? ' site-header--paper' : ''}${courseCategory ? ` site-header--course course-page--${courseCategory}` : ''}`}
    >
      <div className="container site-header__inner">
        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={menuOpen}
          aria-controls="site-mobile-menu"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? (
            <X size={22} weight="bold" aria-hidden="true" />
          ) : (
            <List size={22} weight="bold" aria-hidden="true" />
          )}
        </button>
        <nav className="site-nav" aria-label="Navegação principal">
          <NavCoursesDropdown />
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ))}
          <NavDropdown label="Outros serviços" id="nav-services-menu" items={SERVICE_ITEMS} />
        </nav>
        <Link to="/" className="site-header__brand">
          <BrandLogo />
        </Link>
        <div className="site-header__right">
          <div className="site-header__actions">
            {AUX_NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} className="site-header__nav-link">
                {item.label}
              </NavLink>
            ))}
          </div>
          <WhatsCta
            message={ctaMessage}
            label={ctaLabel}
            size="sm"
            className="site-header__cta"
          />
        </div>
      </div>

      <div
        id="site-mobile-menu"
        className={`site-menu${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="site-menu__nav" aria-label="Navegação principal (menu)">
          {MOBILE_NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} className="site-menu__link">
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="site-menu__cta">
          <WhatsCta
            message={ctaMessage}
            label={ctaLabel}
          />
        </div>
      </div>
    </header>
  );
}
