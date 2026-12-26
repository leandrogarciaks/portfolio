export type ButtonSecondaryTheme = "dark" | "light";

export const buttonBase =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 text-base transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:w-auto";

export const buttonSecondaryThemes: Record<ButtonSecondaryTheme, string> = {
  dark: "border-border/40 text-dark-text hover:border-lime hover:text-lime border",
  light:
    "border-border text-primary-text hover:border-lime hover:bg-pale-green border",
};

export const buttonSecondaryDisabled =
  "border-border text-secondary-text cursor-not-allowed border";

export const actionButtonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export const actionButtonVariants: Record<"ghost" | "outline", string> = {
  ghost: "text-primary-text hover:bg-pale-green",
  outline:
    "border-border text-primary-text hover:border-lime hover:bg-pale-green border",
};

export const actionButtonDisabled =
  "border border-border text-secondary-text cursor-not-allowed";
