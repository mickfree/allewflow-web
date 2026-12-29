export type Theme = 'dark' | 'light';

export const site = {
  name: 'Allenflow',
  tagline: 'Un solo sistema ordena tu empresa',
  description:
    'ERP para empresas peruanas: ventas, compras, inventario, operaciones, finanzas y contabilidad en un solo sistema.',
  // Número con código de país y sin signos, por ejemplo 51999888777. Vacío: los botones bajan a la sección de demo.
  whatsapp: '',
  // Clave de Web3Forms para el formulario de demo. Es pública: solo permite enviar mensajes al correo con que se creó.
  web3formsKey: '234fc224-a4b0-4d8f-aea2-47c40fca728d',
  // Datos legales: salen en el pie y en /privacidad. Lo que esté vacío no se muestra.
  company: { legalName: '', ruc: '', address: '', email: '' },
  // Tema con el que se abre la web la primera vez
  defaultTheme: 'dark' as Theme,
};

// Enlaces directos del menú (Módulos es el desplegable y sale de areas.ts)
export const navLinks = [
  { label: 'Plataforma', href: '/#plataforma' },
  { label: 'Preguntas', href: '/#preguntas' },
];

// Páginas sin formulario de demo: sus botones llevan al de la portada
const pagesWithoutDemo = /^\/(privacidad|404)\b/;

// Abre WhatsApp si hay número; si no, lleva al formulario de demo
export function getDemoUrl(message = 'Hola, quiero solicitar una demo de Allenflow.', page = '/'): string {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : pagesWithoutDemo.test(page) ? '/#demo' : '#demo';
}
