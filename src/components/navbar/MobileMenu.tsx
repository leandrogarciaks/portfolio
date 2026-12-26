import { useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import type { NavigationLink, SectionId } from "../../data/navigation";
import { handleSectionLinkClick } from "../../lib/sectionNavigation";
import { AnimatePresence, motion } from "motion/react";

interface mobileMenuProps {
  links: NavigationLink[];
}

const menuVariants = {
  closed: {
    opacity: 0,
  },
  open: {
    opacity: 1,
    transition: {
      duration: 0.3,
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  closed: {
    opacity: 0,
    y: 30,
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};

export const MobileMenu = ({ links }: mobileMenuProps) => {
  const [isActive, setIsActive] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const previousOverflowRef = useRef<{
    html: string;
    body: string;
  } | null>(null);

  const lockScroll = () => {
    if (previousOverflowRef.current) return;

    previousOverflowRef.current = {
      html: document.documentElement.style.overflow,
      body: document.body.style.overflow,
    };
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  };

  const unlockScroll = () => {
    if (!previousOverflowRef.current) return;

    document.documentElement.style.setProperty(
      "overflow",
      previousOverflowRef.current.html,
    );
    document.body.style.setProperty(
      "overflow",
      previousOverflowRef.current.body,
    );
    previousOverflowRef.current = null;
  };

  const handleOpen = () => {
    lockScroll();
    setIsActive(true);
  };

  const handleClose = () => {
    unlockScroll();
    setIsActive(false);
    menuButtonRef.current?.focus();
  };

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId,
  ) => {
    unlockScroll();
    setIsActive(false);
    handleSectionLinkClick(event, sectionId);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      handleClose();
    }
  };

  return (
    <div className="flex md:hidden" onKeyDown={handleKeyDown}>
      <button
        ref={menuButtonRef}
        type="button"
        aria-label="Abrir menú"
        aria-expanded={isActive}
        aria-controls="mobile-navigation"
        onClick={handleOpen}
        className="text-dark-text focus-visible:outline-focus cursor-pointer rounded-sm p-2 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {!isActive ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-menu"
            aria-hidden="true"
          >
            <path d="M4 5h16"></path>
            <path d="M4 12h16"></path>
            <path d="M4 19h16"></path>
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-x"
            aria-hidden="true"
          >
            <path d="M18 6 6 18"></path>
            <path d="m6 6 12 12"></path>
          </svg>
        )}
      </button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            className="bg-charcoal text-dark-text fixed inset-0 z-50 flex items-center justify-center overflow-hidden overscroll-none"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="flex flex-col items-center gap-8">
              <button
                type="button"
                autoFocus
                aria-label="Cerrar menú"
                onClick={handleClose}
                className="text-dark-text border-dark-text/20 focus-visible:outline-focus cursor-pointer rounded-full border p-2.5 transition-all hover:rotate-90 hover:duration-500 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  height="24px"
                  width="24px"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z" />
                </svg>
              </button>
              <motion.ul className="flex list-none flex-col items-center gap-8 p-0">
                {links.map((link) => (
                  <motion.li key={link.path} variants={itemVariants}>
                    <a
                      href={link.path}
                      onClick={(event) =>
                        handleLinkClick(event, link.sectionId)
                      }
                      className="text-dark-text hover:text-lime focus-visible:outline-focus rounded-sm text-3xl font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
