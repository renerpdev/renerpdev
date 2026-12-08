export type Locale = 'es' | 'en';
type Localized<T> = Record<Locale, T>;

export const profile = {
  name: 'René Ricardo Pérez',
  shortName: 'René Ricardo',
  email: 'hello@renerp.dev',
  gitHub: 'https://github.com/renerpdev',
  linkedIn: 'https://www.linkedin.com/in/renerpdev/',
  location: 'Uruguay',
};

interface Experience {
  company: string;
  role: string;
  start: string;
  end?: string;
  url?: string;
  engagement?: Localized<string>;
  location?: string;
  contributions: Localized<string[]>;
  stack: string[];
}

export const experience: Experience[] = [
  {
    company: 'HelloHello',
    role: 'Senior Software Engineer',
    start: '2024-10-01',
    url: 'https://www.hellohello.is',
    contributions: {
      es: [
        'Desarrollé aplicaciones web con Next.js y apps móviles con React Native y Expo, compartiendo lógica de negocio entre plataformas.',
        'Construí una biblioteca de componentes reutilizables e integré Prismic, Strapi y APIs de terceros.',
      ],
      en: [
        'Built Next.js web apps and React Native and Expo mobile apps with shared business logic across platforms.',
        'Built a reusable component library and integrated Prismic, Strapi, and third-party APIs.',
      ],
    },
    stack: ['React', 'Next.js', 'React Native', 'Expo', 'Prismic', 'Strapi'],
  },
  {
    company: 'Multimodal',
    role: 'Senior Software Engineer',
    start: '2024-10-01',
    end: '2026-04-01',
    url: 'https://www.multimodal.dev',
    contributions: {
      es: [
        'Implementé funcionalidades de interfaz con React, Next.js y TypeScript.',
        'Construí componentes reutilizables, optimicé el renderizado e integré servicios y APIs externas.',
      ],
      en: [
        'Implemented UI features using React, Next.js, and TypeScript.',
        'Built reusable components, improved rendering performance, and integrated external APIs and services.',
      ],
    },
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    company: 'Lumenalta',
    role: 'Senior Frontend Engineer',
    start: '2022-02-07',
    end: '2024-09-03',
    url: 'https://lumenalta.com/',
    contributions: {
      es: [
        'Desarrollé componentes responsivos con React y patrones de navegación móvil en aplicaciones con Capacitor.',
        'Colaboré con el equipo de backend en el diseño de APIs e integré servicios de terceros con NestJS.',
      ],
      en: [
        'Built responsive React components and implemented mobile navigation patterns in Capacitor apps.',
        'Collaborated on API design with the backend team and integrated third-party services with NestJS.',
      ],
    },
    stack: ['React', 'TypeScript', 'Capacitor', 'NestJS', 'Vitest'],
  },
  {
    company: 'Altimetrik',
    role: 'Ssr. Software Engineer',
    start: '2021-05-20',
    end: '2022-02-06',
    url: 'https://www.altimetrik.com/',
    contributions: {
      es: [
        'Implementé interfaces con React y optimicé el renderizado de componentes mediante hooks.',
        'Escribí pruebas unitarias para aumentar la confiabilidad de las funcionalidades.',
      ],
      en: [
        'Implemented React interfaces and optimized component rendering with hooks.',
        'Wrote unit tests to improve feature reliability.',
      ],
    },
    stack: ['React', 'JavaScript'],
  },
  {
    company: 'Ascentis',
    role: 'Software Engineer II',
    start: '2020-02-05',
    end: '2021-05-19',
    url: 'https://www.ukg.com/',
    contributions: {
      es: [
        'Implementé interfaces y navegación con React Router, incluidas rutas anidadas y parámetros dinámicos.',
        'Trabajé con el equipo de UX/UI para llevar diseños a interfaces web funcionales.',
      ],
      en: [
        'Implemented interfaces and navigation with React Router, including nested routes and dynamic parameters.',
        'Worked with UX/UI designers to bring designs to functional web interfaces.',
      ],
    },
    stack: ['React', 'React Router', 'TypeScript', 'Redux'],
  },
  {
    company: 'Informage Studios',
    role: 'Frontend Developer',
    start: '2018-11-02',
    end: '2020-01-31',
    url: 'https://informagestudios.com/',
    contributions: {
      es: [
        'Desarrollé aplicaciones de página única con React y gestioné su estado con Redux.',
        'Diseñé e implementé aplicaciones web responsivas con Angular.',
      ],
      en: [
        'Developed single-page apps with React and managed application state with Redux.',
        'Designed and implemented responsive web applications with Angular.',
      ],
    },
    stack: ['React', 'Redux', 'TypeScript', 'Angular'],
  },
  {
    company: 'Datys',
    role: 'Software Engineer',
    start: '2017-09-01',
    end: '2019-10-01',
    engagement: { es: 'Tiempo completo', en: 'Full-time' },
    location: 'Cuba',
    contributions: {
      es: [
        'Desarrollé aplicaciones web con Angular.',
        'Integré pruebas automatizadas con Karma y Jasmine.',
      ],
      en: [
        'Developed web applications with Angular.',
        'Integrated automated tests with Karma and Jasmine.',
      ],
    },
    stack: ['Angular', 'TypeScript', 'JavaScript', 'Git', 'Webpack', 'Karma', 'Jasmine'],
  },
  {
    company: 'Caminalta UG',
    role: 'Frontend Developer',
    start: '2017-07-01',
    end: '2018-05-01',
    engagement: { es: 'Freelance remoto', en: 'Remote freelance' },
    location: 'Cuba',
    contributions: {
      es: [
        'Desarrollé aplicaciones con JHipster e implementé interfaces web responsivas con Angular.',
        'Usé Angular Material para crear componentes de interfaz consistentes.',
      ],
      en: [
        'Developed applications with JHipster and implemented responsive web interfaces with Angular.',
        'Used Angular Material to build consistent UI components.',
      ],
    },
    stack: ['Angular', 'Angular Material', 'TypeScript', 'JavaScript', 'Git', 'Webpack', 'JHipster'],
  },
];

