const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const setActive = (dots: NodeListOf<HTMLElement>, current: number) => dots.forEach((dot, index) => dot.toggleAttribute('data-active', index === current));

// Carrusel de módulos: avanza solo, y se detiene al elegir una pestaña
export function initCarousel(): void {
  const root = document.querySelector<HTMLElement>('[data-carousel]');
  if (!root) return;
  const track = root.querySelector<HTMLElement>('[data-carousel-track]')!;
  const slides = [...root.querySelectorAll<HTMLElement>('[data-carousel-slide]')];
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-carousel-tab]')];
  const dots = root.querySelectorAll<HTMLElement>('[data-carousel-dot]');
  const pauseButton = root.querySelector<HTMLButtonElement>('[data-carousel-pause]')!;
  const total = slides.length;
  let current = 0;
  let playing = !reducedMotion.matches;

  function goTo(next: number): void {
    current = (next + total) % total;
    slides.forEach((slide, index) => {
      const offset = ((index - current + total + total / 2) % total) - total / 2;
      // La tarjeta que pasa de un extremo al otro salta sin animarse
      slide.toggleAttribute('data-jump', Math.abs(offset - Number(slide.dataset.offset)) > total / 2);
      slide.dataset.offset = String(offset);
      slide.style.setProperty('--p', String(offset));
      slide.inert = offset !== 0;
    });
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

  tabs.forEach((tab, index) => tab.addEventListener('click', () => { setPlaying(false); goTo(index); }));
  pauseButton.addEventListener('click', () => setPlaying(!playing));
  setPlaying(playing);
  setInterval(() => { if (playing && !document.hidden && !track.matches(':hover, :focus-within')) goTo(current + 1); }, 5000);
}

// Fila de tarjetas de funciones: se desliza con el dedo o con las flechas
export function initSlider(): void {
  const root = document.querySelector<HTMLElement>('[data-slider]');
  if (!root) return;
  const track = root.querySelector<HTMLElement>('[data-slider-track]')!;
  const cards = track.querySelectorAll<HTMLElement>('li');
  const dots = root.querySelectorAll<HTMLElement>('[data-slider-dot]');
  const step = () => cards[1]!.offsetLeft - cards[0]!.offsetLeft;
  const move = (direction: 1 | -1) => track.scrollBy({ left: direction * step(), behavior: reducedMotion.matches ? 'auto' : 'smooth' });

  root.querySelector('[data-slider-prev]')!.addEventListener('click', () => move(-1));
  root.querySelector('[data-slider-next]')!.addEventListener('click', () => move(1));
  track.addEventListener('scroll', () => {
    const max = track.scrollWidth - track.clientWidth;
    setActive(dots, max ? Math.round((track.scrollLeft / max) * (cards.length - 1)) : 0);
  }, { passive: true });
}
