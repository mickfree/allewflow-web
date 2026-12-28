import type { Area } from './areas';

export type Tone = 'ok' | 'warn';
export interface IslandAlert { title: string; detail: string; when: string }

// Cada tarjeta elige una de estas formas de ilustrar la función
export type Visual =
  | { kind: 'rows'; rows: { label: string; value?: string; tone?: Tone; enabled?: boolean }[] }
  | { kind: 'island'; alerts: IslandAlert[] }
  | { kind: 'pills'; items: string[]; active: string }
  | { kind: 'lookup'; query: string; result: string; detail: string }
  | { kind: 'rates'; rates: { label: string; value: string }[] };

export interface Feature {
  title: string;
  text: string;
  area: Area['slug'];
  tones: [light: string, mid: string, dark: string];
  visual: Visual;
}

export const features: Feature[] = [
  { title: 'Isla dinámica', text: 'Buscador, avisos, aprobaciones y descargas a la mano, en cualquier pantalla.', area: 'operaciones', tones: ['#8792a6', '#363d4b', '#0f1218'], visual: { kind: 'island', alerts: [{ title: 'Compra por aprobar', detail: 'Pedido de Operaciones', when: '2 min' }, { title: 'Traslado recibido', detail: 'Sede Arequipa', when: '1 h' }, { title: 'Tu Excel está listo', detail: 'Ventas de diciembre', when: '3 h' }] } },
  { title: 'Aprobaciones', text: 'Define quién autoriza cada pedido y revisa lo que espera respuesta.', area: 'inventario', tones: ['#7d736b', '#332d29', '#0d0b0a'], visual: { kind: 'rows', rows: [{ label: 'Cable 2×1.5 mm', value: 'Aprobado', tone: 'ok' }, { label: 'Sensor PT100', value: 'Pendiente', tone: 'warn' }, { label: 'Papel A4', value: 'Aprobado', tone: 'ok' }] } },
  { title: 'Todas tus sedes', text: 'Cambia de sede sin salir del sistema ni repetir registros.', area: 'operaciones', tones: ['#000', '#000', '#000'], visual: { kind: 'pills', items: ['Lima', 'Arequipa', 'Cusco', 'Trujillo'], active: 'Arequipa' } },
  { title: 'Consulta de RUC', text: 'Trae los datos de una empresa al registrar un cliente o proveedor.', area: 'ventas', tones: ['#6f7f6a', '#2d372c', '#0c100b'], visual: { kind: 'lookup', query: '20990000001', result: 'Empresa de ejemplo S.A.C.', detail: 'Activo, habido' } },
  { title: 'Tipo de cambio', text: 'El valor de SUNAT se actualiza todos los días.', area: 'finanzas', tones: ['#4d6b80', '#1b2b38', '#070d12'], visual: { kind: 'rates', rates: [{ label: 'Compra', value: '3.74' }, { label: 'Venta', value: '3.79' }] } },
  { title: 'Roles y permisos', text: 'Cada persona ve solo lo que necesita para trabajar.', area: 'operaciones', tones: ['#a4705a', '#4a2c22', '#170c08'], visual: { kind: 'rows', rows: [{ label: 'Ver ventas', enabled: true }, { label: 'Aprobar compras', enabled: true }, { label: 'Ver contabilidad', enabled: false }] } },
  { title: 'Rendición de gastos', text: 'Registra entregas de dinero y revisa sus comprobantes.', area: 'finanzas', tones: ['#a0937d', '#433c30', '#14110c'], visual: { kind: 'rows', rows: [{ label: 'Entregado', value: 'S/ 500.00' }, { label: 'Rendido', value: 'S/ 355.00' }, { label: 'Por devolver', value: 'S/ 145.00' }] } },
];
