const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const setActive = (dots: NodeListOf<HTMLElement>, current: number) => dots.forEach((dot, index) => dot.toggleAttribute('data-active', index === current));

// Pista sin fin: cada tarjeta guarda su posición respecto a la activa (0 al centro, -1 a la izquierda, 1 a la derecha)
function createLoop(slides: HTMLElement[], property: string) {
  const total = slides.length;
  let current = 0;
  const goTo = (next: number): number => {
    current = (next + total) % total;
    slides.forEach((slide, index) => {
      const offset = ((index - current + total + total / 2) % total) - total / 2;
      // La tarjeta que pasa de un extremo al otro salta sin animarse
      slide.toggleAttribute('data-jump', Math.abs(offset - Number(slide.dataset.offset)) > total / 2);
      slide.dataset.offset = String(offset);
      slide.style.setProperty(property, String(offset));
      slide.inert = offset !== 0;
    });
    return current;
  };
  return { goTo, getCurrent: () => current };
}

// Avisa hacia qué lado se deslizó el dedo. El movimiento vertical sigue siendo scroll.
function onSwipe(track: HTMLElement, move: (direction: 1 | -1) => void): void {
  let start: PointerEvent | undefined;
  track.addEventListener('pointerdown', (event) => { start = event.pointerType === 'mouse' ? undefined : event; });
  track.addEventListener('pointercancel', () => { start = undefined; });
  track.addEventListener('pointerup', (event) => {
    if (!start) return;
    const x = event.clientX - start.clientX;
    const y = event.clientY - start.clientY;
    start = undefined;
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1);
  });
}

const getSide = (track: HTMLElement, x: number): 1 | -1 => (x < track.getBoundingClientRect().left + track.clientWidth / 2 ? -1 : 1);

// Capturas de la portada: un clic a la derecha o a la izquierda pasa a la siguiente o a la anterior
export function initHeroCarousel(): void {
  const track = document.querySelector<HTMLElement>('[data-hero-screens]');
  if (!track) return;
  const loop = createLoop([...track.querySelectorAll<HTMLElement>('[data-hero-slide]')], '--pos');
  const move = (direction: 1 | -1) => { loop.goTo(loop.getCurrent() + direction); };
  track.addEventListener('click', (event) => move(getSide(track, event.clientX)));
  track.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  });
  onSwipe(track, move);
}

// Carrusel de módulos: avanza solo, y se detiene al elegir una tarjeta
export function initCarousel(): void {
  const root = document.querySelector<HTMLElement>('[data-carousel]');
  if (!root) return;
  const track = root.querySelector<HTMLElement>('[data-carousel-track]')!;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-carousel-tab]')];
  const dots = root.querySelectorAll<HTMLElement>('[data-carousel-dot]');
  const pauseButton = root.querySelector<HTMLButtonElement>('[data-carousel-pause]')!;
  const loop = createLoop([...root.querySelectorAll<HTMLElement>('[data-carousel-slide]')], '--p');
  let playing = !reducedMotion.matches;

  function goTo(next: number): void {
    const current = loop.goTo(next);
    tabs.forEach((tab, index) => tab.setAttribute('aria-pressed', String(index === current)));
    const tab = tabs[current]!;
    const list = tab.parentElement!;
    list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
    setActive(dots, current);
  }

  function setPlaying(value: boolean): void {
    playing = value;
    pauseButton.toggleAttribute('data-paused', !value);
    pauseButton.setAttribute('aria-label', value ? 'Pausar' : 'Reproducir');
  }

  const move = (direction: 1 | -1) => { setPlaying(false); goTo(loop.getCurrent() + direction); };
  tabs.forEach((tab, index) => tab.addEventListener('click', () => { setPlaying(false); goTo(index); }));
  // Las tarjetas laterales están inertes: su clic llega a la pista y las trae al centro
  track.addEventListener('click', (event) => { if (event.target === track) move(getSide(track, event.clientX)); });
  onSwipe(track, move);
  pauseButton.addEventListener('click', () => setPlaying(!playing));
  setPlaying(playing);
  setInterval(() => { if (playing && !document.hidden && !track.matches(':hover, :focus-within')) goTo(loop.getCurrent() + 1); }, 5000);
}

// Fila de tarjetas de funciones: se desliza con el dedo o con las flechas
export function initSlider(): void {
  const root = document.querySelector<HTMLElement>('[data-slider]');
  if (!root) return;
  const track = root.querySelector<HTMLElement>('[data-slider-track]')!;
  const cards = track.querySelectorAll<HTMLElement>('li');
  const dots = root.querySelectorAll<HTMLElement>('[data-slider-dot]');
  const step = () => cards[1]!.offsetLeft - cards[0]!.offsetLeft;
  // En los extremos da la vuelta: del final al inicio y al revés
  const move = (direction: 1 | -1) => {
    const max = track.scrollWidth - track.clientWidth;
    const atEdge = direction === 1 ? track.scrollLeft >= max - 2 : track.scrollLeft <= 2;
    const left = atEdge ? (direction === 1 ? 0 : max) : track.scrollLeft + direction * step();
    track.scrollTo({ left, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  };

  root.querySelector('[data-slider-prev]')!.addEventListener('click', () => move(-1));
  root.querySelector('[data-slider-next]')!.addEventListener('click', () => move(1));
  track.addEventListener('scroll', () => {
    const max = track.scrollWidth - track.clientWidth;
    setActive(dots, max ? Math.round((track.scrollLeft / max) * (cards.length - 1)) : 0);
  }, { passive: true });
}

// Isla dinámica: se abre poco después de aparecer en pantalla y se cierra al salir
export function initIsland(): void {
  const island = document.querySelector<HTMLElement>('[data-island]');
  if (!island) return;
  let timer = 0;
  new IntersectionObserver(([entry]) => {
    clearTimeout(timer);
    if (entry!.isIntersecting) timer = window.setTimeout(() => island.toggleAttribute('data-open', true), 900);
    else island.removeAttribute('data-open');
  }, { threshold: 0.8 }).observe(island.parentElement!);
}
