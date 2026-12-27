import type { ImageMetadata } from 'astro';
import sales from '@/assets/screens/sales.webp';
import purchasing from '@/assets/screens/purchasing.webp';
import inventory from '@/assets/screens/inventory.webp';
import operations from '@/assets/screens/operations.webp';
import invoicing from '@/assets/screens/invoicing.webp';
import treasury from '@/assets/screens/treasury.webp';
import accounting from '@/assets/screens/accounting.webp';
import people from '@/assets/screens/people.webp';
import type { Area } from './areas';

export interface Module {
  name: string;
  title: string;
  text: string;
  area: Area['slug']; // página a la que lleva
  screen: ImageMetadata;
  tones: [light: string, mid: string, dark: string]; // fondo de la tarjeta
  action: { label: string; value: string; button: string };
  rows: [string, string][];
}

// Las cifras de las tarjetas flotantes son de ejemplo
export const modules: Module[] = [
  { name: 'Ventas', title: 'Vende con seguimiento', text: 'Sigue cada oportunidad desde la cotización hasta el cobro.', area: 'ventas', screen: sales, tones: ['#8a7f76', '#38322e', '#0d0b0a'], action: { label: 'Cotización', value: 'S/ 4,820.00', button: 'Marcar ganada' }, rows: [['Comercial Cayma', 'Enviada'], ['Inversiones Misti', 'Ganada']] },
  { name: 'Compras', title: 'Compra con aprobación', text: 'Cada pedido pasa por la persona que debe autorizarlo.', area: 'inventario', screen: purchasing, tones: ['#a88a5f', '#4c3d29', '#1a130b'], action: { label: 'Por aprobar', value: 'S/ 1,240.00', button: 'Aprobar' }, rows: [['Solicita', 'Operaciones'], ['Aprueba', 'Gerencia']] },
  { name: 'Inventario', title: 'Controla cada almacén', text: 'Revisa el stock real antes de comprometer una entrega.', area: 'inventario', screen: inventory, tones: ['#6f7f6a', '#2d372c', '#0c100b'], action: { label: 'Válvula de bola 1/2"', value: '200 und.', button: 'Trasladar' }, rows: [['Arequipa', '200'], ['Lima', '21']] },
  { name: 'Operaciones', title: 'Organiza el trabajo', text: 'Mira qué está planificado, qué espera y qué se ejecutó.', area: 'operaciones', screen: operations, tones: ['#5f7f93', '#213441', '#081016'], action: { label: 'Para hoy', value: '4 órdenes', button: 'Ver órdenes' }, rows: [['Planificadas', '5'], ['En espera', '2']] },
  { name: 'Facturación', title: 'Factura a tus clientes', text: 'Emite comprobantes y revisa si SUNAT los aceptó.', area: 'ventas', screen: invoicing, tones: ['#a4705a', '#4a2c22', '#170c08'], action: { label: 'F001-6096', value: 'S/ 9,243.11', button: 'Ver comprobante' }, rows: [['Subtotal', '7,833.14'], ['IGV', '1,409.97']] },
  { name: 'Tesorería', title: 'Cuida tu caja', text: 'Consulta saldos, cobros y pagos en una sola vista.', area: 'finanzas', screen: treasury, tones: ['#7b8795', '#2c343d', '#0c0f13'], action: { label: 'Esta semana', value: 'S/ 79,690', button: 'Ver cobros' }, rows: [['Por cobrar', 'S/ 3.3 M'], ['Por pagar', 'S/ 1.7 M']] },
  { name: 'Contabilidad', title: 'Cierra el mes con claridad', text: 'Usa libros y estados financieros con datos de tu operación.', area: 'finanzas', screen: accounting, tones: ['#8b7d8d', '#352c38', '#100c11'], action: { label: 'Diciembre', value: '214 asientos', button: 'Revisar' }, rows: [['Ventas', 'Listo'], ['Compras', 'En revisión']] },
  { name: 'Personal', title: 'Ordena a tu equipo', text: 'Reúne áreas, cargos, contratos y vacaciones.', area: 'operaciones', screen: people, tones: ['#a0937d', '#433c30', '#14110c'], action: { label: 'Colaboradores', value: '72 activos', button: 'Ver equipo' }, rows: [['Lima', '41'], ['Arequipa', '31']] },
];
