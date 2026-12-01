export type ProjectCategory = 'all' | 'local-business' | 'saas' | 'ux-mobile';

export interface ProjectCaseStudyHighlight {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  sectorLabel: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  featured?: boolean;
  businessImpact: string;
  description: string;
  roleSummary: string;
  roleAreas: string[];
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  pdfAssetUrl?: string;
  caseStudyHighlights: ProjectCaseStudyHighlight[];
  previewTheme: 'barberiapp' | 'casanavaja' | 'roomiematch' | 'studyapp' | 'plaza' | 'elzonda';
  accentHex: string;
}

export interface ApproachPillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface SkillGroup {
  area: string;
  summary: string;
  accentHex: string;
  items: string[];
}

export interface BusinessOutcome {
  title: string;
  description: string;
  appliedIn: string;
  accentHex: string;
}

export const PROFILE_INFO = {
  name: 'Camilo Marquez',
  headlineRole: 'Full-Stack Developer · Diseñador UX/UI · Análisis Funcional',
  location: 'Argentina',
  email: 'marquezcamilo1134@gmail.com',
  githubUrl: 'https://github.com/0kmi2004',
  portfolioRefUrl: 'https://0kmi2004.github.io/',
  education: [
    'Tecnicatura Superior en Desarrollo de Software — IFTS N°11 (Estudiante avanzado)',
    'Formación previa en Diseño y Comunicación Publicitaria',
    'Estudios especializados en Diseño UX/UI',
  ],
  languages: 'Inglés Avanzado (Nivel C1 / C2)',
  bioParagraphs: [
    'Soy estudiante avanzado de la Tecnicatura Superior en Desarrollo de Software en el IFTS N°11 y cuento con experiencia práctica diseñando, programando y desplegando aplicaciones web y móviles completas de punta a punta.',
    'A lo largo de mi trayectoria prioricé construir productos funcionales orientados a resolver problemas reales en comercios locales y plataformas digitales. Entre ellos destaco BarberiApp, una plataforma SaaS multi-tenant para barberías en producción con aislamiento de datos en MySQL, resolución dinámica de subdominios y sincronización en tiempo real mediante Server-Sent Events (SSE) con Node.js.',
    'Mi formación previa en Diseño y Comunicación Publicitaria junto con estudios en UX/UI me permite abordar cada sistema desde el negocio y la experiencia del usuario final hasta la modularidad del código y su despliegue. Además, utilizo con criterio herramientas modernas de IA para acelerar iteraciones, pruebas y documentación sin descuidar la arquitectura ni la seguridad.',
  ],
};

