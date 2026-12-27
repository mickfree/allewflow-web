export interface FaqGroup {
  title: string;
  items: { title: string; text: string }[];
}

export const faqGroups: FaqGroup[] = [
  { title: 'Cómo empezar con Allenflow', items: [
    { title: 'Conversamos sobre tu empresa', text: 'Nos cuentas cómo trabajas hoy y qué áreas quieres ordenar primero.' },
    { title: 'Preparamos tu espacio', text: 'Cargamos los datos de tu RUC, tus sedes y el plan contable.' },
    { title: 'Tu equipo empieza a trabajar', text: 'Creas usuarios y roles, registras tus productos y stock inicial, y arrancas.' },
  ] },
  { title: 'Preguntas frecuentes', items: [
    { title: '¿Puedo manejar varias sedes?', text: 'Sí. Cada sede tiene su dirección, sus series de comprobantes y sus almacenes.' },
    { title: '¿Puedo limitar lo que ve cada persona?', text: 'Sí. Los permisos se asignan por rol y los flujos de aprobación se configuran aparte.' },
    { title: '¿Mis datos se mezclan con los de otras empresas?', text: 'No. Cada empresa tiene su propia instalación y su propia base de datos.' },
  ] },
  { title: 'Qué incluye cada módulo', items: [
    { title: 'Ventas y facturación', text: 'Cotizaciones, seguimiento y comprobantes.' },
    { title: 'Compras e inventario', text: 'Requisiciones, órdenes de compra, aprobaciones, almacenes y traslados.' },
    { title: 'Operaciones y personal', text: 'Expedientes, órdenes de servicio, colaboradores y contratos.' },
    { title: 'Finanzas y contabilidad', text: 'Caja, bancos, cobros, pagos, libros y estados financieros.' },
  ] },
];
