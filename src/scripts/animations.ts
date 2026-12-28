import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const root = document.documentElement;
const find = (selector: string) => document.querySelector<HTMLElement>(selector)!;
const findAll = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);

// Entrada de la portada: el titular por líneas y luego las capturas
function animateIntro(isMobile: boolean): void {
  // Si ya se mostró por demora, no la repite
  if (root.dataset.intro !== 'pending') return;
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from('[data-hero-line]', { yPercent: 115, duration: 1.1, stagger: 0.12 }, 0.1)
    .from('[data-hero-fade]', { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.55)
    .from('[data-hero-screens]', { opacity: 0, duration: 0.6, ease: 'none' }, 0.6)
    // Primero la del centro y luego las de los lados
    .from([0, -1, 1, -2, 2].map((offset) => find(`[data-hero-slide][data-offset='${offset}'] [data-hero-screen]`)), { y: isMobile ? 70 : 190, duration: 1.4, stagger: 0.1, clearProps: 'transform' }, 0.6);
  delete root.dataset.intro;
}

// Al bajar, las capturas laterales se enderezan
function animateHeroScreens(): void {
  // Píxeles de scroll hasta quedar rectas. Con un número menor se enderezan antes.
  const distance = 260;
  gsap.fromTo('[data-hero-screens]', { '--tilt': 1 }, { '--tilt': 0, ease: 'none', scrollTrigger: { start: 0, end: distance, scrub: 0.3 } });
}

function animateCards(isMobile: boolean): void {
  gsap.from('[data-carousel-track]', { y: isMobile ? 40 : 110, scale: isMobile ? 1 : 0.93, ease: 'none', scrollTrigger: { trigger: '[data-carousel-track]', start: 'top bottom', end: 'top 45%', scrub: 0.6 } });
  gsap.from('[data-feature-card]', { y: isMobile ? 40 : 90, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.09, clearProps: 'transform,opacity', scrollTrigger: { trigger: '[data-slider-track]', start: 'top 82%', once: true } });
  gsap.from('[data-team-icon]', { x: (index: number) => (2 - index) * 48, scale: 0.6, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '[data-team]', start: 'top 82%', once: true } });
}

// El fondo pasa de claro a oscuro mientras se baja
function animateBackground(isMobile: boolean): void {
  gsap.fromTo('[data-start]', { '--g': '46%' }, { '--g': '0%', ease: 'none', scrollTrigger: { trigger: '[data-start]', start: 'top 70%', end: 'bottom bottom', scrub: 0.3 } });
  if (!isMobile) gsap.from('[data-start-card]', { y: (index: number) => (index ? 170 : 90), ease: 'none', scrollTrigger: { trigger: '[data-start-card]', start: 'top bottom', end: 'top 35%', scrub: 0.6 } });
}

// Momento principal: el texto queda fijo y las capturas pasan a distinta velocidad
function pinPeruSection(section: HTMLElement): void {
  section.toggleAttribute('data-pinned', true);
  const height = () => find('[data-peru-stage]').offsetHeight;
  // [inicio, final] en alturas de pantalla. A mayor distancia, más rápida.
  const paths = [[0.55, -1.5], [0.95, -1], [1.2, -0.75], [1.5, -0.6], [2.05, -0.45], [2.3, 0.12]] as const;
  const timeline = gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger: section, start: 'top 80px', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true } });
  findAll('[data-peru-screen]').forEach((screen, index) => {
    const [from, to] = paths[index]!;
    timeline.fromTo(screen, { y: () => height() * from }, { y: () => height() * to }, 0);
  });
  timeline.fromTo('[data-peru-title]', { scale: 0.9 }, { scale: 1.12 }, 0);
}

function driftPeruScreens(section: HTMLElement): void {
  findAll('[data-peru-screen]').slice(0, 4).forEach((screen, index) =>
    gsap.fromTo(screen, { y: [50, 90, 70, 110][index] }, { y: [-50, -20, -60, -10][index], ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.4 } }));
}

export function initHomeAnimations(): void {
  gsap.matchMedia().add({ wide: '(min-width: 1181px)', mobile: '(max-width: 700px)', any: 'all', reduced: '(prefers-reduced-motion: reduce)' }, (context) => {
    const { wide = false, mobile = false, reduced = false } = context.conditions ?? {};
    if (reduced) return;
    const peru = find('[data-peru]');
    animateIntro(mobile);
    if (!mobile) animateHeroScreens();
    animateCards(mobile);
    animateBackground(mobile);
    if (wide) pinPeruSection(peru);
    else driftPeruScreens(peru);
    gsap.from('[data-sphere]', { scale: 0.72, ease: 'none', scrollTrigger: { trigger: '#demo', start: 'top bottom', end: 'center 55%', scrub: 0.6 } });
    return () => peru.removeAttribute('data-pinned');
  });
  // Recalcula las posiciones cuando cambia el alto de la página
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  document.querySelectorAll('[data-accordion]').forEach((item) => ['toggle', 'accordionend'].forEach((name) => item.addEventListener(name, () => ScrollTrigger.refresh())));
}
