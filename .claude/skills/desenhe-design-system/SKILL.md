---
name: desenhe-design-system
description: Design system do site da Desenhe (Client-First adaptado, tokens de tokens.css, componentes de src/ui e padrões de página). Use SEMPRE antes de mexer em qualquer coisa visual do site da Desenhe, mesmo um ajuste pequeno, e antes de escrever ou revisar CSS, className, cor, tamanho de fonte, espaçamento, seção nova, componente, imagem de primeira dobra ou layout. Também para responder dúvidas sobre a paleta, a tipografia ou como estilizar algo no site.
---

# Design system da Desenhe

Guia de como estilizar o site (Vite + React, CSS puro). Siga isto antes de escrever qualquer CSS ou `className`. Os valores reais vivem no código; este guia diz onde estão e quais regras valem.

## Onde as coisas vivem

`src/index.css` importa, nesta ordem:

1. `styles/reset.css`
2. `styles/tokens.css`: **todas** as variáveis (cor, tipografia, espaçamento, raio, sombra, duração) em `:root`.
3. `ui/ui.css`: estilo dos componentes de `src/ui/` (Button, Text, Heading, Badge, Card, Divider, Blockquote, EmptyState). Importe sempre de `'../ui'`.
4. `site.css`: CSS estrutural de páginas e seções (classes BEM).
5. `styles/utilities.css`: classes utilitárias globais, por último para vencer.

Não há Tailwind, CSS-in-JS nem CSS modules. Não reintroduza `@astryxdesign/*`.

## Dois tipos de classe (o underline decide)

- **Utilitária, sem underline**, em `utilities.css`: global, sem contexto, empilhável. Ex.: `heading-style-h2`, `text-size-large`, `text-color-secondary`, `margin-bottom margin-medium`.
- **Custom, com underline**, em `site.css`: BEM `bloco__elemento--modificador` (`.course-card__title`, `.ic-why__card`). Cuida de layout, estrutura e o que é específico de um componente. Não renomeie BEM existente para o formato `pasta_elemento` do Client-First; classes novas seguem o BEM.

## Tipografia: nunca invente um tamanho

Todo `font-size` vem da escala semântica de `tokens.css`: pela classe utilitária no JSX ou pelo token `--heading-*` / `--text-size-*` no CSS. Nada de `clamp()`, `px` ou `rem` novos em `site.css`, e nada de usar direto os `--font-size-*` crus (eles só alimentam os tokens semânticos e os `h1` a `h6` base). Única exceção: um tamanho em `em` relativo ao pai, para um trecho inline de um título (ex.: `.featured-courses__link-subtitle` a `0.5em`).

| Papel | Classe utilitária | Token | Tamanho |
| --- | --- | --- | --- |
| `h1` de hero, título de faixa colorida de CTA | `heading-style-display` | `--heading-display` | 30 a 48px |
| Título de seção (`h2`) | `heading-style-h2` | `--heading-h2` | 28 a 40px |
| Título dentro de cartão grande (formulário, contato) | `heading-style-h3` | `--heading-h3` | 24 a 32px |
| Título de bloco, citação destacada | `heading-style-h4` | `--heading-h4` | 23px |
| Título de card | `heading-style-h5` | `--heading-h5` | 19px |
| Título pequeno | `heading-style-h6` | `--heading-h6` | 15px |
| Texto de apoio de seção (lead) | `text-size-large` | `--text-size-large` | 16px |
| Texto corrido | `text-size-regular` | `--text-size-regular` | 15px |
| Legenda, nota, dica | `text-size-small` | `--text-size-small` | 12px |
| Rótulo em caixa alta (ficha, metadado) | `text-style-label` / `text-size-tiny` | `--text-size-tiny` | 10px |

