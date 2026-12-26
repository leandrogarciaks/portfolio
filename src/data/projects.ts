import heroesApp from "../assets/projects/heroes-app-frontend.png";
import taskManager from "../assets/projects/task-manager.png";
import shoppingCart from "../assets/projects/shopping-cart.png";
import calendarBackend from "../assets/projects/calendar-backend.png";
import tesloShop from "../assets/projects/tesloshop.png";
import newBalance from "../assets/projects/new-balance.png";
import spartaCl from "../assets/projects/sparta-cl.png";
import trekBikesCL from "../assets/projects/trek-bikes-cl.png";
import kosiuko from "../assets/projects/kosiuko.png";
import solePe from "../assets/projects/sole-pe.png";
import sCollectionPe from "../assets/projects/s-collection-pe.png";
import napzUy from "../assets/projects/napz.png";
import cartSwaggersUi from "../assets/projects/cart-swagger-ui-FastAPI.png";
import authorsSwaggersUi from "../assets/projects/authors-swagger-ui-FastAPI.png";
import philipMorris from "../assets/projects/philip-morris.png";
import lorealparis from "../assets/projects/loreal-paris.png";
import curitas from "../assets/projects/curitas.png";
import garnier from "../assets/projects/garnier.png";
import nivea from "../assets/projects/nivea.png";
import stevens from "../assets/projects/stevens.png";
import sancristobal from "../assets/projects/sancristobal.png";
import construmart from "../assets/projects/construmart.png";
import portfolio from "../assets/projects/portfolio.png";

import type { SkillName } from "./skills";

export const filters = [
  { id: "Todos", label: "Todos" },
  { id: "React", label: "React" },
  { id: "Magento 2", label: "Magento 2" },
  { id: "Sitecore", label: "Sitecore" },
  { id: "JavaScript", label: "JavaScript" },
  { id: "Python", label: "Python" },
] as const;