interface Project {
  title: string;
  year: number;
  kind: Localized<string>;
  description: Localized<string>;
  stack: string[];
  repo?: string;
  website?: string;
  live?: string;
  npm?: string;
  artwork?: 'garage' | 'tussis';
}

export const projects: Project[] = [
  {
    title: 'Garage Booking',
    year: 2024,
    kind: { es: 'Aplicación web', en: 'Web application' },
    description: {
      es: 'Una aplicación para que los vecinos de mi edificio puedan reservar plazas en el garaje.',
      en: 'A reservation app for neighbors to book parking spaces in our building.',
    },
    stack: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind CSS'],
    repo: 'https://github.com/renerpdev/garage-booking',
    artwork: 'garage',
  },
  {
    title: 'TUSSIS',
    year: 2023,
    kind: { es: 'Aplicación web', en: 'Web application' },
    description: {
      es: 'Una aplicación para registrar datos sobre el asma y ver su evolución en gráficos.',
      en: 'An app for recording asthma-related data and visualizing changes over time.',
    },
    stack: ['React', 'NestJS', 'TypeScript', 'Firebase'],
    repo: 'https://github.com/renerpdev/tussis',
    artwork: 'tussis',
  },
  {
    title: 'RENERPDEV',
    year: 2026,
    kind: { es: 'Sitio web', en: 'Website' },
    description: {
      es: 'Sitio de mi estudio con servicios y una galería navegable de prototipos web y móviles.',
      en: 'My studio website, featuring services and a browsable gallery of web and mobile prototypes.',
    },
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    website: 'https://www.renerp.dev/',
  },
  {
    title: 'Forma Editor',
    year: 2026,
    kind: { es: 'Editor web', en: 'Web editor' },
    description: {
      es: 'Editor visual para construir sitios estáticos, gestionar contenido y exportar o publicar las páginas.',
      en: 'A visual editor for building static sites, managing content, and exporting or publishing pages.',
    },
    stack: ['TypeScript', 'React', 'GrapesJS'],
    repo: 'https://github.com/renerpdev/forma-editor',
  },
  {
    title: 'COVID-19 Stats',
    year: 2020,
    kind: { es: 'Visualización de datos', en: 'Data visualization' },
    description: {
      es: 'Visualización de estadísticas de COVID-19 por país a partir de datos de una API.',
      en: 'A country-level visualization of COVID-19 statistics sourced from an API.',
    },
    stack: ['Ionic', 'React', 'TypeScript'],
    repo: 'https://github.com/renerpdev/covid19-stats',
    live: 'https://cov19-stats.firebaseapp.com/',
  },
  {
    title: 'Painted Checkers',
    year: 2020,
    kind: { es: 'Juego web', en: 'Web game' },
    description: {
      es: 'Juego de damas para dos personas o contra la computadora, hecho con HTML, CSS y JavaScript.',
      en: 'A checkers game for two players or against the computer, built with HTML, CSS, and JavaScript.',
    },
    stack: ['JavaScript', 'HTML', 'CSS'],
    repo: 'https://github.com/renerpdev/checkers',
    live: 'https://renerpdev.github.io/checkers/',
  },
  {
    title: 'Password Dealer',
    year: 2019,
    kind: { es: 'Paquete npm', en: 'npm package' },
    description: {
      es: 'Un control para mostrar u ocultar el valor de un campo de contraseña.',
      en: 'A control for showing or hiding the value of a password field.',
    },
    stack: ['JavaScript', 'jQuery', 'CSS'],
    repo: 'https://github.com/renerpdev/password-dealer',
    npm: 'https://www.npmjs.com/package/password-dealer',
  },
  {
    title: 'CSS Drag & Drop',
    year: 2019,
    kind: { es: 'Paquete npm', en: 'npm package' },
    description: {
      es: 'Plugin de jQuery para agregar interacciones de arrastrar y soltar con estilos configurables.',
      en: 'A jQuery plugin for drag-and-drop interactions with customizable styles.',
    },
    stack: ['JavaScript', 'jQuery', 'CSS'],
    repo: 'https://github.com/renerpdev/css-dnd',
    npm: 'https://www.npmjs.com/package/css-dnd',
  },
  {
    title: 'Vollk',
    year: 2018,
    kind: { es: 'Herramienta de línea de comandos', en: 'Command-line tool' },
    description: {
      es: 'Herramienta para poblar bases de datos con grandes volúmenes de datos de prueba.',
      en: 'A tool for seeding databases with large volumes of test data.',
    },
    stack: ['Node.js', 'Knex.js', 'Faker'],
    repo: 'https://github.com/renerpdev/vollk',
    npm: 'https://www.npmjs.com/package/vollk',
  },
];

