import { useState } from "react";
import type { navigationLink } from "../../data/navigation";
import { AnimatePresence, motion } from "motion/react";

interface mobileMenuProps {
  links: navigationLink[];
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

  const handleOnClick = () => {
    console.log({ isActive });
    setIsActive(!isActive);
  };

  return (
    <>
      <div className="mobile-menu md:hidden">
        <button className="cursor-pointer" onClick={handleOnClick}>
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
              data-tsd-source="/src/components/portfolio/shell.tsx:9:705"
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
              data-tsd-source="/src/components/portfolio/shell.tsx:9:700"
            >
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          )}
        </button>

        <AnimatePresence>
          {isActive && (
            <motion.div
              className="mobile-overlay"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <motion.ul className="mobile-links">
                <button
                  onClick={handleOnClick}
                  className="cursor-pointer rounded-full border border-white p-2.5 transition-all hover:rotate-90 hover:duration-500"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    height="24px"
                    width="24px"
                    fill="#e3e3e3"
                  >
                    <path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z" />
                  </svg>
                </button>
                {links.map((link) => (
                  <motion.li key={link.url} variants={itemVariants}>
                    <a href={link.url} onClick={handleOnClick}>
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