export type Filter = (typeof filters)[number]["id"];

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
    title: "Portfolio Personal",
    subtitle:
      "Diseño y desarrollo de portfolio personal utilizando React y TypeScript, con una interfaz minimalista, adaptable a distintos dispositivos y enfocada en presentar proyectos, experiencia profesional y habilidades técnicas. Incluye filtrado de proyectos por tecnología, navegación entre secciones y formulario de contacto integrado con Web3Forms y protección antispam mediante hCaptcha. Se utilizó OpenCode como herramienta de asistencia durante el desarrollo.",
    image: portfolio,
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "OpenCode",
      "Web3Forms",
      "hCaptcha",
    ],
    urlGitHub: "https://github.com/leandrogarciaks/portfolio",
    urlPageDemo: "https://leandrogarciaks.vercel.app/",
  },
  {
    id: 2,
    title: "Task Manager",
    subtitle:
      "Aplicación web para crear, organizar y gestionar tareas, con una interfaz intuitiva y adaptable a distintos dispositivos.",
    image: taskManager,
    technologies: ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
    urlGitHub: "https://github.com/leandrogarciaks/task-manager",
    urlPageDemo: "https://leandrogarciaks.github.io/task-manager/",
  },
  {
    id: 3,
    title: "Shopping Cart",
    subtitle: "Aplicación de carrito de compras.",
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
      "Desarrollo frontend y personalización de interfaces responsive, incluyendo páginas estáticas, Mi Cuenta, footer y proceso de checkout en Magento.",
    image: newBalance,
    technologies: ["Magento 2", "JavaScript", "CSS3", "Node Js"],
    urlGitHub: "",
    urlPageDemo: "https://newbalance.cl/",
  },
  {
    id: 7,
    title: "Sparta CL",
    subtitle:
      "Desarrollo frontend y personalización de interfaces responsive, incluyendo páginas estáticas, Mi Cuenta, footer y proceso de checkout en Magento.",
    image: spartaCl,
    technologies: ["Magento 2", "JavaScript", "CSS3", "Node Js"],
    urlGitHub: "",
    urlPageDemo: "https://sparta.cl/",
  },
  {
    id: 8,
    title: "Trek Bikes CL",
    subtitle:
      "Desarrollo frontend y mantenimiento evolutivo de la plataforma e-commerce, atendiendo requerimientos y necesidades del cliente.",
    image: trekBikesCL,
    technologies: ["Magento 2", "JavaScript", "CSS3", "Node Js"],
    urlGitHub: "",
    urlPageDemo: "https://trekbikeschile.com/",
  },
  {
    id: 9,
    title: "Kosiuko",
    subtitle:
      "Desarrollo frontend y mantenimiento evolutivo de la plataforma e-commerce, atendiendo requerimientos y necesidades del cliente.",
    image: kosiuko,
    technologies: ["Magento 2", "JavaScript", "CSS3", "Node Js"],
    urlGitHub: "",
    urlPageDemo: "https://www.kosiuko.com/",
  },
  {
    id: 10,
    title: "Sole Perú",
    subtitle:
      "Desarrollo frontend y mantenimiento evolutivo de la plataforma e-commerce, atendiendo requerimientos y necesidades del cliente.",
    image: solePe,
    technologies: ["Magento 2", "JavaScript", "CSS3", "Node Js"],
    urlGitHub: "",
    urlPageDemo: "https://www.sole.com.pe/",
  },
  {
    id: 11,
    title: "S-Collection Perú",
    subtitle:
      "Desarrollo frontend y personalización de interfaces responsive, incluyendo páginas estáticas, Home, PDP, PLP, Mi Cuenta, footer y proceso de checkout en Magento.",
    image: sCollectionPe,
    technologies: ["Magento 2", "JavaScript", "CSS3", "Node Js"],
    urlGitHub: "",
    urlPageDemo: "https://scollection.com.pe/",
  },
  {
    id: 12,
    title: "Napz Uruguay",
    subtitle:
      "Desarrollo frontend y personalización de interfaces responsive, incluyendo páginas estáticas, Home, PDP, PLP, Mi Cuenta, footer y proceso de checkout en Magento.",
    image: napzUy,
    technologies: ["Magento 2", "JavaScript", "CSS3", "Node Js"],
    urlGitHub: "",
    urlPageDemo: "https://www.napz.com.uy/",
  },
  {
    id: 13,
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
    id: 14,
    title: "FastAPI - Autores, libros y editoriales",
    subtitle:
      "API REST para la gestión de libros, autores y editoriales, desarrollada con Python y FastAPI.",
    image: authorsSwaggersUi,
    technologies: ["Python", "FastAPI"],
    urlGitHub: "https://github.com/leandrogarciaks/library-api",
    urlPageDemo: "",
  },
  {
    id: 15,
    title: "Web Page - Philip Morris",
    subtitle:
      "Home principal, con entradas a juegos interactivos y promociones.",
    image: philipMorris,
    technologies: ["HTML 5", "Sass", "JavaScript"],
    urlGitHub: "https://github.com/leandrogarciaks/philip-morris-desaphilip",
    urlPageDemo:
      "https://leandrogarciaks.github.io/philip-morris-desaphilip/index.html",
  },
  {
    id: 16,
    title: "Steven's",
    subtitle:
      "Desarrollo frontend y personalización de interfaces responsive, incluyendo páginas estáticas, Home, PDP, PLP, Mi Cuenta, footer y proceso de checkout en Magento 2. Actualización, mantenimiento y soporte evolutivo del proyecto, atendiendo los requerimientos y solicitudes del cliente.",
    image: stevens,
    technologies: ["Magento 2", "JavaScript", "CSS3", "Node Js"],
    urlGitHub: "",
    urlPageDemo: "https://stevens.com.pa/",
  },
  {
    id: 17,
    title: "San Cristobal Online",
    subtitle:
      "Participación en la creación y desarrollo del proyecto San Cristóbal Online desde cero, trabajando en conjunto con los equipos de diseño y desarrollo para implementar y personalizar las interfaces frontend, siguiendo los lineamientos visuales y requerimientos funcionales del proyecto.",
    image: sancristobal,
    technologies: ["Magento 2", "JavaScript", "CSS3", "Node Js"],
    urlGitHub: "",
    urlPageDemo: "https://www.sancristobalonline.cl/",
  },
  {
    id: 18,
    title: "Construmart",
    subtitle:
      "Desarrollo frontend y personalización de la plataforma Construmart, trabajando en la implementación de interfaces responsive y componentes visuales de e-commerce, en colaboración con el equipo de diseño y desarrollo, siguiendo los lineamientos visuales y requerimientos funcionales del proyecto.",
    image: construmart,
    technologies: ["Magento 2", "JavaScript", "CSS3", "Node Js"],
    urlGitHub: "",
    urlPageDemo: "https://www.construmart.cl/",
  },
  {
    id: 19,
    title: "Loreal Paris",
    subtitle:
      "Mantenimiento y actualización del sitio web L'Oréal Paris Argentina, realizando la carga y actualización de productos, optimización de contenidos y aspectos SEO, y desarrollo de componentes y páginas mediante Sitecore, de acuerdo con los requerimientos del cliente.",
    image: lorealparis,
    technologies: ["Sitecore", "HTML5", "CSS3"],
    urlGitHub: "",
    urlPageDemo: "https://www.lorealparis.com.ar/",
  },
  {
    id: 20,
    title: "Curitas",
    subtitle:
      "Mantenimiento y actualización del sitio web Curitas Argentina, realizando mejoras en las interfaces, actualización de contenidos y desarrollo de componentes y páginas mediante Sitecore, siguiendo los lineamientos visuales y requerimientos funcionales del cliente.",
    image: curitas,
    technologies: ["Sitecore", "HTML5", "CSS3"],
    urlGitHub: "",
    urlPageDemo: "https://www.curitas.com.ar/",
  },
  {
    id: 21,
    title: "Garnier",
    subtitle:
      "Mantenimiento y actualización del sitio web Garnier Argentina, realizando la carga y actualización de contenidos, mejoras en las interfaces y desarrollo de componentes y páginas mediante Sitecore, de acuerdo con los lineamientos visuales y requerimientos del cliente.",
    image: garnier,
    technologies: ["Sitecore", "HTML5", "CSS3"],
    urlGitHub: "",
    urlPageDemo: "https://www.garnier.com.ar/",
  },
  {
    id: 22,
    title: "Nivea AR - UY - CL - PE - BL",
    subtitle:
      "Mantenimiento y actualización de los sitios web de NIVEA, realizando la carga de productos, creación de landing pages, implementación de mejoras SEO, gestión del menú de navegación y actualización de contenidos para los distintos mercados (Argentina, Uruguay, Chile, Perú y Bolivia).",
    image: nivea,
    technologies: ["Sitecore", "HTML5", "CSS3"],
    urlGitHub: "",
    urlPageDemo: "https://www.nivea.com.ar/",
  },
  {
    id: 23,
    title: "Heroes app",
    subtitle: "Buscador de personajes y superhéroes.",
    image: heroesApp,
    technologies: ["React", "JavaScript"],
    urlGitHub: "https://github.com/leandrogarciaks/heroes-app-frontend",
    urlPageDemo: "https://soft-malabi-14bda4.netlify.app/",
  },
];