- `heading-style-*` já traz o visual de título (Courier Prime, bold, caixa alta, entrelinha curta): o título não precisa de regra de tipografia própria.
- `<Text type="large">` e `<Section lead>` já saem em `--text-size-large`; um lead escrito à mão usa o mesmo tamanho, nunca maior.
- Uma nota ao lado de título ("Não achou a sua? Chame no WhatsApp") é texto corrido (`text-size-regular`), não lead.
- Kicker de seção continua com `.section__eyebrow`. O respiro entre o fio do kicker e o título é do próprio kicker (`margin-bottom` de 12px): nunca coloque o kicker num contexto novo contando com o pai para dar esse espaço, e nunca escreva uma regra de contexto com `margin-bottom` para ele. Se o pai for uma coluna flex com `gap` (que já separa os filhos), acrescente esse pai à lista `:is(...) > .section__eyebrow` logo abaixo da regra do kicker em `site.css`, para o espaço não dobrar. Ao criar qualquer cabeçalho com kicker, confira no navegador que o fio não encosta no título.
- 48px (`--heading-display`) é o teto. Se pedirem um título "bem maior", use `--heading-display`; passar disso é abrir exceção à escala, e isso se confirma antes com quem pediu.
- Para conferir: `grep -n "font-size: " src/site.css | grep -v "var(--heading\|var(--text-size"` só deve listar os casos em `em`.

## Espaçamento

- Prefira `gap` no pai.
- Quando um elemento sozinho precisa de espaço, use o par Client-First: classe de direção + classe de tamanho (`margin-top margin-small`, `padding-bottom padding-large`).

| Classe de tamanho | Valor | Token no CSS |
| --- | --- | --- |
| `tiny` | 4px | `--spacing-1` |
| `xxsmall` | 8px | `--spacing-2` |
| `xsmall` | 16px | `--spacing-4` |
| `small` | 24px | `--spacing-6` |
| `medium` | 32px | `--spacing-8` |
| `large` | 48px | `--spacing-12` |
| `xlarge` | 64px | `calc(var(--spacing-8) * 2)` |
| `xxlarge` | 80px | `calc(var(--spacing-10) * 2)` |

Os tokens de CSS são **numéricos** (`--spacing-1`, `-2`, `-3`, `-4`, `-5`, `-6`, `-8`, `-10`, `-12`); não existe `--spacing-small` nem `--spacing-xsmall`. CSS custom usa `var(--spacing-*)`, nunca pixels soltos para margem e padding.

Larguras máximas utilitárias: `max-width-small` (28rem), `max-width-medium` (36rem), `max-width-large` (44rem).

## Cantos arredondados

Nada de canto reto em imagem, vídeo, card ou caixa com borda: o site inteiro é arredondado, com os tokens de `tokens.css`.

| Uso | Token | Valor |
| --- | --- | --- |
| Foto, vídeo, cartaz, card, moldura, painel com borda | `--radius-container` | 12px |
| Foto dentro de moldura, botão, ícone em caixa, imagem no corpo do post | `--radius-element` | 8px |
| Detalhe pequeno (selo, miniatura) | `--radius-inner` | 4px |
| Pílula, bolinha | `9999px` / `50%` | |

- A regra global `.course-hero img` arredonda só `<img>`. Mídia dentro de um invólucro (`<div>` com `<video>`, `<picture>`, foto com `overflow: hidden`) precisa de `border-radius` no invólucro, com `overflow: hidden`.
- Nunca um raio em `px` solto: sempre o token.
- Para conferir no navegador, rode na página `[...document.querySelectorAll('main img, main video, main .card')].filter(e => parseFloat(getComputedStyle(e).borderTopLeftRadius) === 0 && parseFloat(getComputedStyle(e.parentElement).borderTopLeftRadius) === 0)`: a lista tem que vir vazia.

## Cor e superfícies

O site é **dark fixo** (`color-scheme: dark`, independente do sistema).

| Uso | Token | Valor |
| --- | --- | --- |
| Fundo da página | `--color-background-body` | Marrom bem escuro, `#171310` (escolha: não trocar pelo Chumbo) |
| Card, fundo "muted" | `--color-background-card` / `--color-background-muted` | `#1d1813` |
| Superfície mais clara (contraste deliberado) | `--color-background-surface` | `#282219` |
| Texto principal | `--color-text-primary` | Bege da marca, `#fff4e0` |
| Texto secundário | `--color-text-secondary` | Bege com 28% do fundo |
| Laranja da marca (acento) | `--color-accent` | `#f67800` |
| Borda | `--color-border` / `--color-border-emphasized` | Bege a 10% / `#53443a` |
| Café (faixas de In Company) | `--color-corporate` | Café da marca, `#552a15` |

