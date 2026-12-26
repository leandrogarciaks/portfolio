export type SectionId =
  | "inicio"
  | "sobre-mi"
  | "proyectos"
  | "experiencia"
  | "contacto";

export type NavigationPath =
  | "/"
  | "/sobre-mi"
  | "/proyectos"
  | "/experiencia"
  | "/contacto";

export interface NavigationLink {
  id: number;
  name: string;
  path: NavigationPath;
  sectionId: SectionId;
}

export const sectionPaths: Record<SectionId, NavigationPath> = {
  inicio: "/",
  "sobre-mi": "/sobre-mi",
  proyectos: "/proyectos",
  experiencia: "/experiencia",
  contacto: "/contacto",
};

export const navigationLinks: NavigationLink[] = [
  { id: 1, name: "Inicio", path: "/", sectionId: "inicio" },
  { id: 2, name: "Sobre mí", path: "/sobre-mi", sectionId: "sobre-mi" },
  { id: 3, name: "Proyectos", path: "/proyectos", sectionId: "proyectos" },
  { id: 4, name: "Experiencia", path: "/experiencia", sectionId: "experiencia" },
  { id: 5, name: "Contacto", path: "/contacto", sectionId: "contacto" },
];
