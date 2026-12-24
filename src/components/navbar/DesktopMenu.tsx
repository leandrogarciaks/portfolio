import type { navigationLink } from "../../data/navigation";

interface desktopMenuProps {
  links: navigationLink[];
}

export const DesktopMenu = ({ links }: desktopMenuProps) => {
  return (
    <div className="desktop-menu hidden md:block">
      <ul className="flex items-center gap-8">
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={link.url}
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