- Texto colorido via `text-color-primary` / `text-color-secondary` / `text-color-accent` (ou os tokens).
- Fundo de seção é a cor padrão da página; `section--muted` e `--color-background-surface` só para contraste deliberado.
- Cores de categoria de curso (`--color-category-*`), de professor (`--color-teacher-tone-*`) e da grade de horários (`--color-course-*`) têm uso próprio: não reaproveite como cor de interface genérica.
- O creme "papel" (`--surface-warm-*`, `#fff4e0`) é o light mode da Desenhe e fica **reservado** aos depoimentos e ao rodapé. Não use em blocos novos.
- Título é de uma cor só; não pinte uma palavra de laranja. **Exceção:** o `h1` das páginas de In Company destaca uma palavra-chave com `text-color-accent` (nas páginas de formato ela vem de `titleHighlight` em `src/data/inCompany.ts`).
- Toda cor sai da paleta da Central da Marca (`src/data/brand.ts`). As de interface são os tokens `--brand-*` de `tokens.css` (Bege, Café, Branco) ou misturas deles com `color-mix()`; nunca um tom "parecido" inventado. Exceção decidida: os fundos escuros são marrons (`#171310`, `#1d1813`, `#282219`), não o Chumbo. Uma cor nova vira token em `tokens.css` com um comentário de uso; nunca hex solto em `site.css`.
- Fora da paleta e aceitos de propósito: verde do WhatsApp (`#25d366`), vermelho de erro do livro de visitas (`#a33333`), cores de pincel do livro de visitas, branco e preto da Central da Marca, preto translúcido em sombras. Os selos (`Badge`, em `ui.css`) também saem da paleta: laranja do acento, texto principal e o âmbar `--color-category-infantil` no `warning`.

## Botões

Os botões de `/componentes` são a verdade absoluta: `Button` (`src/ui/Button.tsx`) com as variantes `primary`, `secondary`, `ghost`, `tint` e os tamanhos `sm`, `md`, `lg`. O `.btn` fixa `--color-accent` e `--color-on-accent` nos tokens da marca (`--color-accent-brand`, `--color-on-accent-brand`), então o laranja é o mesmo em qualquer página, inclusive nas de curso que trocam `--color-accent` pela cor da categoria. Não sobrescreva cor, tamanho ou fonte de `.btn` por página ou contexto; ajuste de layout (largura, margem) pode. **Única exceção:** dentro de `.course-page` o botão `primary` veste a cor da categoria do curso (`--category-color`), com o texto em Preto ou Branco da paleta (`--color-on-category-*` em `tokens.css`, escolhidos por contraste de 4,5:1). Vale também para o "Matricule-se" do header nessas páginas (`.site-header--course`); fora delas, tudo continua no laranja. Se um fundo não combinar com o primário, troque a variante (`secondary`, `ghost`), não a cor. Botão novo usa o componente, não uma classe própria. Texto de botão curto (até 3 palavras): o contexto vem do título, não do botão.

## Reaproveite antes de inventar

A página escondida `/componentes` (`src/pages/Componentes.tsx`, fora do menu, do sitemap e com `noindex`) mostra cores, tipografia, espaçamento e cada componente renderizado com dados reais. Consulte antes de criar algo e, ao criar um componente novo, acrescente um exemplo lá.

Antes de criar seção ou componente, procure um existente e adapte com props ou um override escopado:

