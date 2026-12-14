/**
 * Datos del CV.
 *
 * Fuente factual única: `docs/02_CV_BASE_COMUN.md` (versión 1.0, corte 10-dic-2026).
 * Todo lo que se muestra en el sitio sale de este archivo; para actualizar el
 * contenido basta editar aquí, sin tocar la presentación.
 *
 * Reglas aplicadas:
 * - No se asignan años, tecnologías, roles ni resultados a un proyecto si la
 *   fuente no los documenta.
 * - `area` solo se rellena cuando el nombre del proyecto indica su dominio de
 *   forma directa (o el nombre y la trayectoria publicada coinciden).
 */

export const identity = {
  name: 'Jaime Santana',
  role: 'Ingeniero de sistemas y desarrollador de software',
  formation: 'Ingeniería en Sistemas Computacionales e Informáticos',
  location: 'Ambato, Ecuador',
  /** Coordenadas aproximadas de la ciudad (dato geográfico público, no una dirección). */
  coordinates: '1°15′ S · 78°37′ O',
  email: 'sistemas@santana.ec',
  tagline: 'Sistemas web a medida para el territorio, el turismo y los procesos.',
  lede: 'Soy ingeniero en Sistemas Computacionales e Informáticos. Desarrollo plataformas web full stack, herramientas geoespaciales y experiencias gamificadas, con foco en la optimización de procesos y la calidad del software.',
};

export const profile = {
  paragraphs: [
    'Mi recorrido une dos mundos: el turismo y los sistemas. Me formé como bachiller técnico en turismo con especialización comercial turística y, antes de terminar la ingeniería, cursé dos años de estudios de ecoturismo en la Universidad Ecológica Amazónica, en Puyo.',
    'En 2009 trabajé como técnico de sistemas en la Cámara de Turismo de Pastaza, con soporte, mantenimiento del sitio web y difusión de información turística. Ese mismo año inicié la Ingeniería en Sistemas Computacionales e Informáticos en la FISEI de la Universidad Técnica de Ambato. Durante la carrera, entre 2013 y 2017, desarrollé el GeoPortal del Gobierno Provincial de Tungurahua, un portal provincial de recursos naturales con servicios cartográficos.',
    'A lo largo del recorrido he colaborado en plataformas turísticas de Tungurahua, Pastaza y Morona Santiago y en sistemas a medida para distintas organizaciones. Entre 2018 y 2019 fui ayudante de investigación en ESPE – CEDIA: coordiné a los integrantes del equipo de desarrollo y trabajé en comunicación por WebSockets para teleoperación y en un sistema de tratamiento y visualización de datos turísticos de la zona 3 de Ecuador.',
    'Me interesa que el software sirva: optimizar procesos, cuidar la calidad, aprender de forma continua y construir herramientas útiles.',
  ],
  specialties: {
    title: 'Especialidades',
    items: [
      { icon: 'code', text: 'Soluciones web personalizadas para los procesos de una organización.' },
      { icon: 'map', text: 'Sistemas de información geográfica en la web y gestión de información espacial.' },
      { icon: 'compass', text: 'Soluciones para el turismo y los inventarios turísticos.' },
      { icon: 'trophy', text: 'Diseño de experiencias gamificadas.' },
      { icon: 'phone', text: 'Páginas web, presencia digital y aplicaciones móviles híbridas.' },
    ],
  },
};

/** Síntesis visual de la evolución. Solo usa periodos documentados. */
export const milestones = [
  { year: '2002', label: 'Formación en turismo' },
  { year: '2009', label: 'Sistemas e ingeniería' },
  { year: '2013', label: 'GeoPortal y cartografía web' },
  { year: '2018', label: 'Investigación y datos' },
];

export interface Entry {
  period: string;
  title: string;
  org: string;
  activities?: string[];
  note?: string;
}

export const experience = {
  title: 'Experiencia',
  entries: [
    {
      period: '2018 – 2019',
      title: 'Ayudante de investigación',
      org: 'ESPE – CEDIA',
      activities: [
        'Comunicación mediante WebSockets para teleoperación.',
        'Sistema de tratamiento y visualización de datos turísticos de la zona 3 de Ecuador.',
        'Coordinación de los integrantes del equipo de desarrollo.',
      ],
    },
    {
      period: '2013 – 2017',
      title: 'Desarrollador GeoPortal',
      org: 'Honorable Gobierno Provincial de Tungurahua',
      activities: [
        'Portal provincial de recursos naturales.',
        'Configuración de servicios cartográficos WMS y WFS.',
        'Sistema asociado al monitoreo hidrometeorológico.',
      ],
    },
    {
      period: '2009',
      title: 'Técnico de sistemas',
      org: 'Cámara de Turismo de Pastaza',
      activities: ['Soporte y mantenimiento del sitio web.', 'Difusión de información turística.'],
    },
    {
      period: 'Sin fechas publicadas',
      title: 'Plataformas turísticas y sistemas a medida',
      org: 'Distintas organizaciones',
      activities: [
        'Colaboración en plataformas turísticas de Tungurahua, Pastaza y Morona Santiago.',
        'Sistemas a medida para distintas organizaciones.',
      ],
      note: 'La información publicada no detalla cargos ni periodos para estas colaboraciones.',
    },
  ] satisfies Entry[],
  /** La fuente no documenta cargos posteriores a 2019. */
  note: 'La experiencia publicada llega hasta 2019. No se muestran periodos posteriores porque no constan en la fuente de información.',
};

