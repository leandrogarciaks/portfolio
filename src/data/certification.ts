export interface Certification {
  id: number;
  title: string;
  institution: string;
  instructor?: string;
  year: string;
  certificateUrl: string | null;
}

export const certifications: Certification[] = [
  {
    id: 1,
    title: "React JS",
    institution: "Udemy",
    instructor: "Fernando Herrera",
    year: "2026",
    certificateUrl: null,
  },
  {
    id: 2,
    title: "Tailwind CSS",
    institution: "Devtalles",
    instructor: "Fernando Herrera",
    year: "2026",
    certificateUrl: null,
  },
  {
    id: 3,
    title: "SQL",
    institution: "Coderhouse",
    year: "2024",
    certificateUrl: null,
  },
  {
    id: 4,
    title: "JavaScript",
    institution: "Coderhouse",
    year: "2022",
    certificateUrl: null,
  },
  {
    id: 5,
    title: "Desarrollo Web",
    institution: "Coderhouse",
    year: "2021",
    certificateUrl: null,
  },
  {
    id: 6,
    title: "UX/UI",
    institution: "Coderhouse",
    year: "2021",
    certificateUrl: null,
  },
  {
    id: 7,
    title: "Full Stack Developer",
    institution: "Educación IT",
    year: "2018 - 2019",
    certificateUrl: null,
  },
  {
    id: 8,
    title: "Diseño y Maquetado Web & Mobile",
    institution: "Escuela Da Vinci",
    year: "2018",
    certificateUrl: null,
  },
];
