import type {CSSProperties} from 'react';
import {asset} from '../data';

/**
 * Sol de recorte da campanha da Colônia, montado peça por peça: o miolo e
 * cada raio são recortes separados da mesma foto de papel (WebP com fundo
 * transparente em `public/images/colonia/recorte/sol/`). Posição e largura
 * saem da foto original (1856 x 1604), em % do quadro; `dx`/`dy` é a direção
 * do raio a partir do centro do miolo, usada no hover para abrir o sol.
 *
 * Os raios das bordas esquerda, direita e de baixo vêm cortados pela foto:
 * quem usa deve deixar essas bordas sob outra peça ou fora da área visível.
 */
type Piece = { name: string; x: number; y: number; w: number; dx?: number; dy?: number };

const PIECES: Piece[] = [
  {name: 'raio-01', x: 0.81, y: 46.13, w: 29.15, dx: -0.947, dy: -0.322},
  {name: 'raio-02', x: 13.31, y: 42.08, w: 16.33, dx: -0.882, dy: -0.471},
  {name: 'raio-03', x: 7.54, y: 25.44, w: 26.78, dx: -0.758, dy: -0.652},
  {name: 'raio-04', x: 21.5, y: 15.59, w: 18.37, dx: -0.528, dy: -0.849},
  {name: 'raio-05', x: 33.78, y: 24.94, w: 7.49, dx: -0.357, dy: -0.934},
  {name: 'raio-06', x: 38.04, y: 15.27, w: 8.89, dx: -0.235, dy: -0.972},
  {name: 'raio-07', x: 47.31, y: 6.73, w: 6.68, dx: 0.026, dy: -1},
  {name: 'raio-08', x: 52.64, y: 6.48, w: 10.13, dx: 0.219, dy: -0.976},
  {name: 'raio-09', x: 56.95, y: 22.82, w: 10.45, dx: 0.388, dy: -0.922},
  {name: 'raio-10', x: 62.45, y: 15.52, w: 19.61, dx: 0.58, dy: -0.814},
  {name: 'raio-11', x: 69.34, y: 32.11, w: 10.78, dx: 0.716, dy: -0.698},
  {name: 'raio-12', x: 67.78, y: 30.3, w: 23.71, dx: 0.809, dy: -0.588},
  {name: 'raio-13', x: 69.72, y: 37.47, w: 24.84, dx: 0.883, dy: -0.47},
  {name: 'raio-14', x: 77.37, y: 47.44, w: 14.49, dx: 0.95, dy: -0.313},
  {name: 'raio-15', x: 71.88, y: 54.68, w: 28.13, dx: 0.987, dy: -0.158},
  {name: 'raio-16', x: 71.5, y: 67.83, w: 28.5, dx: 0.99, dy: 0.144},
  {name: 'raio-17', x: 69.34, y: 74.31, w: 25.27, dx: 0.918, dy: 0.396},
  {name: 'raio-18', x: 65.14, y: 81.67, w: 17.56, dx: 0.734, dy: 0.679},
  {name: 'raio-19', x: 62.93, y: 91.65, w: 6.95, dx: 0.521, dy: 0.854},
  {name: 'raio-20', x: 54.69, y: 90.52, w: 6.2, dx: 0.299, dy: 0.954},
  {name: 'raio-21', x: 46.66, y: 91.83, w: 5.55, dx: -0.024, dy: 1},
  {name: 'raio-22', x: 40.57, y: 90.9, w: 5.12, dx: -0.264, dy: 0.965},
  {name: 'raio-23', x: 35.83, y: 89.71, w: 6.63, dx: -0.404, dy: 0.915},
  {name: 'raio-24', x: 27.05, y: 89.28, w: 9.7, dx: -0.575, dy: 0.818},
  {name: 'raio-25', x: 18.53, y: 82.79, w: 16.16, dx: -0.722, dy: 0.692},
  {name: 'raio-26', x: 14.44, y: 82.23, w: 13.47, dx: -0.84, dy: 0.543},
  {name: 'raio-27', x: 10.4, y: 72.32, w: 19.23, dx: -0.944, dy: 0.33},
  {name: 'raio-28', x: 0, y: 65.09, w: 27.37, dx: -0.998, dy: 0.057},
  // O miolo por último, por cima da base dos raios, como na colagem.
  {name: 'miolo', x: 26.67, y: 40.15, w: 45.96},
];

const DIR = '/images/colonia/recorte/sol';

/** `eager` na primeira dobra; fora dela as peças carregam sob demanda. */
export function PaperSun({className = '', eager = false}: {className?: string; eager?: boolean}) {
  return (
    <div className={`paper-sun ${className}`.trim()} aria-hidden="true">
      {PIECES.map((p, i) => {
        const ray = p.dx !== undefined;
        const style = {
          left: `${p.x}%`,
          top: `${p.y}%`,
          width: `${p.w}%`,
          ...(ray && {
            '--dx': p.dx,
            '--dy': p.dy,
            // Giro alternado, para os raios não abrirem todos iguais.
            '--turn': i % 2 ? 1 : -1,
            '--i': i,
          }),
        } as CSSProperties;
        return (
          <img
            key={p.name}
            className={`paper-sun__piece${ray ? ' paper-sun__piece--ray' : ' paper-sun__piece--core'}`}
            src={asset(`${DIR}/${p.name}.webp`)}
            alt=""
            loading={eager ? 'eager' : 'lazy'}
            // Decorativo: na primeira dobra não disputa banda com o texto e o papel.
            fetchPriority="low"
            decoding="async"
            draggable={false}
            style={style}
          />
        );
      })}
    </div>
  );
}
