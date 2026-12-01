import { BenefitItem, FaqItem, FeatureItem, StepSlide, TestimonialItem } from '../types.ts';

export const NOTEBOOK_PAINS = [
  {
    id: 'p1',
    title: 'Hojas rotas, borrosas o extraviadas',
    description:
      'El papel se moja, se deteriora y con el tiempo los apuntes a lápiz se vuelven ilegibles, perdiendo para siempre el registro de lo que te deben.'
  },
  {
    id: 'p2',
    title: 'Cuentas que no cuadran al fin de semana',
    description:
      'Calcular a mano fiados y abonos parciales toma horas al cierre de la jornada y provoca constantes errores involuntarios de suma.'
  },
  {
    id: 'p3',
    title: 'Incomodidad y discusiones al cobrar',
    description:
      'Cobrar de palabra genera momentos tensos con vecinos conocidos: "¡Doña Rosa, yo ya le había abonado!", sin comprobantes para demostrarlo.'
  },
  {
    id: 'p4',
    title: 'Cero límites de endeudamiento',
    description:
      'Sin alertas visibles, los clientes acumulan deudas superiores a lo que pueden pagar, afectando directamente la liquidez de tu tienda.'
  }
];

export const FIAMAS_ADVANTAGES = [
  {
    id: 'a1',
    title: 'Funciona sin internet y respalda en la nube',
    description:
      'Registra fiados y abonos aunque se corte el internet en tu bodega gracias al almacenamiento local, y activa la sincronización en la nube con el plan Premium.'
  },
  {
    id: 'a2',
    title: 'Cálculo de saldos automático al instante',
    description:
      'Cada fiado o abono en Efectivo, Yape o Plin actualiza el saldo deudor al segundo. Sabes con exactitud cuánto dinero tienes por cobrar en todo momento.'
  },
  {
    id: 'a3',
    title: 'Vouchers y recordatorios por WhatsApp en 3 tonos',
    description:
      'Envía vouchers en imagen con el logo de tu tienda o mensajes por WhatsApp eligiendo tono Respetuoso, Firme o Urgente. Cuentas claras mantienen clientes leales.'
  },
  {
    id: 'a4',
    title: 'Límites de crédito y Ranking de Scoring (0 a 100)',
    description:
      'Configura el tope de crédito para cada vecino y consulta su puntaje de pagador con podio Top 3 e historial de cumplimiento.'
  }
];

export const SOLUTION_PILLARS = [
  {
    id: 'sp1',
    icon: 'Smartphone',
    title: 'App Fiamas Tendero',
    tech: 'Flutter (Android & iOS)',
    description:
      'Diseñada para operar con rapidez en mostrador. Registra fiados con escáner de barras, controla varias tiendas, exporta reportes PDF y opera sin internet.',
    points: [
      'Registro veloz de fiados por unidad o peso (kg) y escáner de barras',
      'Vouchers PNG y recordatorios por WhatsApp en 3 tonos (Respetuoso, Firme, Urgente)',
      'Reportes financieros con gráficas exportables en PDF y modo Offline con SQLite'
    ]
  },
  {
    id: 'sp2',
    icon: 'Users',
    title: 'App Fiamas Clientes',
    tech: 'Android & iOS',
    description:
      'Para tus vecinos y clientes frecuentes. Se vinculan escaneando el QR de tu bodega y consultan en vivo sus fiados, límite disponible, score y boletas de pago.',
    points: [
      'Vinculación inmediata escaneando el código QR de cada tienda',
      'Consulta de saldo total, límite usado/disponible y score de pagador (0 a 100)',
      'Historial de pagos con comprobante visual descargable y notificaciones'
    ]
  },
  {
    id: 'sp3',
    icon: 'Server',
    title: 'Core Backend y Nube Segura',
    tech: 'Node.js + Express + PostgreSQL',
    description:
      'Infraestructura empresarial con contraseñas cifradas, verificación telefónica SMS (OTP), tokens JWT y base de datos relacional para resguardar cada movimiento.',
    points: [
      'Autenticación segura con verificación SMS y recuperación de contraseña',
      'Gestión multi-tienda y sincronización en la nube (Plan Premium)',
      'Historial inmutable de fiados, pagos y evolución de scoring'
    ]
  }
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'b1',
    icon: 'ShieldCheck',
    title: 'Recupera hasta el 98% de tus fiados',
    description:
      'Elimina las deudas perdidas u olvidadas entre hojas rotas o tachones ilegibles. Cada fiado queda registrado con fecha, hora y detalle de productos.',
    highlight: '+35% de liquidez mensual',
    metric: '98% tasa de cobro'
  },
  {
    id: 'b2',
    icon: 'SlidersHorizontal',
    title: 'Límites de crédito y Score de pagador',
    description:
      'Asigna a cada vecino un tope máximo de fiado y evalúa su puntualidad con un puntaje de 0 a 100 y ranking de mejores pagadores.',
    highlight: 'Cero sorpresas al fin de mes',
    metric: 'Score 0–100 en vivo'
  },
  {
    id: 'b3',
    icon: 'MessageCircleCheck',
    title: 'Cobranza por WhatsApp con voucher visual',
    description:
      'Genera un voucher con el logo de tu bodega y envíalo por WhatsApp eligiendo tono Respetuoso, Firme o Urgente con un solo toque.',
    highlight: 'Sin fricciones ni penas',
    metric: '3 tonos personalizables'
  },
  {
    id: 'b4',
    icon: 'CloudSync',
    title: 'Modo Offline + Sincronización Premium',
    description:
      'Opera sin internet con base de datos local en tu celular y activa la sincronización automática en la nube con el plan Premium para respaldar tus cuentas.',
    highlight: 'Operación continua',
    metric: '100% funcional offline'
  },
  {
    id: 'b5',
    icon: 'TrendingUp',
    title: 'Reportes financieros y exportación PDF',
    description:
      'Visualiza gráficas de fiados, cobros y productos más vendidos por día, semana, mes o histórico, y exporta 5 tipos de reportes en PDF.',
    highlight: 'Control total de tu negocio',
    metric: '5 reportes PDF listos'
  }
];

