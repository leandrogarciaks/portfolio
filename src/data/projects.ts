import heroesApp from "../assets/projects/heroes-app-frontend.png";
import taskManager from "../assets/projects/task-manager.png";
import shoppingCart from "../assets/projects/shopping-cart.png";
import calendarBackend from "../assets/projects/calendar-backend.png";
import tesloShop from "../assets/projects/tesloshop.png";
import newBalance from "../assets/projects/new-balance.png";
import cartSwaggersUi from "../assets/projects/cart-swagger-ui-FastAPI.png";
import authorsSwaggersUi from "../assets/projects/authors-swagger-ui-FastAPI.png";

import type { SkillName } from "./skills";

// Solo las tecnologías que querés como botones de filtro
export const technologies = [
  "React",
  "Magento",
  "JavaScript",
  "Python",
] as const satisfies readonly SkillName[];

export const filters = ["Todos", ...technologies] as const;
export type Filter = (typeof filters)[number];

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  technologies: SkillName[];
  urlGitHub: string;
  urlPageDemo: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Heroes app",
    subtitle: "Buscador de personajes y superhéroes.",
    image: heroesApp,
    technologies: ["React", "JavaScript"],
    urlGitHub: "https://github.com/leandrogarciaks/heroes-app-frontend",
    urlPageDemo: "https://leandrogarciaks.github.io/heroes-app-frontend",
  },
  {
    id: 2,
    title: "Task Manger",
    subtitle: "Aplicación de gestión de tareas.",
    image: taskManager,
    technologies: ["React", "JavaScript", "TypeScript", "Tailwind CSS"],
    urlGitHub: "https://github.com/leandrogarciaks/task-manager",
    urlPageDemo: "https://leandrogarciaks.github.io/task-manager/",
  },
  {
    id: 3,
    title: "Shoppind Cart",
    subtitle: "Aplicación de gestión de tareas.",
    image: shoppingCart,
    technologies: [
      "React",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "shadcn / ui",
    ],
    urlGitHub: "https://github.com/leandrogarciaks/shopping-cart",
    urlPageDemo: "https://leandrogarciaks.github.io/shopping-cart/",
  },
  {
    id: 4,
    title: "Calendar API",
    subtitle: "API REST para gestión de eventos.",
    image: calendarBackend,
    technologies: [
      "JavaScript",
      "Node Js" /*  "Express", "MongoDB", "Mongoose" */,
    ],
    urlGitHub: "https://github.com/leandrogarciaks/calendar-backend",
    urlPageDemo: "",
  },
  {
    id: 5,
    title: "Teslo shop api",
    subtitle:
      "E-commerce con autenticación, filtros y panel de administración.",
    image: tesloShop,
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn / ui" /*  "Node.js", "NestJS" */,
    ],
    urlGitHub: "https://github.com/leandrogarciaks/teslo-shop-react",
    urlPageDemo: "https://tesloshopreact-front.netlify.app/",
  },
  {
    id: 6,
    title: "New Balance CL",
    subtitle:
      "E-commerce con autenticación, filtros y panel de administración.",
    image: newBalance,
    technologies: ["Magento", "JavaScript", "Sass", "Node Js"],
    urlGitHub: "",
    urlPageDemo: "https://newbalance.cl/",
  },
  {
    id: 7,
    title: "FastAPI - Carrito de compras",
    subtitle:
      "API REST para la gestión de productos y operaciones de compra, desarrollada con Python y FastAPI.",
    image: cartSwaggersUi,
    technologies: ["Python", "FastAPI"],
    urlGitHub:
      "https://github.com/leandrogarciaks/python-language-seminar-laboratory",
    urlPageDemo: "",
  },
  {
    id: 8,
    title: "FastAPI - Autores, libros y editoriales",
    subtitle:
      "API REST para la gestión de libros, autores y editoriales, desarrollada con Python y FastAPI.",
    image: authorsSwaggersUi,
    technologies: ["Python", "FastAPI"],
    urlGitHub: "https://github.com/leandrogarciaks/library-api",
    urlPageDemo: "",
  },
];
