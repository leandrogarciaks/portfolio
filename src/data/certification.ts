export interface Certification {
  id: number;
  title: string;
  institution: string;
  instructor?: string;
  year: string;
}

export const certifications: Certification[] = [
  {
    id: 1,
    title: "React / TypeScript",
    institution: "Udemy",
    instructor: "Fernando Herrera",
    year: "2026",
  },
  {
    id: 2,
    title: "Tailwind CSS",
    institution: "devTalles",
    instructor: "Fernando Herrera",
    year: "2026",
  },
  {
    id: 3,
    title: "SQL",
    institution: "Coderhouse",
    year: "2024",
  },
  {
    id: 4,
    title: "JavaScript",
    institution: "Coderhouse",
    year: "2022",
  },
  {
    id: 5,
    title: "Desarrollo Web",
    institution: "Coderhouse",
    year: "2021",
  },
  {
    id: 6,
    title: "Diseño UX/UI",
    institution: "Coderhouse",
    year: "2021",
  },
  {
    id: 7,
    title: "Full Stack Developer",
    institution: "Educación IT",
    year: "2018 - 2019",
  },
  {
    id: 8,
    title: "Diseño y Maquetado Web & Mobile",
    institution: "Escuela Da Vinci",
    year: "2018",
  },
];