export const FEATURES: FeatureItem[] = [
  {
    id: 'f1',
    icon: 'Clock',
    title: 'Despacho con escáner y venta por peso',
    description:
      'Escanea códigos de barras con la cámara o selecciona productos por unidad o kilogramo para anotar el fiado en segundos.',
    tag: 'Agilidad en mostrador'
  },
  {
    id: 'f2',
    icon: 'Receipt',
    title: 'Vouchers PNG y cobranza por WhatsApp',
    description:
      'Comparte vouchers con el logo de tu tienda y elige entre recordatorio Respetuoso, Firme o Urgente directamente al WhatsApp del vecino.',
    tag: 'Transparencia'
  },
  {
    id: 'f3',
    icon: 'AlertCircle',
    title: 'Ranking de Scoring y límites por vecino',
    description:
      'Visualiza el puntaje de pago de 0 a 100 de cada cliente, su historial de scoring y el podio Top 3 de tus vecinos más puntuales.',
    tag: 'Gestión inteligente'
  },
  {
    id: 'f4',
    icon: 'History',
    title: 'Cobros múltiples en Efectivo, Yape y Plin',
    description:
      'Registra pagos parciales, totales o múltiples eligiendo Efectivo, Yape, Plin o referencia bancaria, con comprobante para el cliente.',
    tag: 'Flexibilidad'
  },
  {
    id: 'f5',
    icon: 'WifiOff',
    title: 'Modo sin internet (SQLite Offline)',
    description:
      '¿Se fue la señal en tu bodega? Sigue anotando fiados sin interrupciones en tu celular y sincroniza en la nube al activar el plan Premium.',
    tag: 'Confiable'
  },
  {
    id: 'f6',
    icon: 'FileSpreadsheet',
    title: 'Multi-tienda, QR propio y Reportes PDF',
    description:
      'Administra varias tiendas en una cuenta, imprime el código QR con tu logo para vincular clientes y exporta reportes PDF con gráficas.',
    tag: 'Plataforma completa'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Registra tu cuenta y tu bodega',
    description:
      'Ingresa tus datos (nombre, DNI de 8 dígitos, celular de 9 dígitos, nombre y dirección de tu tienda y RUC opcional) y valida con código SMS.',
    badge: 'Verificación SMS'
  },
  {
    number: '02',
    title: 'Arma tu inventario con categorías y escáner',
    description:
      'Crea categorías con colores e íconos, registra tus productos con foto, precio por unidad o por kilo (kg) y su código de barras.',
    badge: 'Unidad o peso'
  },
  {
    number: '03',
    title: 'Vincula vecinos con tu código QR',
    description:
      'Descarga o comparte el QR de tu bodega para que tus clientes se vinculen desde su app, o regístralos manualmente y asigna su límite de fiado.',
    badge: 'QR + Límite'
  },
  {
    number: '04',
    title: 'Anota fiados, cobra y exporta reportes PDF',
    description:
      'Despacha con el escáner, envía vouchers por WhatsApp en 3 tonos, registra cobros en Efectivo, Yape o Plin y descarga reportes PDF.',
    badge: 'Control total'
  }
];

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
