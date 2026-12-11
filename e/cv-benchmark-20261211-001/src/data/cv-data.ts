/* ==========================================================================
   Datos del CV - Fuente: docs/02_CV_BASE_COMUN.md
   ========================================================================== */

import type { CVData, Experience, SkillCategory, Project, ProjectCategory } from '../types';

// Re-export types for consumers
export type { CVData, Experience, SkillCategory, Project, ProjectCategory, ContactInfo, PortfolioFilterState } from '../types';

/* -------------------------------------------------------------------------
   Identidad
   ------------------------------------------------------------------------- */
export const identity = {
  name: 'Jaime Santana',
  title: 'Ingeniero y Desarrollador de Software',
  location: 'Ambato, Ecuador',
  summary: 'Desarrollo soluciones web a medida, sistemas de información geográfica y plataformas turísticas con enfoque en calidad de software, optimización de procesos y aprendizaje continuo.',
};

/* -------------------------------------------------------------------------
   Experiencia y Educación (Timeline unificada)
   ------------------------------------------------------------------------- */
export const experience: Experience[] = [
  // Experiencia laboral
  {
    period: '2018 – 2019',
    role: 'Ayudante de Investigación',
    organization: 'ESPE – CEDIA',
    description: [
      'Comunicación mediante WebSockets para teleoperación',
      'Sistema de tratamiento y visualización de datos turísticos de la zona 3 de Ecuador',
      'Coordinación de integrantes del equipo de desarrollo',
    ],
    type: 'work',
  },
  {
    period: '2013 – 2017',
    role: 'Desarrollador GeoPortal',
    organization: 'Honorable Gobierno Provincial de Tungurahua',
    description: [
      'Portal provincial de recursos naturales',
      'Configuración de servicios cartográficos WMS/WFS',
      'Sistema asociado al monitoreo hidrometeorológico',
    ],
    type: 'work',
  },
  {
    period: '2009',
    role: 'Técnico de Sistemas',
    organization: 'Cámara de Turismo de Pastaza',
    description: [
      'Soporte y mantenimiento del sitio web',
      'Difusión de información turística',
    ],
    type: 'work',
  },
  // Educación
  {
    period: '2009 – 2017',
    role: 'Ingeniería en Sistemas Computacionales e Informáticos',
    organization: 'FISEI, Universidad Técnica de Ambato',
    description: [],
    type: 'education',
  },
  {
    period: '2002 – 2007',
    role: 'Bachillerato Técnico en Turismo (Especialización Comercial Turística)',
    organization: 'Colegio Técnico Provincia de Pastaza',
    description: [],
    type: 'education',
  },
  {
    period: 'Sin fechas verificadas',
    role: 'Estudios de Ecoturismo (2 años, previos a ingeniería)',
    organization: 'Universidad Ecológica Amazónica, Puyo',
    description: ['No se interpretó como título concluido según base de datos común.'],
    type: 'education',
  },
];

/* -------------------------------------------------------------------------
   Competencias agrupadas
   ------------------------------------------------------------------------- */
export const skills: SkillCategory[] = [
  {
    id: 'web',
    name: 'Desarrollo Web',
    icon: 'code',
    skills: [
      'PHP / Laravel',
      'JavaScript (ES6+)',
      'Vue.js',
      'Node.js',
      'Python',
      'HTML5 / CSS3',
      'jQuery',
      'D3.js',
      'WordPress / CMS',
    ],
  },
  {
    id: 'data',
    name: 'Datos',
    icon: 'database',
    skills: [
      'PostgreSQL',
      'MySQL',
      'SQL Server',
      'MongoDB',
    ],
  },
  {
    id: 'geo',
    name: 'Geoespacial',
    icon: 'globe',
    skills: [
      'WMS / WFS (OGC)',
      'MapServer',
      'QGIS',
      'Mapbender',
      'Leaflet',
      'CesiumJS',
      'Google Maps API',
    ],
  },
  {
    id: 'other',
    name: 'Otras Tecnologías',
    icon: 'cpu',
    skills: [
      'Java',
      '.NET / C#',
      'Dart',
      'Git',
    ],
  },
];

/* -------------------------------------------------------------------------
   Portafolio - Proyectos del catálogo documentado
   Categorización por temática evidente basada en nombres
   ------------------------------------------------------------------------- */
function createProject(
  name: string,
  category: ProjectCategory,
  options: Partial<Project> = {}
): Project {
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return {
    id,
    name,
    category,
    hasDetail: false,
    ...options,
  };
}

