// Menú del celular y desplegable de Módulos
const header = document.querySelector<HTMLElement>('[data-header]')!;
const mobileButton = header.querySelector<HTMLButtonElement>('[data-menu-button]')!;
const nav = header.querySelector<HTMLElement>('[data-nav]')!;
const modules = header.querySelector<HTMLElement>('[data-modules]')!;
const trigger = header.querySelector<HTMLButtonElement>('[data-modules-trigger]')!;
const panel = header.querySelector<HTMLElement>('[data-modules-panel]')!;
const previews = header.querySelectorAll<HTMLElement>('[data-area-preview]');
let closeTimer = 0;

function setMobileMenu(open: boolean): void {
  header.toggleAttribute('data-open', open);
  mobileButton.setAttribute('aria-expanded', String(open));
  mobileButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

function setModules(open: boolean): void {
  clearTimeout(closeTimer);
  modules.toggleAttribute('data-open', open);
  trigger.setAttribute('aria-expanded', String(open));
}

mobileButton.addEventListener('click', () => setMobileMenu(!header.hasAttribute('data-open')));
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { setMobileMenu(false); setModules(false); }));

// Con mouse se abre al pasar; el pequeño retraso evita cierres al cruzar el borde
[trigger, panel].forEach((element) => {
  element.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') setModules(true); });
  element.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') closeTimer = window.setTimeout(() => setModules(false), 180);
  });
});
// detail es 0 cuando se activa con teclado; con mouse ya está abierto al llegar
trigger.addEventListener('click', (event) => {
  const byMouse = event.detail > 0 && matchMedia('(hover: hover)').matches;
  setModules(byMouse || trigger.getAttribute('aria-expanded') !== 'true');
});
modules.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !modules.contains(event.relatedTarget as Node)) setModules(false);
});
document.addEventListener('pointerdown', (event) => { if (!header.contains(event.target as Node)) setModules(false); });
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (modules.hasAttribute('data-open')) { setModules(false); trigger.focus(); }
  if (header.hasAttribute('data-open')) { setMobileMenu(false); mobileButton.focus(); }
});

// Muestra la captura del área señalada
panel.querySelectorAll<HTMLElement>('[data-area]').forEach((link) => {
  const show = () => previews.forEach((preview) => { preview.toggleAttribute('data-active', preview.dataset.areaPreview === link.dataset.area); });
  link.addEventListener('pointerenter', show);
  link.addEventListener('focus', show);
});
