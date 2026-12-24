import { navigationLinks } from "../../data/navigation";
import { DesktopMenu } from "./DesktopMenu";
import { MobileMenu } from "./MobileMenu";

export const Navbar = () => {
  return (
    <nav className="bg-charcoal text-dark-text border-b-border/10 sticky top-0 z-50 w-full border-b">
      <div className="mx-auto flex h-20 w-full max-w-[75rem] items-center justify-between px-5">
        <a
          href="#inicio"
          className="text-dark-text focus-visible:outline-focus font-mono text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Leandro<span className="text-lime">.dev</span>
        </a>
        <DesktopMenu links={navigationLinks} />
        <MobileMenu links={navigationLinks} />
      </div>
    </nav>
  );
};
