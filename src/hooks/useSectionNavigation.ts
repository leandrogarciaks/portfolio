import { useEffect } from "react";
import { initSectionNavigation } from "../lib/sectionNavigation";

export const useSectionNavigation = () => {
  useEffect(() => initSectionNavigation(), []);
};
