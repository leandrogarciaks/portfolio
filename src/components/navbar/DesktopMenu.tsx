import type { navigationLink } from "../../data/navigation";

interface desktopMenuProps {
  links: navigationLink[];
}

export const DesktopMenu = ({ links }: desktopMenuProps) => {
  return (
    <>
      <div className="desktop-menu hidden md:block">
        <ul className="flex items-center gap-8">
          {links.map((link) => (
            <li key={link.id}>
              <a href={link.url}>{link.name}</a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
