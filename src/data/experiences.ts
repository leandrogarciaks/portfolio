export interface Experience {
  id: number;
  company: string;
  role: string;
  employmentType: string;
  category: "development" | "additional";
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
}

export const experiencesList: Experience[] = [
  {
    id: 1,
    company: "Improntus",
    role: "Desarrollador Frontend",
    employmentType: "Full-time",
    category: "development",
    startDate: "Abr. 2022",
    endDate: "Sep. 2026",
    description: [
      "Desarrollo e integración de componentes personalizados en Magento 2.",
      "Maquetación de sitios, landings y newsletters con enfoque en performance y responsive design.",
      "Resolución de bugs y optimización de experiencia de usuario.",
    ],
    technologies: [
      "Magento 2",
      "JavaScript",
      "HTML5",
      "CSS3",
      "LESS",
      "jQuery",
      "PHTML",
      "Git",
      "Jenkins",
    ],
  },
  {
    id: 2,
    company: "Leo Burnett",
    role: "Desarrollador Frontend",
    employmentType: "Freelance",
    category: "development",
    startDate: "Abr. 2022",
    endDate: "Oct. 2022",
    description: [
      "Desarrollo de componentes en Sitecore para campañas de Nivea.",
      "Implementación de SEO técnico y testing responsive.",
    ],
    technologies: ["Sitecore", "JavaScript", "HTML5", "CSS3", "SEO"],
  },
  {
    id: 3,
    company: "Leo Burnett",
    role: "Diseñador Web & Desarrollador Frontend",
    employmentType: "Full-time",
    category: "development",
    startDate: "Nov. 2018",
    endDate: "Abr. 2022",
    description: [
      "Maquetado de sitios web para marcas como Mercedes-Benz, Philip Morris y Nivea.",
      "Desarrollo de piezas digitales, animaciones y newsletters.",
      "Trabajo colaborativo con equipos de diseño y desarrollo.",
    ],
    technologies: [
      "Sitecore",
      "HTML5",
      "CSS3",
      "JavaScript",
      "jQuery",
      "Adobe XD",
      "Figma",
    ],
  },
  {
    id: 4,
    company: "OCASA",
    role: "Administrativo de Mailroom - BBVA",
    employmentType: "Full-time",
    category: "additional",
    startDate: "Dic. 2017",
    endDate: "Jul. 2018",
    description: [
      "Tareas administrativas y operativas en el sector de Mailroom de BBVA.",
    ],
    technologies: [],
  },
  {
    id: 5,
    company: "Gráfica Villagra S.A.",
    role: "Diseñador Gráfico",
    employmentType: "Full-time",
    category: "additional",
    startDate: "Dic. 2014",
    endDate: "Dic. 2017",
    description: [
      "Diseño y desarrollo de piezas gráficas para diferentes proyectos.",
    ],
    technologies: [],
  },
  {
    id: 6,
    company: "UNLP - Facultad de Bellas Artes",
    role: "Ayudante de cátedra",
    employmentType: "Part-time",
    category: "additional",
    startDate: "Mar. 2013",
    endDate: "Dic. 2017",
    description: [
      "Colaboración en actividades académicas y acompañamiento a estudiantes en el ámbito de la cátedra.",
    ],
    technologies: [],
  },
  {
    id: 7,
    company: "Cencosud S.A. - Easy",
    role: "Atención al cliente y Caja",
    employmentType: "Full-time",
    category: "additional",
    startDate: "Dic. 2010",
    endDate: "Dic. 2014",
    description: ["Atención al cliente y gestión de operaciones de caja."],
    technologies: [],
  },
];
