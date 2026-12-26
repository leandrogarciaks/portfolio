import type { MouseEvent } from "react";
import { sectionPaths } from "../data/navigation";
import type { NavigationPath, SectionId } from "../data/navigation";

type NavigationHistoryMode = "push" | "replace" | "none";
type NavigationScrollBehavior = "instant" | "smooth";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function resolveSection(pathname: string): {
  sectionId: SectionId;
  path: NavigationPath;
} {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  for (const [sectionId, path] of Object.entries(sectionPaths) as [
    SectionId,
    NavigationPath,
  ][]) {
    if (path === normalized) {
      return { sectionId, path };
    }
  }

  return { sectionId: "inicio", path: sectionPaths.inicio };
}

function scrollToSection(
  sectionId: SectionId,
  behavior: NavigationScrollBehavior,
  shouldFocus: boolean,
) {
  const element = document.getElementById(sectionId);
  if (!element) return;

  element.scrollIntoView({
    block: "start",
    behavior: prefersReducedMotion() ? "instant" : behavior,
  });

  if (shouldFocus) {
    element.focus({ preventScroll: true });
  }
}

export function navigateToSection(
  sectionId: SectionId,
  options?: {
    history?: NavigationHistoryMode;
    behavior?: NavigationScrollBehavior;
  },
): void {
  const historyMode = options?.history ?? "push";
  const behavior = options?.behavior ?? "smooth";
  const path = sectionPaths[sectionId];

  if (historyMode !== "none" && window.location.pathname !== path) {
    if (historyMode === "push") {
      window.history.pushState(null, "", path);
    } else {
      window.history.replaceState(null, "", path);
    }
  }

  scrollToSection(sectionId, behavior, true);
}

export function handleSectionLinkClick(
  event: MouseEvent<HTMLAnchorElement>,
  sectionId: SectionId,
): void {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  event.preventDefault();
  navigateToSection(sectionId, { history: "push", behavior: "smooth" });
}

export function initSectionNavigation(): () => void {
  const previousScrollRestoration = window.history.scrollRestoration;
  window.history.scrollRestoration = "manual";

  const { sectionId, path } = resolveSection(window.location.pathname);

  if (window.location.pathname !== path) {
    window.history.replaceState(null, "", path);
  }

  scrollToSection(sectionId, "instant", false);

  const handlePopState = () => {
    const resolved = resolveSection(window.location.pathname);
    scrollToSection(resolved.sectionId, "instant", true);
  };

  window.addEventListener("popstate", handlePopState);

  return () => {
    window.removeEventListener("popstate", handlePopState);
    window.history.scrollRestoration = previousScrollRestoration;
  };
}
