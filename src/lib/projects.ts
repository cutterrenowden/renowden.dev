import type { Metadata } from "next";

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  date: string;
  githubUrl: string;
  paperUrl?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "pickoff-inference",
    title: "Caught Leaning: Sequential Bayesian Inference of Pickoff Tells from Broadcast Video",
    shortTitle: "Caught Leaning",
    subtitle: "Sequential Bayesian Inference of Pickoff Tells from Broadcast Video",
    date: "2026-12-22",
    githubUrl: "https://github.com/cutterrenowden/Pickoff-Inference",
    paperUrl: "/projects/pickoff-inference/report.pdf",
  },
];

export function projectShareCard(
  title: string,
  description: string,
  url: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title: `${title} — Cutter Renowden`,
      description,
      url,
      siteName: "Cutter Renowden",
      type: "article",
    },
    twitter: { card: "summary_large_image" },
  };
}