- `Section` (kicker, título, lead, children): qualquer seção com título.
- `Timeline`: processos passo a passo ("Como funciona", "Como trabalhamos").
- `NoteGrid`, com notas `icon` dentro de `.coworking-highlights`: cards curtos de título + texto.
- `.course-grid` + `.course-card` (polaroids): lista de ofertas com foto. Nada de etiqueta sobre a foto: a categoria vai na linha acima do título, com uma bolinha na cor exata da categoria e o texto claro (vermelho e terracota não têm contraste como letra no fundo escuro).
- `BenefitCarousel`: vantagens de um curso, um card por vantagem (ilustração em cima, rótulo com bolinha na cor da categoria, título `h5`, texto e ação opcional no pé). Lado a lado no desktop; até 860px vira carrossel de lado com o próximo card espiando, como a parede de trabalhos. Em História da Arte, logo depois do resumo do curso (guia impresso, conversa com o professor, equipe de professores com link para `#professores`). Retrato de professor em círculo fecha no rosto com `scale: 1.6` e `transform-origin: 50% 0` (as fotos da equipe têm o rosto a um terço da altura). Só entra vantagem que a escola afirmou ou que já está no site.
- `GuideBooklet`: material impresso entregue ao aluno, mostrado como livro de capa dura (prop `src`), torto em repouso e reto no hover. A capa vem sempre do Figma, nunca redesenhada em CSS, e vira mockup com `scripts/book-mockup.py`: a base é o caderno 3D dos objetos de In Company, a frente se alarga até a capa 4:5, a capa entra em perspectiva com a luz do render e lombada e contracapa ficam no grafite da capa; depois `cwebp -q 85 -alpha_q 100 -resize 0 600`. A capa é geral, sem "Módulo": a de História da Arte é o primeiro slice do post carrossel aprovado (arquivo Projetos, página "[Curso] Para Além do Cânone" > Posts, seção "Apresentação do Curso", o último carrossel, `Frame 68`), sem o "Vagas limitadas" do canto (frase de campanha, apagada sobre o próprio grão do fundo), em `public/images/cursos/historia-da-arte/guia-livro.webp`.
- `.course-summary` (via `FactsSummary`): ficha de fatos em duas colunas sob um hero. Em In Company, `InCompanyFacts` (régua de dados curtos + linha de textos, com fios).
- `.course-deck`: primeira dobra colorida com baralho de fotos em leque. `.hero` com `hero__background`: primeira dobra com foto sangrando.
- `.course-deck__relics`: objetos recortados (PNG/WebP transparente) no lugar do baralho, como em História da Arte e In Company.
- `CourseGallery` (parede de polaroids com visor): aceita `videos` no mesmo índice de `images` (a imagem vira o cartaz). Na parede o vídeo toca mudo, em loop e só enquanto está à vista (`LoopVideo`, arquivo `-loop.mp4` leve e sem áudio); no visor abre o arquivo completo com som e controles nativos, sem moldura e na proporção dele. Vídeo novo: H.264 + AAC, `+faststart`, 720px de largura no completo e 540px sem áudio no loop, em `public/videos/`. Vídeo de iPhone vem em HLG (HDR): converter para SDR com tone mapping, senão fica lavado. Vídeo sem tag de cor (`ffprobe` mostra `color_space=unknown`, comum nos exports do playground) costuma ter sido gerado em BT.601, mas o navegador lê vídeo HD como BT.709 e as cores saem mais alaranjadas: converter com `scale=...:in_color_matrix=bt601:out_color_matrix=bt709` e marcar a saída com `-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv`. Conferir contra a capa PNG do export.
- Blog: `.blog-hero` (abertura do post: capa de ponta a ponta em menos da metade da altura da tela, por trás do header flutuante, com fade para a cor da página e o título subindo por cima do fade), `BlogCard` (o polaroid do `CourseCard`, mas sem etiqueta sobre a foto: embaixo da capa, a categoria em laranja seguida de um fio curto, data e leitura), `.blog-feature` (post em destaque na abertura de `/blog`), `.blog-filter` (pílulas de categoria acima da grade, contornadas e cheias de laranja quando escolhidas; no celular correm de lado), `.blog-byline` (assinatura embaixo do título; professor da escola entra com a foto num círculo fechado no rosto), `.blog-sheet` (ficha lateral do post: materiais, paleta, compartilhar; as amostras da paleta usam `PaintBlob`, um borrão de formato sorteado por semente, e no celular a ficha vem depois do texto), `.blog-turn` (bloco "Sua vez", que abre o quadro do livro de visitas com `openGuestbook`) e `.blog-course` (fecho na cor da categoria do curso, com ficha de rótulo e resposta e a capa num polaroid saindo pela borda). O corpo do post é HTML vindo do Markdown, estilizado por tag dentro de `.blog-article__body`: é o único lugar em que seletor de tag é aceito.
- Movimento de rolagem: a galeria do "Nosso espaço" (`useGalleryMotion` em `SpaceShowcaseSection.tsx`) é a referência. A foto entra uma vez ao chegar à tela como peça de mosaico (sobe de baixo, de distância e giro próprios, um pouco reduzida, e encaixa; as que chegam juntas entram em sequência; etiqueta e legenda vêm depois; nada de cortina com `clip-path`, que foi testada e recusada), as colunas fazem parallax leve só no desktop e a foto assenta de um zoom de 1.12 para 1. Regras: o HTML do build sai com tudo visível e só uma classe adicionada depois de montar (`is-armed`) esconde o que vai entrar; nada anima com "reduzir movimento"; parallax e zoom usam `translate` e `scale` (propriedades separadas de `transform`) para somar com o hover sem conflito; o cálculo de rolagem só roda enquanto a seção está à vista.
- Selo da exposição de fim de ano: `ExpoSeal` (SVG do Figma, disco escuro com borda laranja e a marca DSN; só o anel de texto gira, em Courier Prime de verdade num caminho circular, parado com "reduzir movimento"). Acompanha a exposição onde ela aparecer; o tamanho vem da largura que quem usa der.
- `FaqItem` dentro de `.coworking-faq`: FAQ. `.course-cta`: faixa colorida de fechamento.
- Colônia de Férias (`ColoniaDeFerias.tsx`, uma página por edição em `src/data/colonia.ts`): tem primeira dobra própria (`.colonia-hero`: pílula de data, texto e cartaz ou vídeo em loop, 50/50 no desktop), logo abaixo o "Resumo da colônia" com o `.course-summary` das páginas de curso, depois o arco de trabalhos das crianças (`WorksArc`, o mesmo da página Sobre, com `COLONIA_TRABALHOS`) e, dali para baixo, veste a roupa do Desenho Infantil (`.course-page--infantil`): `Timeline` de passos, `NoteGrid`, cards de pacote, `CourseGallery` com a atividade na margem das polaroids e `.course-cta--infantil`. Fora da primeira dobra, não crie classes `colonia-*`. Exceção: uma edição com `recorte` nos dados veste a campanha "sol de recorte" (Verão 2027, Figma Social Media, IDV 07): primeira dobra `.colonia-paper` em papel coral fotografado com retalhos cortados pelos cantos de cima (no celular, onde o header transparente cobre esses cantos, os retalhos saem pelas laterais, por cima só da margem da folha, para nada passar por trás da marca e do menu), texto numa folha de papel amarelo (`.colonia-paper__sheet`, café sobre amarelo, porque bege sobre coral não tem contraste para texto corrido), as semanas em tiras de papel laranja dentro da folha, logo abaixo do H1 (`.colonia-weeks`, datas em Unbounded só com algarismos), logo abaixo da dobra, `PaperTapes` (duas fitas de papel em loop, vermelha e amarela, cruzadas em X sobre a borda, com os sóis de giz da logo entre os itens; param com "reduzir movimento"; o papel coral da dobra é cortado na diagonal pela linha da fita vermelha, `--seam-*` em `.colonia-paper`, para a troca do coral para o escuro ficar sempre por baixo dela: mexeu na posição ou no giro da fita, atualize essas variáveis), e faixa final `.course-cta--recorte` em papel coral com o texto na folha amarela e, ao lado, o `PaperSun`: o sol de recorte do Figma em peças soltas (miolo e 28 raios, WebP transparentes em `public/images/colonia/recorte/sol/`, recortados da mesma foto), nascendo do canto de baixo à direita e cortado pelas bordas da faixa (no celular, embaixo da folha, mais largo que a tela). No hover os raios saem na própria direção e o miolo gira um pouco; parado com "reduzir movimento". As pontas cortadas pela foto ficam sempre sob a folha ou fora da faixa. As cores de papel são tokens `--color-recorte-*`, só desta página. Ao lado da folha, no lugar do cartaz em vídeo (que repetia o texto da folha), vai o `PaperSun`, nascendo por trás das fitas no canto de baixo à direita (`.colonia-paper__sun`, com o mesmo corte diagonal do papel, para o sol sumir sob a fita vermelha e nunca cair no fundo escuro; no celular, embaixo da folha, mais largo que a tela). Colônia como página de captação: toda mensagem de WhatsApp da página (CTAs, cards de pacote, header e botão flutuante) sai de `coloniaMessage` (`src/data/colonia.ts`), com a frase de abertura e os campos em branco (semana, período, idade) para a família responder de primeira; depois dos pacotes vem a reserva (`#reserva`, `.ic-contact` com `ColoniaReservaForm`), e antes da faixa final o FAQ (`.ic-faq` com `FaqItem`). As perguntas vivem em `faq` na edição (a de valores a página monta a partir de `packages`) e alimentam também o FAQPage do JSON-LD, ao lado de um `Event` por semana (`weeks`, com datas ISO) e da trilha: só para a edição indexada. No FAQ entra só o que a escola afirma; forma de pagamento, desconto, política de alergia e afins se confirmam antes com a escola. Nas fotos das turmas (galeria e arco), a criança pode aparecer, mas nunca com o rosto de frente; a legenda diz só o que se vê na foto, e o recorte é folgado, sem zoom num detalhe.