export const skillGroups = [
  {
    name: { es: 'Interfaces web', en: 'Web interfaces' },
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    name: { es: 'Aplicaciones y datos', en: 'Apps and data' },
    stack: ['React Native', 'Expo', 'Node.js', 'NestJS', 'REST', 'GraphQL'],
  },
  {
    name: { es: 'Pruebas y publicación', en: 'Testing and delivery' },
    stack: ['Vitest', 'Testing Library', 'GitHub', 'Vercel', 'EAS'],
  },
];

export const education = [
  {
    name: { es: 'Ingeniería de Software', en: 'BSc in Software Engineering' },
    school: { es: 'Universidad de Holguín, Cuba', en: 'Holguín University, Cuba' },
    period: '2012–2017',
  },
  {
    name: { es: 'Técnico en Informática', en: 'Computer Science Technician' },
    school: { es: 'Instituto Técnico de Holguín, Cuba', en: 'Holguín Technical Institute, Cuba' },
    period: '2008–2011',
  },
];

export const languages = {
  es: ['Español nativo', 'Inglés fluido'],
  en: ['Native Spanish', 'Fluent English'],
};

export const references = [
  {
    name: 'Merd Mansouri',
    title: 'Lead Software Engineer · Lumenalta',
    quote: {
      es: 'René supera sistemáticamente lo que se le pide y siempre está disponible para ayudar a sus compañeros. Su capacidad para resolver problemas y su dedicación lo convierten en una pieza clave de cualquier equipo.',
      en: 'Rene consistently goes above and beyond the assigned tasks and is always available to help his teammates. His problem-solving skills and dedication make him an invaluable asset to any team.',
    },
    url: 'https://www.linkedin.com/in/merd-mansouri-far-37b349116/',
  },
  {
    name: 'Bruno Moura',
    title: 'Senior Backend Software Engineer · Lumenalta',
    quote: {
      es: 'Siempre aporta buenas ideas para resolver los desafíos diarios del desarrollo de software del equipo, especialmente en frontend.',
      en: "He always contribute with great ideas to build solutions on team's software development lifecycle daily challenges, specially on front end side.",
    },
    url: 'https://www.linkedin.com/in/mourabd',
  },
  {
    name: 'Felipe Piquer',
    title: 'CEO & Project Manager · Informage Studios',
    quote: {
      es: 'Tuve la oportunidad de trabajar con René. Es un profesional dedicado, con excelentes habilidades de maquetación web y desarrollo frontend.',
      en: 'We have had the opportunity to work together and I can say that he is a professional dedicated to the work assigned to him. He has excellent skills in web layout and frontend development.',
    },
    url: 'https://www.linkedin.com/in/felipe-piquer-69129b49',
  },
  {
    name: 'Gustavo Bandeira',
    title: 'Senior Software Engineer · Lumenalta',
    quote: {
      es: 'René tiene mucha experiencia en JavaScript y React. Se mantiene al día con nuevas tecnologías y tiene las habilidades interpersonales para liderar.',
      en: 'Rene is a highly technical and experienced JavaScript - React engineer. Hard to find some library or pattern that he hasn’t used before. Always up-to-date with new technologies.',
    },
    url: 'https://www.linkedin.com/in/gustavo-lombardi-bandeira',
  },
  {
    name: 'Santiago Rebella',
    title: 'Senior Developer · Altimetrik',
    quote: {
      es: 'Fui líder técnico de René. Es un gran profesional y compañero, y volvería a tenerlo en mi equipo sin dudarlo.',
      en: 'I was TL for Rene, I can tell for sure he is a great professional and a good team member, I would have him in my team without a doubt.',
    },
    url: 'https://www.linkedin.com/in/santiago-rebella-0210b024',
  },
  {
    name: 'Alexander Escalona',
    title: 'Lead Software Engineer · Level 6 LLC',
    quote: {
      es: 'Cumple con las tareas que se le asignan y tiene excelentes habilidades de diseño web y desarrollo frontend.',
      en: 'I can affirm that he fully fulfills the tasks that are assigned. His web design and frontend development skills are excellent.',
    },
    url: 'https://www.linkedin.com/in/alexander-escalona-fern%C3%A1ndez-a59883123/',
  },
  {
    name: 'Josué Bermúdez',
    title: 'Data Analyst · PeopleWalking',
    quote: {
      es: 'Tuve el placer de trabajar con René. Tiene una gran ética de trabajo, es muy responsable y entrega rápido y con calidad.',
      en: 'He’s got a great work ethic, is super responsible, and always gets the job done with lightning-fast speed and top-notch quality.',
    },
    url: 'https://www.linkedin.com/in/josue-bermudez/',
  },
];
