import type { NavigationLink } from "../../data/navigation";
import { handleSectionLinkClick } from "../../lib/sectionNavigation";

interface desktopMenuProps {
  links: NavigationLink[];
}

export const DesktopMenu = ({ links }: desktopMenuProps) => {
  return (
    <div className="desktop-menu hidden md:block">
      <ul className="flex items-center gap-8">
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={link.path}
              onClick={(event) =>
                handleSectionLinkClick(event, link.sectionId)
              }
              className="text-muted-dark hover:text-dark-text focus-visible:outline-focus rounded-sm transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
