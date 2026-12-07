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

export interface skill {
  id: number;
  name: string;
  image: string;
}

export const skills = [
  { id: 1, name: "React", image: react },
  { id: 2, name: "JavaScript", image: javaScript },
  { id: 3, name: "Magento", image: magento },
  { id: 4, name: "HTML 5", image: HTML5 },
  { id: 5, name: "CSS3", image: css3 },
  { id: 6, name: "Sass", image: sass },
  { id: 7, name: "Tailwind CSS", image: tailwind },
  { id: 8, name: "Git", image: git },
  { id: 9, name: "TypeScript", image: typescript },
  { id: 10, name: "shadcn / ui", image: shadcn_ui },
  { id: 11, name: "Python", image: python },
  { id: 12, name: "Node Js", image: nodejs },
  { id: 13, name: "FastAPI", image: fastapi },
];

export type Skill = (typeof skills)[number];
export type SkillName = Skill["name"];
