import { navigationLinks } from "../../data/navigation";
import { DesktopMenu } from "./DesktopMenu";
import { MobileMenu } from "./MobileMenu";
export const Navbar = () => {
  return (
    <>
      <nav className="bg-charcoal text-dark-text border-b-border/10 sticky top-0 z-50 w-full border-b px-5 py-5 sm:py-5">
        <div className="flex items-center justify-between">
          <div className="image-logo">
            <h3>
              Leandro.<span className="text-lime font-bold">Frontend</span>
            </h3>
          </div>
          <DesktopMenu links={navigationLinks} />
          <MobileMenu links={navigationLinks} />
        </div>
      </nav>
    </>
  );
};
