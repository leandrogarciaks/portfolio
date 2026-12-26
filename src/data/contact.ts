import cvFile from "../assets/file/cv_leandro_lucas_garcia_kristeff_secoff.pdf";

export interface SocialLink {
  id: "github" | "linkedin" | "email";
  name: string;
  href: string;
  external: boolean;
}

export const CONTACT_EMAIL = "garcia.leandrolucas@gmail.com";
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    name: "GitHub",
    href: "https://github.com/leandrogarciaks",
    external: true,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/leandrogarciaks/",
    external: true,
  },
  {
    id: "email",
    name: "Email",
    href: CONTACT_EMAIL_HREF,
    external: false,
  },
];

export const cvDownload = {
  href: cvFile,
  downloadName: "CV-Leandro-Garcia-Kristeff-Secoff.pdf",
} as const;
