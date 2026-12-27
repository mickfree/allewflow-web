import type { ImageMetadata } from 'astro';
import sales from '@/assets/screens/sales.webp';
import invoicing from '@/assets/screens/invoicing.webp';
import inventory from '@/assets/screens/inventory.webp';
import purchasing from '@/assets/screens/purchasing.webp';
import operations from '@/assets/screens/operations.webp';
import people from '@/assets/screens/people.webp';
import treasury from '@/assets/screens/treasury.webp';
import accounting from '@/assets/screens/accounting.webp';

export interface Screen {
  image: ImageMetadata;
  alt: string;
}

export interface Area {
  slug: 'ventas' | 'inventario' | 'operaciones' | 'finanzas';
  name: string;
  summary: string; // línea del menú
  title: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  main: Screen;
  capabilities: { title: string; text: string }[];
  second: Screen & { title: string; text: string };
}

export const areas: Area[] = [
  {
    slug: 'ventas',
    name: 'Ventas y facturación',
    summary: 'De la cotización al comprobante.',
    title: 'Cotiza, vende y factura sin repetir datos',
    intro: 'Cada venta conserva su historia: qué ofreciste, qué aceptó el cliente y qué comprobante salió.',
    seoTitle: 'Sistema de ventas y facturación',
    seoDescription: 'Cotizaciones con versiones, seguimiento por asesor y comprobantes para SUNAT en un solo sistema.',
    main: { image: sales, alt: 'Lista de cotizaciones de venta en Allenflow, con cliente, asesor, total y estado' },
    capabilities: [
      { title: 'Cotiza equipos y servicios', text: 'Arma propuestas con productos, repuestos y servicios, y guarda cada versión.' },
      { title: 'Sigue cada oportunidad', text: 'Filtra por cliente, sede, asesor o estado para saber qué falta cerrar.' },
      { title: 'Pasa de la venta al trabajo', text: 'Una cotización ganada abre el expediente con el que se ejecuta el servicio.' },
      { title: 'Emite comprobantes', text: 'Facturas, boletas y notas electrónicas, con su estado ante SUNAT a la vista.' },
    ],
    second: { image: invoicing, alt: 'Comprobantes de venta en Allenflow, con su estado de aceptación', title: 'Sabe qué se facturó y qué aceptó SUNAT', text: 'Busca un comprobante por número o cliente y revisa su estado sin entrar a otro sistema.' },
  },
  {
    slug: 'inventario',
    name: 'Compras e inventario',
    summary: 'Lo que pides, lo que llega y lo que queda.',
    title: 'Compra lo necesario y conoce tu stock real',
    intro: 'Desde que alguien pide un material hasta que entra al almacén, todo queda registrado.',
    seoTitle: 'Sistema de compras e inventario',
    seoDescription: 'Requisiciones, órdenes de compra, almacenes, kardex y traslados entre sedes en un solo sistema.',
    main: { image: inventory, alt: 'Existencias por almacén en Allenflow, con cantidad física, reservada y disponible' },
    capabilities: [
      { title: 'Consulta cada almacén', text: 'Mira la cantidad física, la reservada y la disponible en cada sede.' },
      { title: 'Revisa el kardex', text: 'Cada entrada, salida y ajuste queda con su fecha y su origen.' },
      { title: 'Compara proveedores', text: 'Pide cotizaciones para varias requisiciones y compara las respuestas.' },
      { title: 'Traslada entre sedes', text: 'Mueve productos de un almacén a otro sin perderles el rastro.' },
    ],
    second: { image: purchasing, alt: 'Órdenes de compra en Allenflow, con proveedor, sede, importe y estado', title: 'Cada compra sabe de dónde viene', text: 'La orden de compra mantiene el vínculo con la requisición que la originó y con la sede que la recibe.' },
  },
  {
    slug: 'operaciones',
    name: 'Operaciones y personal',
    summary: 'Quién hace qué, dónde y para cuándo.',
    title: 'Organiza el trabajo de cada equipo',
    intro: 'Reúne las órdenes de servicio, sus responsables y su avance en una sola vista.',
    seoTitle: 'Sistema de operaciones y personal',
    seoDescription: 'Expedientes, órdenes de servicio, avance, colaboradores, contratos y vacaciones en un solo sistema.',
    main: { image: operations, alt: 'Órdenes de servicio en Allenflow, con área, responsable, fechas y avance' },
    capabilities: [
      { title: 'Divide el trabajo por áreas', text: 'Cada expediente reúne sus órdenes de servicio con responsable y fechas.' },
      { title: 'Distingue dónde se ejecuta', text: 'Separa lo que se hace en sede, donde el cliente o con un tercero.' },
      { title: 'Sigue el avance', text: 'Identifica lo planificado, lo que está en espera y lo ya ejecutado.' },
      { title: 'Reúne la información del equipo', text: 'Contratos, vacaciones, licencias y equipos asignados a cada persona.' },
    ],
    second: { image: people, alt: 'Lista de colaboradores en Allenflow, con sede, cargo y estado', title: 'Tu equipo, también en orden', text: 'Encuentra a cada colaborador por sede, área o cargo y revisa su ficha.' },
  },
  {
    slug: 'finanzas',
    name: 'Finanzas y contabilidad',
    summary: 'Tu caja, tus libros y tus impuestos.',
    title: 'Entiende tu caja y cierra con claridad',
    intro: 'Las ventas, compras y pagos llegan a contabilidad desde el documento que los originó.',
    seoTitle: 'Sistema de finanzas y contabilidad',
    seoDescription: 'Cobros, pagos, flujo de caja, libros contables, estados financieros y registros para SUNAT.',
    main: { image: treasury, alt: 'Flujo de caja proyectado en Allenflow, con ingresos y egresos por semana' },
    capabilities: [
      { title: 'Proyecta tu caja', text: 'Mira lo que esperas cobrar y pagar en las próximas ocho semanas.' },
      { title: 'Controla lo pendiente', text: 'Separa por antigüedad lo que te deben y lo que debes.' },
      { title: 'Contabiliza desde el origen', text: 'Ventas, compras, cobros y pagos generan sus asientos.' },
      { title: 'Prepara tus registros', text: 'Registros SIRE, libros electrónicos y liquidación mensual del 621.' },
    ],
    second: { image: accounting, alt: 'Estado de situación financiera en Allenflow, comparado con el año anterior', title: 'Estados financieros sin armarlos aparte', text: 'Consulta la situación financiera, los resultados y el flujo de efectivo según el plan contable peruano.' },
  },
];