export const education = {
  title: 'Formación',
  entries: [
    {
      period: '2009 – 2017',
      title: 'Ingeniería en Sistemas Computacionales e Informáticos',
      org: 'FISEI, Universidad Técnica de Ambato',
    },
    {
      period: '2002 – 2007',
      title: 'Bachillerato técnico en turismo con especialización comercial turística',
      org: 'Colegio Técnico Provincia de Pastaza',
    },
    {
      period: 'Fechas no publicadas',
      title: 'Estudios de ecoturismo (dos años)',
      org: 'Universidad Ecológica Amazónica, Puyo',
      note: 'Previos a la culminación de la ingeniería. No consta un título concluido para estos estudios.',
    },
  ] satisfies Entry[],
};

export interface SkillGroup {
  id: string;
  title: string;
  icon: string;
  description: string;
  tools: string[];
}

/** Agrupación por capacidad, según la base común. No incluye niveles de dominio. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'web',
    title: 'Desarrollo web',
    icon: 'code',
    description: 'Interfaces, backend y gestores de contenido.',
    tools: ['PHP/Laravel', 'JavaScript', 'HTML', 'CSS', 'Vue', 'jQuery', 'D3', 'Node.js', 'Python', 'WordPress/CMS'],
  },
  {
    id: 'geo',
    title: 'Geoespacial',
    icon: 'layers',
    description: 'Servicios cartográficos, escritorio y visores web.',
    tools: ['WMS', 'WFS', 'MapServer', 'QGIS', 'Mapbender', 'Leaflet', 'CesiumJS', 'Google Maps'],
  },
  {
    id: 'data',
    title: 'Datos',
    icon: 'database',
    description: 'Bases de datos relacionales y no relacionales.',
    tools: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB'],
  },
  {
    id: 'other',
    title: 'Otras tecnologías',
    icon: 'cpu',
    description: 'Lenguajes y plataformas adicionales.',
    tools: ['Java', '.NET/C#', 'Dart'],
  },
  {
    id: 'collab',
    title: 'Colaboración y versionado',
    icon: 'git',
    description: 'Control de versiones del código.',
    tools: ['Git'],
  },
];

export const skillsNote =
  'Tecnologías documentadas en el CV publicado, agrupadas por capacidad. No se muestran barras de nivel porque no existe una medición que las respalde.';

export type AreaId = 'geo' | 'turismo' | 'gestion';

export const areas: Record<AreaId, string> = {
  geo: 'Geoespacial y monitoreo',
  turismo: 'Turismo',
  gestion: 'Sistemas de gestión',
};

export interface Project {
  name: string;
  slug: string;
  /** Archivo (sin extensión) dentro de `src/assets/img/portfolio/`. */
  image: string;
  /** Ámbito con respaldo en el nombre del proyecto; `null` si no se puede determinar. */
  area: AreaId | null;
  /** Contexto respaldado por la fuente; `null` si solo se conserva el nombre. */
  context: string | null;
  /** Delimita explícitamente lo que la fuente no documenta. */
  limit: string | null;
  /** Tarjeta ancha (miniatura + ficha lado a lado) en escritorio. */
  wide?: boolean;
}

export const projectsNote =
  'Cada proyecto muestra la miniatura publicada en el CV original. Se indica qué información está documentada y cuál no.';

export const projectCatalogNote =
  'La información publicada conserva el nombre y la miniatura de este proyecto, pero no incluye su año, tecnologías, rol ni resultados.';

export const printProjectsNote =
  'Las miniaturas y el contexto documentado de cada proyecto se consultan en la versión web de este CV.';

export const thumbnailCaption = 'Miniatura publicada en el CV original (jaime.santana.ec).';