## Padrões de In Company (páginas de formato)

- Faixa de abertura e faixa final em `--color-corporate`; a abertura tem gradiente leve de café sob um quadriculado de blueprint (`.ic-page--formato .course-deck`).
- Objetos da primeira dobra vêm de `relics` em `src/data/inCompany.ts`, cada um com `scale` (altura relativa), `translucent` (vidro, acetato, acrílico) e `overlap` (aproxima do vizinho mantendo a fileira centralizada). No celular os objetos deslizam em loop.
- Objeto de vidro ou acrílico: deixe translúcida só a parte transparente editando a imagem, não com `mix-blend-mode` (multiply some no fundo escuro).
- Imagens de objeto: WebP com fundo transparente, 900px de altura (`cwebp -q 85 -alpha_q 100 -resize 0 900`), em `public/images/in-company/`.
- Ajuste de uma página só: cada página de formato tem a classe `ic-page--{slug}`.

## SEO

- `<Seo>` em toda página (title, description, canonical, og). Preview de link só em JPEG ou PNG (o WhatsApp não gera de `.webp`); In Company tem a imagem própria de cada página em `public/images/og/`, gerada por `scripts/og-in-company.py` com a mesma cena dos cards (`.ic-card-scene`: fundo café quadriculado e os objetos do serviço sobrepostos), sem título na imagem.
- Dados estruturados (JSON-LD) saem dos dados da tela, em `src/data/seo.ts`, injetados por `<JsonLd graph={[...]} />`: Service, FAQPage, Person e BreadcrumbList nas páginas de formato, ItemList e FAQPage no hub, organização local na home. O que está no JSON-LD tem que estar visível na página.
- O sitemap é gerado no fim do `npm run build` (`scripts/sitemap.mjs`), a partir das páginas pré-renderizadas: entra sozinho o que for indexável e fica de fora `noindex` e redirecionamento. Não existe mais `public/sitemap.xml` para editar à mão.
- URL de página de serviço leva o termo buscado; ao renomear uma que já está no ar, acrescentar a antiga em `LEGACY_REDIRECTS` (`src/routes.tsx`). O H1 de In Company é o termo buscado + o nome do serviço (`page.h1`), e a etiqueta do card é o termo (`typeLabel`).
- Imagem de primeira dobra: `loading="eager"` e `width`/`height` (CSS fixa a altura). Foto real leva `alt` descritivo com o termo buscado de forma natural; objeto decorativo fica com `alt=""`.

## Escrita

Nunca use travessão (—) nem meia-risca (–) como pontuação, em texto do site, comentário, commit ou qualquer coisa escrita no repo. Use vírgula, dois-pontos, ponto e vírgula, ponto ou parênteses. Só intervalos numéricos (`14h–16h`) podem manter a meia-risca.

## Antes de terminar

1. `npm run build` passa (roda `tsc -b` antes do build).
2. Nada de `font-size`, cor, espaçamento ou raio solto fora dos tokens, e nenhum canto reto em mídia ou card.
3. Conferir no navegador, desktop e celular, quando a mudança é visível.
