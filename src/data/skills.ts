import react from "../assets/skills/react.svg";
import javaScript from "../assets/skills/javaScript.svg";
import magento from "../assets/skills/magento.svg";
import HTML5 from "../assets/skills/html5.svg";
import css3 from "../assets/skills/css3.svg";
import sass from "../assets/skills/sass.svg";
import tailwind from "../assets/skills/tailwind.svg";
import git from "../assets/skills/git.svg";
import typescript from "../assets/skills/typescript.svg";
import shadcn_ui from "../assets/skills/shadcn_ui.svg";
import python from "../assets/skills/python.svg";
import nodejs from "../assets/skills/nodejs.svg";
import fastapi from "../assets/skills/fastapi.svg";
import adobeXd from "../assets/skills/adobeXd.svg";
import confluence from "../assets/skills/confluence.svg";
import express from "../assets/skills/express.svg";
import figma from "../assets/skills/figma.svg";
import gitHub from "../assets/skills/gitHub.svg";
import gitLab from "../assets/skills/gitLab.svg";
import grunt from "../assets/skills/grunt.svg";
import illustrator from "../assets/skills/illustrator.svg";
import jenkins from "../assets/skills/jenkins.svg";
import jira from "../assets/skills/jira.svg";
import jquery from "../assets/skills/jquery.svg";
import less from "../assets/skills/less.svg";
import mongo from "../assets/skills/mongo.svg";
import mongoose from "../assets/skills/mongoose.svg";
import photoshop from "../assets/skills/photoshop.svg";
import php from "../assets/skills/php.svg";
import phtml from "../assets/skills/phtml.svg";
import siteCore from "../assets/skills/siteCore.svg";
import slack from "../assets/skills/slack.svg";
import sql from "../assets/skills/sql.svg";
import wordPress from "../assets/skills/wordPress.svg";
import xml from "../assets/skills/xml.svg";

export const skillCategories = [
  { id: "all", label: "Todos" },
  { id: "interfaces", label: "Interfaces" },
  { id: "plataformas", label: "Plataformas" },
  { id: "backend-datos", label: "Backend y datos" },
  { id: "flujo-trabajo", label: "Flujo de trabajo" },
  { id: "diseno", label: "Diseño" },
] as const;

export type SkillCategoryId = (typeof skillCategories)[number]["id"];

export interface skill {
  id: number;
  name: string;
  image: string;
  featured: boolean;
  category: SkillCategoryId;
}

export const skills: skill[] = [
  // Tecnologías principales
  {
    id: 1,
    name: "React",
    image: react,
    featured: true,
    category: "interfaces",
  },
  {
    id: 2,
    name: "JavaScript",
    image: javaScript,
    featured: true,
    category: "interfaces",
  },
  {
    id: 3,
    name: "TypeScript",
    image: typescript,
    featured: true,
    category: "interfaces",
  },
  {
    id: 4,
    name: "Magento 2",
    image: magento,
    featured: true,
    category: "plataformas",
  },
  {
    id: 5,
    name: "Tailwind CSS",
    image: tailwind,
    featured: true,
    category: "interfaces",
  },
  { id: 6, name: "Git", image: git, featured: true, category: "flujo-trabajo" },

  // Interfaces
  {
    id: 7,
    name: "HTML 5",
    image: HTML5,
    featured: false,
    category: "interfaces",
  },
  { id: 8, name: "CSS3", image: css3, featured: false, category: "interfaces" },
  { id: 9, name: "Sass", image: sass, featured: false, category: "interfaces" },
  {
    id: 10,
    name: "LESS",
    image: less,
    featured: false,
    category: "interfaces",
  },
  {
    id: 11,
    name: "shadcn / ui",
    image: shadcn_ui,
    featured: false,
    category: "interfaces",
  },
  {
    id: 12,
    name: "jQuery",
    image: jquery,
    featured: false,
    category: "interfaces",
  },
  {
    id: 13,
    name: "PHTML",
    image: phtml,
    featured: false,
    category: "interfaces",
  },

  // Plataformas
  {
    id: 14,
    name: "Sitecore",
    image: siteCore,
    featured: false,
    category: "plataformas",
  },
  {
    id: 15,
    name: "WordPress",
    image: wordPress,
    featured: false,
    category: "plataformas",
  },

  // Backend y datos
  {
    id: 16,
    name: "PHP",
    image: php,
    featured: false,
    category: "backend-datos",
  },
  {
    id: 17,
    name: "Python",
    image: python,
    featured: false,
    category: "backend-datos",
  },
  {
    id: 18,
    name: "XML",
    image: xml,
    featured: false,
    category: "backend-datos",
  },
  {
    id: 19,
    name: "SQL",
    image: sql,
    featured: false,
    category: "backend-datos",
  },
  {
    id: 20,
    name: "Node Js",
    image: nodejs,
    featured: false,
    category: "backend-datos",
  },
  {
    id: 21,
    name: "Express",
    image: express,
    featured: false,
    category: "backend-datos",
  },
  {
    id: 22,
    name: "FastAPI",
    image: fastapi,
    featured: false,
    category: "backend-datos",
  },
  {
    id: 23,
    name: "MongoDB",
    image: mongo,
    featured: false,
    category: "backend-datos",
  },
  {
    id: 24,
    name: "Mongoose",
    image: mongoose,
    featured: false,
    category: "backend-datos",
  },
  {
    id: 25,
    name: "Grunt",
    image: grunt,
    featured: false,
    category: "backend-datos",
  },

  // Flujo de trabajo
  {
    id: 26,
    name: "GitHub",
    image: gitHub,
    featured: false,
    category: "flujo-trabajo",
  },
  {
    id: 27,
    name: "GitLab",
    image: gitLab,
    featured: false,
    category: "flujo-trabajo",
  },
  {
    id: 28,
    name: "Jenkins",
    image: jenkins,
    featured: false,
    category: "flujo-trabajo",
  },
  {
    id: 29,
    name: "Jira",
    image: jira,
    featured: false,
    category: "flujo-trabajo",
  },
  {
    id: 30,
    name: "Confluence",
    image: confluence,
    featured: false,
    category: "flujo-trabajo",
  },
  {
    id: 31,
    name: "Slack",
    image: slack,
    featured: false,
    category: "flujo-trabajo",
  },

  // Diseño
  { id: 32, name: "Figma", image: figma, featured: false, category: "diseno" },
  {
    id: 33,
    name: "Adobe XD",
    image: adobeXd,
    featured: false,
    category: "diseno",
  },
  {
    id: 34,
    name: "Illustrator",
    image: illustrator,
    featured: false,
    category: "diseno",
  },
  {
    id: 35,
    name: "Photoshop",
    image: photoshop,
    featured: false,
    category: "diseno",
  },
];

export type Skill = (typeof skills)[number];
export type SkillName = Skill["name"];
