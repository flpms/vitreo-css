/**
 * Luz que acompanha o ponteiro.
 *
 * A luz atrás do vidro se desloca devagar na direção do mouse, como o sol
 * atravessando a janela quando a gente muda de lugar na nave. O deslocamento
 * máximo é --vt-light-drift; cada cor usa uma fração (DRIFT_DEPTH), e a
 * diferença entre elas dá profundidade.
 *
 * Para não distrair:
 *   - movimento curto e amortecido (cada quadro anda EASE do caminho que falta);
 *   - só mouse e caneta; no toque a luz fica parada;
 *   - com prefers-reduced-motion a luz volta ao lugar e não se mexe;
 *   - grids fora da tela não são atualizados;
 *   - o loop de animação para assim que tudo assenta.
 *
 * Um único listener e um único requestAnimationFrame servem todos os grids.
 * O contraste não muda: o validador mede cada vidro sobre cada cor da luz,
 * em qualquer posição.
 */

/** Fração de --vt-light-drift por cor. O amarelo, pequeno, parece mais perto e anda mais. */
export const DRIFT_DEPTH = Object.freeze({ red: 0.55, blue: 0.8, yellow: 1 });

/** Fração do caminho restante percorrida a cada quadro (amortecimento). */
const EASE = 0.06;
/** Abaixo disso a luz é considerada assentada. */
const SETTLE = 0.002;
/** Tipos de ponteiro que movem a luz. */
const DRIFT_POINTERS = Object.freeze({ mouse: true, pen: true });

const grids = new Set();
/** @type {WeakMap<HTMLElement, { x: number, y: number }>} */
const offsets = new WeakMap();
const pointer = { x: null, y: null };
let frame = 0;

const reducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');

const clamp = value => Math.max(-1, Math.min(1, value));

/** @param {DOMRect} rect */
const isVisible = rect => rect.bottom > 0 && rect.top < innerHeight;

/**
 * Posição do ponteiro em relação ao centro do grid, de -1 a 1 em cada eixo.
 * @param {DOMRect} rect
 */
const targetFor = rect => {
  if (pointer.x === null || reducedMotion?.matches) return { x: 0, y: 0 };
  return {
    x: clamp((pointer.x - (rect.left + rect.width / 2)) / (rect.width / 2)),
    y: clamp((pointer.y - (rect.top + rect.height / 2)) / (rect.height / 2)),
  };
};

/** @param {HTMLElement} grid @param {{ x: number, y: number }} offset */
const paint = (grid, { x, y }) => {
  grid.style.setProperty('--_lx', x.toFixed(4));
  grid.style.setProperty('--_ly', y.toFixed(4));
};

/** Aproxima um grid do alvo. @returns {boolean} true se ainda está andando */
const step = grid => {
  const rect = grid.getBoundingClientRect();
  if (!isVisible(rect)) return false;

  const target = targetFor(rect);
  const current = offsets.get(grid) ?? { x: 0, y: 0 };
  const dx = target.x - current.x;
  const dy = target.y - current.y;
  const settled = Math.abs(dx) < SETTLE && Math.abs(dy) < SETTLE;
  const ease = reducedMotion?.matches ? 1 : EASE;
  const next = settled ? target : { x: current.x + dx * ease, y: current.y + dy * ease };

  offsets.set(grid, next);
  paint(grid, next);
  return !settled;
};

const tick = () => {
  frame = 0;
  const moving = [...grids].map(step).some(Boolean);
  if (moving) schedule();
};

const schedule = () => {
  if (frame) return;
  frame = requestAnimationFrame(tick);
};

/** @param {PointerEvent} event */
const onPointerMove = event => {
  if (!DRIFT_POINTERS[event.pointerType]) return;
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  schedule();
};

/** Ponteiro saiu da janela: a luz volta ao centro. */
const onPointerLeave = () => {
  pointer.x = null;
  pointer.y = null;
  schedule();
};

const LISTENERS = Object.freeze([
  [globalThis, 'pointermove', onPointerMove],
  [globalThis, 'scroll', schedule],
  [globalThis.document?.documentElement, 'pointerleave', onPointerLeave],
  [reducedMotion, 'change', schedule],
]);

const listen = method =>
  LISTENERS.forEach(([target, type, handler]) => target?.[method](type, handler, { passive: true }));

/** Passa a mover a luz deste grid. @param {HTMLElement} grid */
export const startDrift = grid => {
  if (grids.has(grid)) return;
  if (!grids.size) listen('addEventListener');
  grids.add(grid);
  schedule();
};

/** Para de mover a luz deste grid e devolve a luz ao lugar. @param {HTMLElement} grid */
export const stopDrift = grid => {
  if (!grids.delete(grid)) return;
  offsets.delete(grid);
  grid.style.removeProperty('--_lx');
  grid.style.removeProperty('--_ly');
  if (grids.size) return;
  listen('removeEventListener');
  cancelAnimationFrame(frame);
  frame = 0;
};
