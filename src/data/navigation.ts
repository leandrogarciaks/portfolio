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

export interface navigationLink {
  id: number;
  name: string;
  url: string;
}

export const navigationLinks: navigationLink[] = [
  { id: 1, name: "Inicio", url: "#inicio" },
  { id: 2, name: "Sobre mí", url: "#sobre-mi" },
  { id: 3, name: "Proyectos", url: "#proyectos" },
  { id: 4, name: "Experiencia", url: "#experiencia" },
  { id: 5, name: "Contacto", url: "#contacto" },
];
