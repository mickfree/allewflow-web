const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const easing = 'cubic-bezier(.4, 0, .1, 1)';

// Preguntas: anima el alto al abrir y cerrar. Sin este script, <details> abre y cierra de golpe.
export function initAccordions(): void {
  document.querySelectorAll<HTMLDetailsElement>('[data-accordion]').forEach((item) => {
    const body = item.querySelector<HTMLElement>('[data-accordion-body]')!;
    const content = body.firstElementChild!;
    let animation: Animation | undefined;

    item.querySelector('summary')!.addEventListener('click', (event) => {
      if (reducedMotion.matches) return;
      event.preventDefault();
      const opening = !item.open || item.hasAttribute('data-closing');
      // Parte del alto actual, así un clic a mitad de camino no da un salto
      const from = item.open ? body.offsetHeight : 0;
      animation?.cancel();
      item.open = true;
      item.toggleAttribute('data-closing', !opening);
      const to = opening ? body.scrollHeight : 0;

      animation = body.animate({ height: [`${from}px`, `${to}px`] }, { duration: opening ? 600 : 450, easing, fill: 'forwards' });
      content.animate(
        opening ? { opacity: [0, 1], transform: ['translateY(-12px)', 'none'] } : { opacity: [1, 0] },
        { duration: opening ? 600 : 300, easing, fill: 'forwards' },
      );
      animation.onfinish = () => {
        if (!opening) item.open = false;
        item.removeAttribute('data-closing');
        // Vuelve al alto automático, para que se adapte si cambia el ancho
        [body, content].forEach((element) => element.getAnimations().forEach((running) => running.cancel()));
        item.dispatchEvent(new Event('accordionend'));
      };
    });
  });
}