export const projects: Project[] = [
  {
    name: 'Red Hidrometeorológica de Tungurahua',
    slug: 'red-hidrometeorologica-tungurahua',
    image: 'red-hidrometeorologica-tungurahua',
    area: 'geo',
    context:
      'El nombre sitúa el proyecto en el ámbito hidrometeorológico de Tungurahua. En el periodo 2013–2017, como Desarrollador GeoPortal del Gobierno Provincial de Tungurahua, la trayectoria publicada describe un sistema asociado al monitoreo hidrometeorológico.',
    limit: 'La fuente no confirma que este proyecto sea ese sistema, ni documenta su rol, sus fechas o sus tecnologías.',
    wide: true,
  },
  {
    name: 'Sistema Web Turístico Morona Santiago',
    slug: 'sistema-web-turistico-morona-santiago',
    image: 'sistema-web-turistico-morona-santiago',
    area: 'turismo',
    context:
      'Su nombre indica un sistema web turístico para Morona Santiago. La trayectoria publicada menciona colaboración en plataformas turísticas de Tungurahua, Pastaza y Morona Santiago.',
    limit: 'La fuente no documenta el rol, las fechas, las tecnologías ni los resultados del proyecto.',
    wide: true,
  },
  {
    name: 'Proyecto DIDE de Turismo para Tungurahua',
    slug: 'proyecto-dide-tungurahua',
    image: 'proyecto-dide-tungurahua',
    area: 'turismo',
    context:
      'Su nombre indica un proyecto de turismo para Tungurahua, una de las provincias para las que la trayectoria publicada menciona colaboración en plataformas turísticas.',
    limit: 'La fuente no documenta el rol, las fechas, las tecnologías ni los resultados del proyecto.',
    wide: true,
  },
  {
    name: 'App Morona Santiago',
    slug: 'app-morona-santiago',
    image: 'app-morona-santiago',
    area: 'turismo',
    context:
      'Su nombre remite a Morona Santiago, una de las provincias para las que la trayectoria publicada menciona colaboración en plataformas turísticas. El ámbito turístico se deduce de esa coincidencia.',
    limit: 'La fuente no describe el proyecto ni documenta su rol, sus fechas, sus tecnologías o sus resultados.',
  },
  {
    name: 'Sistema de Gestión Bomberos',
    slug: 'sistema-gestion-bomberos',
    image: 'sistema-gestion-bomberos',
    area: 'gestion',
    context: 'Su nombre indica un sistema de gestión para un cuerpo de bomberos.',
    limit: 'La fuente no documenta la organización, el alcance, las fechas, el rol ni las tecnologías.',
  },
  // --- Catálogo: la fuente solo conserva el nombre ---
  { name: 'RankTT', slug: 'ranktt', image: 'ranktt', area: null, context: null, limit: null },
  { name: 'Fireman V2', slug: 'fireman-v2', image: 'fireman-v2', area: null, context: null, limit: null },
  { name: 'EXBI', slug: 'exbi', image: 'exbi', area: null, context: null, limit: null },
  { name: 'Haku Fit', slug: 'haku-fit', image: 'haku-fit', area: null, context: null, limit: null },
  { name: 'Nova Network', slug: 'nova-network', image: 'nova-network', area: null, context: null, limit: null },
  { name: 'Fireman v1', slug: 'fireman-v1', image: 'fireman-v1', area: null, context: null, limit: null },
  { name: 'El Informativo', slug: 'el-informativo', image: 'el-informativo', area: null, context: null, limit: null },
  { name: 'PACAT', slug: 'pacat', image: 'pacat', area: null, context: null, limit: null },
  { name: 'RUSACCENTS', slug: 'rusaccents', image: 'rusaccents', area: null, context: null, limit: null },
  { name: 'PETGIS', slug: 'petgis', image: 'petgis', area: null, context: null, limit: null },
  { name: 'SOMEC', slug: 'somec', image: 'somec', area: null, context: null, limit: null },
  { name: 'Píllaro Ciudad Leyenda', slug: 'pillaro-ciudad-leyenda', image: 'pillaro-ciudad-leyenda', area: null, context: null, limit: null },
  { name: 'RIONET', slug: 'rionet', image: 'rionet', area: null, context: null, limit: null },
  { name: 'EPMC', slug: 'epmc', image: 'epmc', area: null, context: null, limit: null },
  { name: 'BEAVR', slug: 'beavr', image: 'beavr', area: null, context: null, limit: null },
  { name: 'WEKAIN', slug: 'wekain', image: 'wekain', area: null, context: null, limit: null },
];

/** Filtros del portafolio. Solo ámbitos con más de un proyecto. */
export const projectFilters = [
  { id: 'all', label: 'Todos' },
  { id: 'context', label: 'Con contexto documentado' },
  { id: 'area:turismo', label: areas.turismo },
];

export const contact = {
  title: 'Contacto',
  text: 'Para escribirme sobre desarrollo web, sistemas geoespaciales o plataformas turísticas:',
  copyLabel: 'Copiar correo',
  copiedLabel: 'Correo copiado',
  printLabel: 'Imprimir o guardar en PDF',
  printShortLabel: 'Imprimir / PDF',
  printHint: 'La versión imprimible reúne perfil, trayectoria, competencias y la lista completa de proyectos.',
};
