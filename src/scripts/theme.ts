// Cambia entre tema claro y oscuro y recuerda la elección
const root = document.documentElement;
const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');

function updateLabels(): void {
  const label = root.dataset.theme === 'light' ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro';
  buttons.forEach((button) => {
    button.title = label;
    button.setAttribute('aria-label', label);
  });
}

buttons.forEach((button) =>
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', root.dataset.theme); } catch { /* navegación privada */ }
    updateLabels();
    // La esfera de puntos escucha este aviso para cambiar de color
    document.dispatchEvent(new CustomEvent('themechange'));
  }),
);
updateLabels();
