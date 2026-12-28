import type { Tone } from './features';

export interface SunatTask {
  code: string;
  title: string;
  text: string;
  // Ejemplo con datos ficticios
  example: { title: string; status: string; tone: Tone; rows: [label: string, value: string][] };
}

export const sunatTasks: SunatTask[] = [
  { code: 'CPE', title: 'Facturas y notas electrónicas', text: 'Emite desde la venta, mira si SUNAT la aceptó y descarga el PDF, el XML y la constancia.', example: { title: 'Factura F001-6096', status: 'Aceptada', tone: 'ok', rows: [['Subtotal', 'S/ 7,833.14'], ['IGV 18%', 'S/ 1,409.97'], ['Total', 'S/ 9,243.11']] } },
  { code: 'GRE', title: 'Guías de remisión', text: 'La guía sale de la entrega o del traslado, con los productos y direcciones que ya registraste.', example: { title: 'Guía T001-123', status: 'Aceptada', tone: 'ok', rows: [['Parte de', 'Sede Arequipa'], ['Llega a', 'Sede Lima'], ['Lleva', '3 productos']] } },
  { code: 'SIRE', title: 'Registro de ventas y compras', text: 'Arma el archivo del mes con tus comprobantes y compáralo con la propuesta de SUNAT.', example: { title: 'Ventas de diciembre', status: '2 por revisar', tone: 'warn', rows: [['En tu registro', '214'], ['En la propuesta', '212'], ['Coinciden', '212']] } },
  { code: 'SPOT', title: 'Detracciones', text: 'Si la factura pasa el monto mínimo, el sistema propone la detracción y la separa de lo que cobras.', example: { title: 'Factura F001-6101', status: 'Con detracción', tone: 'warn', rows: [['Total', 'S/ 2,360.00'], ['Detracción 12%', 'S/ 283.00'], ['Te paga el cliente', 'S/ 2,077.00']] } },
];
