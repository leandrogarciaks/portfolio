export interface navigationLink {
  id: number;
  name: string;
  url: string;
}

export const navigationLinks: navigationLink[] = [
  { id: 1, name: "Inicio", url: "#inicio" },
  { id: 2, name: "Sobre mi", url: "#sobre-mi" },
  { id: 3, name: "Proyectos", url: "#proyectos" },
  { id: 4, name: "Experiencia", url: "#experiencia" },
  { id: 5, name: "Contacto", url: "#contacto" },
];
