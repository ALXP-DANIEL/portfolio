import type { Project } from "@/types/project";

export const isLocalHref = (href: string) =>
  href.startsWith("/") || href.startsWith("#") || href.startsWith("?");

/** Frameable live sites open inside the portfolio's shell; others leave. */
export const openHref = (project: Project) =>
  project.embeddable
    ? `/work/${project.slug}/live`
    : (project.actions.open ?? "");
