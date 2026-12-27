interface Point { x: number; y: number; z: number; weight: number }
const POINTS = 1700;
const SIZE = 1480;
const RADIUS = 700;

// Esfera de puntos que gira despacio y solo mientras se ve
export function initSphere(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-sphere]');
  const context = canvas?.getContext('2d');
  if (!canvas || !context) return;

  // Reparte los puntos de forma pareja (espiral áurea) con un poco de azar
  const points: Point[] = Array.from({ length: POINTS }, (_, index) => {
    const y = 1 - (2 * (index + 0.5)) / POINTS;
    const ring = Math.sqrt(1 - y * y);
    const angle = index * 2.39996 + Math.random() * 0.5;
    return { x: ring * Math.cos(angle), y: y + (Math.random() - 0.5) * 0.03, z: ring * Math.sin(angle), weight: Math.random() };
  });
  let angle = 0.4;
  let visible = false;
  let color = '';

  const readColor = () => { color = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim(); };
  function draw(): void {
    context!.clearRect(0, 0, SIZE, SIZE);
    context!.fillStyle = color;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    for (const { x, y, z, weight } of points) {
      const depth = x * sin + z * cos;
      context!.globalAlpha = (0.18 + 0.5 * weight) * (depth > 0 ? 1 : 0.5);
      context!.beginPath();
      context!.arc(SIZE / 2 + (x * cos - z * sin) * RADIUS, SIZE / 2 + y * RADIUS, 1.2 + weight * 2, 0, Math.PI * 2);
      context!.fill();
    }
  }
  function loop(): void {
    if (!visible) return;
    angle += 0.0012;
    draw();
    requestAnimationFrame(loop);
  }

  readColor();
  draw();
  document.addEventListener('themechange', () => { readColor(); draw(); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  new IntersectionObserver(([entry]) => {
    const wasVisible = visible;
    visible = entry!.isIntersecting;
    if (visible && !wasVisible) loop();
  }).observe(canvas);
}
