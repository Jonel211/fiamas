import { FaqItem, StepSlide, TestimonialItem } from '../types.ts';

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Antes tenía tres cuadernos con hojas manchadas y perdía fácil S/ 450 al mes en fiados que nadie recordaba. Con Fiamas envío el voucher con el logo de mi bodega por WhatsApp y mis vecinos pagan puntuales.',
    name: 'Doña Rosaura Méndez',
    businessName: 'Bodega Don Chema',
    location: 'San Juan de Lurigancho, Lima',
    rating: 5,
    recoveredAmount: '+S/ 480/mes recuperados',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 't2',
    quote:
      'Lo mejor es el límite de crédito y el ranking de scoring. Ahora sé qué vecinos tienen score alto para ampliarles el tope y la app me avisa cuando alguien se acerca a su límite antes de fiar de más.',
    name: 'Segundo Alvarado',
    businessName: 'Bodega & Minimarket San Martín',
    location: 'Trujillo, Perú',
    rating: 5,
    recoveredAmount: 'Cero clientes en mora',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 't3',
    quote:
      'Me daba pena cobrarle al vecino de enfrente. Con los recordatorios en tono respetuoso de Fiamas y el comprobante de pago por Yape o efectivo, todos ven el detalle exacto y nunca hay malentendidos.',
    name: 'Gladys Morales',
    businessName: 'Abarrotes La Confianza',
    location: 'Arequipa, Perú',
    rating: 5,
    recoveredAmount: '95% de cobro semanal',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq1',
    category: 'clientes',
    question: '¿Mis clientes necesitan tener instalada la aplicación Fiamas?',
    answer:
      'No es obligatorio. Puedes registrar fiados y enviarles su voucher visual o recordatorio directamente por WhatsApp sin que instalen nada. Además, si desean llevar su propio control, pueden descargar la App Fiamas Clientes en su celular, escanear el código QR de tu bodega y ver en tiempo real sus fiados, su límite disponible, su score de pagador (0 a 100) y sus comprobantes de pago.'
  },
  {
    id: 'faq2',
    category: 'general',
    question: '¿Qué sucede si se va la señal o me quedo sin internet en la bodega?',
    answer:
      'Fiamas Tendero cuenta con almacenamiento local (modo offline con SQLite) para que sigas registrando fiados y consultando saldos sin conexión. Además, con la función Premium de Sincronización en la nube puedes respaldar y sincronizar automáticamente toda tu información apenas recuperes señal.'
  },
  {
    id: 'faq3',
    category: 'clientes',
    question: '¿Cómo pagan los clientes su deuda y qué medios de pago soporta?',
    answer:
      'El cliente realiza el pago directamente en tu tienda usando Efectivo, Yape, Plin u otro medio que aceptes (como transferencia). Tú registras el abono parcial o total en Fiamas Tendero indicando el método de pago, el saldo se actualiza al instante y el cliente puede ver o compartir su comprobante de pago.'
  },
  {
    id: 'faq4',
    category: 'general',
    question: '¿Qué es el Score de Pagador y para qué sirve el Ranking?',
    answer:
      'Es un puntaje automático de 0 a 100 que mide qué tan puntual paga cada cliente: sube cuando cumple a tiempo y baja si presenta atrasos. Desde el Ranking de Scoring puedes ver el promedio de tu tienda, filtrar por categoría y reconocer a tu Top 3 de mejores pagadores.'
  },
  {
    id: 'faq5',
    category: 'clientes',
    question: '¿Cómo son los recordatorios de cobro por WhatsApp? ¿Son agresivos?',
    answer:
      'En absoluto. Fiamas te permite elegir entre 3 tonos según el caso: Respetuoso (cálido y cordial), Firme o Urgente. Incluso puedes enviar un voucher en imagen con el logo de tu tienda y el detalle exacto de los productos fiados para evitar malentendidos.'
  },
  {
    id: 'faq6',
    category: 'general',
    question: '¿Puedo administrar más de una tienda y descargar reportes?',
    answer:
      'Sí. Con tu cuenta de tendero puedes crear y administrar varias bodegas o sucursales desde "Mis Tiendas". En cada una verás gráficas de rendimiento (hoy, semana, mes o histórico) y podrás exportar 5 tipos de reportes en PDF: General, Fiados, Por Cobrar, Cobros y Productos Más Vendidos.'
  },
  {
    id: 'faq7',
    category: 'seguridad',
    question: '¿Fiamas emite boletas o facturas electrónicas ante la SUNAT?',
    answer:
      'No. Fiamas es una herramienta de control interno de fiados, inventario y cobranzas. Los vouchers, comprobantes de pago y reportes PDF generados en la app son de uso informativo y administrativo, y no reemplazan comprobantes de pago oficiales ante la SUNAT.'
  },
  {
    id: 'faq8',
    category: 'costos',
    question: '¿Qué incluye la versión gratuita y qué ofrece la función Premium?',
    answer:
      'Puedes descargar y usar Fiamas gratis para registrar clientes, inventario con escáner, fiados, abonos, límites de crédito, ranking de scoring, recordatorios por WhatsApp y reportes PDF. La sincronización automática de respaldo en la nube forma parte de la función Premium, que puedes activar contactando a nuestro equipo de soporte.'
  }
];

// ---------------------------------------------------------------------------
// Inicio: bloque introductorio con pasos (¿Qué es Fiamas?)
// ---------------------------------------------------------------------------
export const INTRO_STEPS: StepSlide[] = [
  {
    number: '01',
    title: '¿Qué es Fiamas y cómo funciona?',
    description:
      'Fiamas es el ecosistema móvil para bodegas y tiendas de barrio que reemplaza el cuaderno de fiados. Escaneas productos por unidad o peso, anotas el crédito en segundos y la app actualiza el saldo de cada cliente automáticamente.'
  },
  {
    number: '02',
    title: '¿Por qué dejar el cuaderno de papel?',
    description:
      'El papel se moja, se extravía y las sumas manuales generan errores. Con Fiamas cada fiado queda con fecha, hora y detalle de productos, evitando discusiones y pérdidas silenciosas cada mes.'
  },
  {
    number: '03',
    title: '¿Qué herramientas incluye para tu tienda?',
    description:
      'Vouchers PNG y cobros por WhatsApp en 3 tonos, límites de crédito y Ranking de Scoring (0 a 100), gestión multi-tienda, código QR propio, reportes PDF con gráficas y operación offline.'
  },
  {
    number: '04',
    title: '¿Cómo participan tus clientes?',
    description:
      'Reciben sus vouchers y recordatorios directo en WhatsApp sin instalar nada. Además, pueden descargar Fiamas Clientes en su celular, escanear el QR de tu bodega y ver en vivo sus fiados, límite, score y comprobantes.'
  }
];