export const BUSINESS_OUTCOMES: BusinessOutcome[] = [
  {
    title: 'Reservas online 24/7 sin fricción',
    description:
      'Reemplazo de la coordinación manual por mensajes con flujos guiados donde el cliente elige servicio, profesional y horario disponible.',
    appliedIn: 'BarberiApp · Casa Navaja',
    accentHex: '#D97706',
  },
  {
    title: 'Captura de consultas y presupuestos',
    description:
      'Sitios comerciales estructurados para mostrar servicios, horarios y ubicación con formularios orientados a convertir visitas en pedidos concretos.',
    appliedIn: 'Taller Plaza Automotores · Vinería Malasia',
    accentHex: '#0284C7',
  },
  {
    title: 'Control operativo y gestión privada',
    description:
      'Paneles administrativos con autenticación segura y actualización de estados en tiempo real para ordenar la agenda diaria del negocio.',
    appliedIn: 'BarberiApp · Casa Navaja',
    accentHex: '#0D9488',
  },
  {
    title: 'Arquitectura lista para escalar locales',
    description:
      'Diseño multi-tenant con entornos independientes por sucursal o comercio, subdominios dinámicos e infraestructura productiva.',
    appliedIn: 'BarberiApp SaaS',
    accentHex: '#D94E1F',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'barberiapp',
    index: '01',
    title: 'BarberiApp',
    subtitle: 'Plataforma SaaS Multi-tenant para Barberías',
    sectorLabel: 'Negocios Locales & SaaS',
    category: 'saas',
    categoryLabel: 'SaaS Multi-tenant · Producción',
    featured: true,
    accentHex: '#D97706',
    businessImpact:
      'Digitaliza la operación completa de cada barbería en un entorno independiente con subdominio propio, eliminando el desorden de agenda y actualizando reservas en tiempo real.',
    description:
      'Plataforma web SaaS multi-tenant diseñada y desarrollada de punta a punta para la gestión integral de barberías. Permite a cada local operar con su propio entorno independiente para la reserva de turnos online por parte de los clientes y la administración en tiempo real de la agenda y el negocio.',
    roleSummary:
      'Análisis funcional y arquitectura de requerimientos multi-tenant, diseño UX/UI de la experiencia de usuario y panel de gestión, desarrollo full-stack de punta a punta, implementación de actualizaciones en tiempo real y despliegue en producción.',
    roleAreas: ['Arquitectura Multi-tenant', 'Diseño UX/UI', 'Desarrollo Full-Stack', 'Despliegue'],
    stack: [
      'JavaScript (ES6+)',
      'Node.js',
      'Express',
      'MySQL',
      'Multi-tenant',
      'Server-Sent Events (SSE)',
      'HTML/CSS',
      'Caddy Server',
      'Cloudflare',
    ],
    liveUrl: 'https://demo.barberiapp.ar/demo',
    liveLabel: 'Ver demo en vivo',
    caseStudyHighlights: [
      {
        label: 'Entorno aislado por barbería',
        detail: 'Resolución dinámica de subdominios y separación de datos por cliente en MySQL para operar múltiples locales desde una sola plataforma.',
      },
      {
        label: 'Agenda en tiempo real',
        detail: 'Sincronización instantánea de turnos y estados mediante Server-Sent Events (SSE) en Node.js sin recargar pantalla.',
      },
      {
        label: 'Despliegue productivo',
        detail: 'Configuración de servidor web con Caddy Server y capa de red/DNS con Cloudflare para operación continua.',
      },
    ],
    previewTheme: 'barberiapp',
  },
  {
    id: 'casanavaja',
    index: '02',
    title: 'Casa Navaja',
    subtitle: 'Barbería Artesanal & Reservas Online',
    sectorLabel: 'Comercio Local · Barbería',
    category: 'local-business',
    categoryLabel: 'Web Comercial & Admin · Firebase',
    accentHex: '#B45309',
    businessImpact:
      'Profesionaliza la presencia digital del local, exhibe cortes y barberos con claridad y centraliza la toma y administración de turnos desde un panel privado.',
    description:
      'Sitio web integral para barbería con sección principal, presentación de servicios, horarios, galería de cortes y perfiles de los barberos. Incluye un flujo de reserva de turnos online para clientes y un panel privado con autenticación por correo y contraseña para que el negocio administre las reservas y actualice su estado.',
    roleSummary:
      'Análisis funcional y definición de requerimientos del sistema, diseño UX/UI de la experiencia tanto para el cliente como para el panel de administración, desarrollo asistido con IA (Google AI Studio) e integración y despliegue del producto.',
    roleAreas: ['Análisis Funcional', 'Diseño UX/UI', 'Desarrollo Frontend', 'Panel Admin'],
    stack: ['TypeScript', 'Vite', 'Firebase Auth', 'Firebase DB', 'HTML/CSS', 'GitHub Pages'],
    liveUrl: 'https://0kmi2004.github.io/casaNavaja-page/',
    liveLabel: 'Visitar sitio',
    caseStudyHighlights: [
      {
        label: 'Autogestión de turnos',
        detail: 'Los clientes consultan servicios, eligen barbero y reservan horario online sin depender de mensajes manuales.',
      },
      {
        label: 'Panel privado para el negocio',
        detail: 'Acceso autenticado por correo y contraseña en Firebase para administrar reservas y actualizar estados.',
      },
    ],
    previewTheme: 'casanavaja',
  },
  {
    id: 'taller-plaza',
    index: '03',
    title: 'Taller Plaza Automotores',
    subtitle: 'Sitio Institucional, Servicios & Solicitud de Turnos',
    sectorLabel: 'Comercio Local · Taller Mecánico',
    category: 'local-business',
    categoryLabel: 'Web de Servicios · Conversión',
    accentHex: '#0284C7',
    businessImpact:
      'Ordena la oferta de mecánica automotriz y transforma visitas locales en solicitudes concretas de turnos y pedidos de presupuesto guardados en la nube.',
    description:
      'Sitio web institucional y comercial para taller mecánico automotriz con sección principal, presentación de la empresa, catálogo de servicios, horarios de atención y ubicación. Incluye un formulario interactivo orientado a la solicitud de turnos y pedidos de presupuesto por parte de los clientes.',
    roleSummary:
      'Relevamiento y análisis de requerimientos del negocio, diseño UX/UI orientado a la claridad de servicios y conversión de consultas, desarrollo asistido con IA (Google AI Studio) e implementación del flujo de contacto y despliegue.',
    roleAreas: ['Relevamiento Comercial', 'UX de Conversión', 'Desarrollo Web', 'Firebase'],
    stack: ['TypeScript', 'Vite', 'Firebase', 'HTML/CSS'],
    liveUrl: 'https://taller-plaza-automotores.ai.studio/',
    liveLabel: 'Visitar sitio',
    caseStudyHighlights: [
      {
        label: 'Claridad para el conductor',
        detail: 'Presentación directa de servicios mecánicos, horarios de atención y ubicación del taller.',
      },
      {
        label: 'Registro de presupuestos',
        detail: 'Formulario interactivo conectado a Firebase para persistir solicitudes de turnos y consultas técnicas.',
      },
    ],
    previewTheme: 'plaza',
  },
  {
    id: 'vineria-el-zonda',
    index: '04',
    title: 'Vinería Malasia',
    subtitle: 'Catálogo Comercial, Combos Promocionales & Pedidos',
    sectorLabel: 'Comercio Local · Vinería',
    category: 'local-business',
    categoryLabel: 'Catálogo Web · Comercio',
    accentHex: '#E11D48',
    businessImpact:
      'Facilita la exhibición digital de etiquetas y combos promocionales del comercio, acortando el camino entre el descubrimiento del producto y el pedido directo.',
    description:
      'Sitio web comercial para vinería con sección principal, presentación de la empresa, exhibición de catálogo de productos y combos promocionales, junto con una sección de contacto directo para consultas y pedidos.',
    roleSummary:
      'Análisis de requerimientos comerciales y organización del catálogo, diseño UX/UI enfocado en la presentación clara de productos y promociones, desarrollo asistido con IA (Google AI Studio) e integración y despliegue web.',
    roleAreas: ['Organización de Catálogo', 'Diseño UX/UI', 'Frontend Vite/TS', 'Despliegue'],
    stack: ['TypeScript', 'Vite', 'Firebase', 'HTML/CSS'],
    liveUrl: 'https://viner-a-el-zonda.ai.studio/',
    liveLabel: 'Visitar sitio',
    caseStudyHighlights: [
      {
        label: 'Exhibición enfocada en venta',
        detail: 'Organización visual pensada para destacar combos promocionales y facilitar pedidos rápidos.',
      },
      {
        label: 'Despliegue ágil y confiable',
        detail: 'Implementación rápida y mantenible sobre TypeScript, Vite y servicios Firebase.',
      },
    ],
    previewTheme: 'elzonda',
  },
  {
    id: 'roomiematch',
    index: '05',
    title: 'RoomieMatch',
    subtitle: 'App Móvil para Búsqueda de Compañero de Vivienda',
    sectorLabel: 'Producto Digital · Real Estate / Vivienda',
    category: 'ux-mobile',
    categoryLabel: 'UX Research & Prototipo Funcional',
    featured: true,
    accentHex: '#EA580C',
    businessImpact:
      'Valida mediante investigación real con usuarios en Argentina un flujo confiable de compatibilidad, filtros por zona y acuerdos previos de convivencia para reducir el riesgo al compartir vivienda.',
    description:
      'Diseño de producto y prototipo interactivo de una aplicación móvil orientada a facilitar la búsqueda y compatibilidad entre personas que buscan compartir vivienda. El proyecto abarca desde la investigación inicial de necesidades y hábitos de convivencia hasta el flujo completo de exploración, filtrado y contacto entre perfiles.',
    roleSummary:
      'Investigación de usuarios (UX Research), definición de arquitectura de información y flujos de navegación, diseño de experiencia e interfaz de usuario (UX/UI Design) y construcción del prototipo interactivo en Figma.',
    roleAreas: ['UX Research', 'Arquitectura de Información', 'Design System', 'Prototipado Figma'],
    stack: ['Figma', 'UX Research', 'Card Sorting', 'Wireframing', 'Material Design 3', 'Atomic Design'],
    pdfAssetUrl: '/assets/aistudio/UI_257aa0ed.pdf',
    caseStudyHighlights: [
      {
        label: 'Investigación y Benchmarking',
        detail: 'Relevamiento en medios y redes en Argentina, cuadro comparativo frente a Badi, Roomgo y Pisocompartido, encuestas, entrevistas y focus group.',
      },
      {
        label: 'Arquitectura y Validación',
        detail: 'Card sorting de 20 tarjetas, dendrograma, matriz de similitud, mapa del sitio y pruebas de usabilidad con métricas de eficacia.',
      },
      {
        label: 'UI Kit Material Design 3',
        detail: 'Sistema de grillas de 4 columnas (16dp), componentes Atomic Design y mockups completos en Figma.',
      },
    ],
    previewTheme: 'roomiematch',
  },
  {
    id: 'studyapp',
    index: '06',
    title: 'StudyApp',
    subtitle: 'Aplicación Móvil Híbrida para Organización de Estudio',
    sectorLabel: 'Producto Móvil · EdTech',
    category: 'ux-mobile',
    categoryLabel: 'Mobile Híbrida · Android APK',
    featured: true,
    accentHex: '#0D9488',
    businessImpact:
      'Centraliza salas académicas, materiales de consulta y comunicación en tiempo real en una app Android lista para instalar, evitando la dispersión entre múltiples herramientas.',
    description:
      'Aplicación móvil híbrida diseñada y desarrollada para organizar salas y recursos de estudio colaborativo. Permite gestionar espacios de trabajo académico, autenticar usuarios de forma segura, comunicarse mediante chat en tiempo real y centralizar materiales de consulta en una experiencia móvil multiplataforma compilada para Android.',
    roleSummary:
      'Análisis funcional y definición de flujos de usuario, diseño de interfaz y experiencia móvil (UX/UI), desarrollo frontend híbrido con Angular e Ionic, integración de servicios de autenticación y datos en la nube, y compilación del paquete APK para Android.',
    roleAreas: ['Flujos Funcionales', 'UX/UI Mobile', 'Desarrollo Angular/Ionic', 'Build Android APK'],
    stack: ['TypeScript', 'Angular', 'Ionic', 'AWS Cognito', 'Firebase', 'APIs REST', 'Android APK'],
    caseStudyHighlights: [
      {
        label: 'Espacios colaborativos',
        detail: 'Gestión de salas de estudio, recursos compartidos y chat en tiempo real consumiendo APIs REST.',
      },
      {
        label: 'Identidad y compilación nativa',
        detail: 'Autenticación con AWS Cognito, respaldo en Firebase y empaquetado APK funcional para Android.',
      },
    ],
    previewTheme: 'studyapp',
  },
];

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    index: '01',
    title: 'Diagnóstico del Negocio y Requerimientos',
    subtitle: 'Entender la operación real antes de programar',
    description:
      'Analizo cómo atiende, vende o coordina turnos cada comercio o producto hoy. Defino reglas de negocio, roles y flujos clave para que la solución resuelva cuellos de botella concretos.',
    deliverables: [
      'Relevamiento funcional de procesos y usuarios',
      'Modelado de datos y aislamiento multi-tenant',
      'Definición de flujos cliente y backoffice administrativo',
    ],
  },
  {
    index: '02',
    title: 'Diseño UX/UI Orientado a Conversión y Uso',
    subtitle: 'Claridad para el cliente final y el equipo operativo',
    description:
      'Aplico mi base en Diseño y Comunicación Publicitaria junto con metodología UX/UI para crear interfaces intuitivas que guían al cliente hacia la reserva, consulta o compra sin confusión.',
    deliverables: [
      'UX Research, Benchmarking y User Flows',
      'Arquitectura de información y wireframing',
      'Sistemas de diseño consistentes en Figma',
    ],
  },
  {
    index: '03',
    title: 'Ingeniería Full-Stack y Puesta en Producción',
    subtitle: 'Sistemas reales, estables y listos para operar',
    description:
      'Construyo e integro el producto completo con foco en mantenibilidad, sincronización en tiempo real y despliegue real, apoyándome con criterio técnico en herramientas de IA para acelerar entregas.',
    deliverables: [
      'Backend Node.js/Express, MySQL y Server-Sent Events',
      'Frontend con TypeScript, Angular, Ionic y Vite',
      'Despliegue con Caddy, Cloudflare, Firebase y GitHub Pages',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    area: 'Frontend & Aplicaciones Móviles',
    summary: 'Interfaces orientadas a legibilidad, conversión y uso diario en web y Android.',
    accentHex: '#D94E1F',
    items: ['TypeScript', 'JavaScript (ES6+)', 'Angular', 'Ionic (Android APK)', 'Vite', 'HTML5 & CSS3'],
  },
  {
    area: 'Backend, Datos & Arquitectura',
    summary: 'Sistemas con persistencia segura, aislamiento multi-tenant y tiempo real.',
    accentHex: '#0D9488',
    items: [
      'Node.js',
      'Express',
      'MySQL',
      'Arquitectura Multi-tenant',
      'Server-Sent Events (SSE)',
      'APIs REST',
      'Firebase (Auth & DB)',
      'AWS Cognito',
    ],
  },
  {
    area: 'UX/UI, Producto & Comunicación',
    summary: 'Investigación de necesidades, arquitectura funcional y diseño centrado en el usuario.',
    accentHex: '#D97706',
    items: [
      'Análisis Funcional y Requerimientos',
      'UX Research & Benchmarking',
      'Card Sorting & User Flows',
      'Wireframing & Prototipado en Figma',
      'Atomic Design & Material Design 3',
      'Diseño y Comunicación Publicitaria',
    ],
  },
  {
    area: 'Infraestructura, Despliegue & Idioma',
    summary: 'Puesta en producción autónoma, DNS/SSL y comunicación técnica bilingüe.',
    accentHex: '#0284C7',
    items: [
      'Caddy Server',
      'Cloudflare',
      'GitHub Pages',
      'Compilación APK Android',
      'Desarrollo asistido con IA (Google AI Studio)',
      'Inglés Avanzado (C1 / C2)',
    ],
  },
];