const tourismProjects: string[] = [
  'Sistema Web Turístico Morona Santiago',
  'App Morona Santiago',
  'Proyecto DIDE de Turismo para Tungurahua',
  'Píllaro Ciudad Leyenda',
  'Cámara de Turismo de Pastaza (sitio web)',
];

const geoProjects: string[] = [
  'GeoPortal Tungurahua',
  'PETGIS',
  'Red Hidrometeorológica de Tungurahua',
  'RUSACCENTS',
];

const gamificationProjects: string[] = [
  'Haku Fit',
  'WEKAIN',
  'BEAVR',
];

const systemsProjects: string[] = [
  'RankTT',
  'Fireman V2',
  'Fireman v1',
  'Sistema de Gestión Bomberos',
  'EXBI',
  'Nova Network',
  'El Informativo',
  'PACAT',
  'SOMEC',
  'RIONET',
  'EPMC',
];

const otherProjects: string[] = [
  'Colaboración en plataformas turísticas de Tungurahua, Pastaza y Morona Santiago',
  'Sistemas a medida para distintas organizaciones',
];

export const projects: Project[] = [
  ...tourismProjects.map(name => createProject(name, 'turismo', {
    description: 'Plataforma o aplicación turística desarrollada para entidades gubernamentales o cámaras de turismo.',
    tags: ['Turismo', 'Web', 'Móvil'],
    hasDetail: false,
  })),
  ...geoProjects.map(name => createProject(name, 'geoespacial', {
    description: 'Sistema de información geográfica, portal cartográfico o monitoreo hidrometeorológico.',
    tags: ['Geoespacial', 'WMS/WFS', 'Cartografía'],
    hasDetail: false,
  })),
  ...gamificationProjects.map(name => createProject(name, 'gamificacion', {
    description: 'Experiencia gamificada aplicada a contextos educativos, de salud o turísticos.',
    tags: ['Gamificación', 'Engagement', 'Web'],
    hasDetail: false,
  })),
  ...systemsProjects.map(name => createProject(name, 'sistemas', {
    description: 'Sistema de gestión, plataforma web o aplicación a medida para organización.',
    tags: ['Sistemas', 'Gestión', 'Web'],
    hasDetail: false,
  })),
  ...otherProjects.map(name => createProject(name, 'otros', {
    description: 'Proyecto documentado en el relato general del CV sin ficha individual.',
    tags: ['Varios'],
    hasDetail: false,
  })),
];

/* -------------------------------------------------------------------------
   Contacto
   ------------------------------------------------------------------------- */
export const contact = {
  email: 'sistemas@santana.ec',
  location: 'Ambato, Ecuador',
  website: 'https://jaime.santana.ec/',
};

/* -------------------------------------------------------------------------
   Objeto CVData completo
   ------------------------------------------------------------------------- */
export const cvData: CVData = {
  identity,
  experience,
  skills,
  projects,
  contact,
};

/* -------------------------------------------------------------------------
   Helpers de categorización
   ------------------------------------------------------------------------- */
export function getProjectsByCategory(category: ProjectCategory | 'all'): Project[] {
  if (category === 'all') return projects;
  return projects.filter(p => p.category === category);
}

export function searchProjects(query: string): Project[] {
  const q = query.toLowerCase().trim();
  if (!q) return projects;
  return projects.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.tags?.some(t => t.toLowerCase().includes(q)) ||
    p.description?.toLowerCase().includes(q)
  );
}

export function filterProjects(search: string, category: ProjectCategory | 'all'): Project[] {
  let result = projects;
  if (category !== 'all') {
    result = result.filter(p => p.category === category);
  }
  if (search.trim()) {
    const q = search.toLowerCase().trim();
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.tags?.some(t => t.toLowerCase().includes(q)) ||
      p.description?.toLowerCase().includes(q)
    );
  }
  return result;
}

export function getProjectById(id: string): Project | undefined {
  return projects.find(p => p.id === id);
}

/* -------------------------------------------------------------------------
   Metadata de categorías para UI
   ------------------------------------------------------------------------- */
export const categoryMetadata: Record<ProjectCategory, { label: string; icon: string }> = {
  turismo: { label: 'Turismo', icon: 'map-pin' },
  geoespacial: { label: 'Geoespacial', icon: 'globe' },
  gamificacion: { label: 'Gamificación', icon: 'gamepad-2' },
  sistemas: { label: 'Sistemas', icon: 'server' },
  otros: { label: 'Otros', icon: 'folder' },
};