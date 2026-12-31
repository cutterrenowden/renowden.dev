import type { Metadata } from "next";

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  date: string;
  githubUrl?: string;
  paperUrl?: string;
  doiUrl?: string;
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
  {
    slug: "carl",
    title: "CARL: Collaborative Agent Reinforcement Learning",
    shortTitle: "CARL",
    subtitle: "Collaborative Agent Reinforcement Learning",
    date: "2026-12-21",
    githubUrl: "https://github.com/can2erol/CARL",
    paperUrl: "/projects/carl/paper.pdf",
  },
  {
    slug: "terminal-c",
    title: "Terminal.c: Unix Shell in C",
    shortTitle: "Terminal.c",
    subtitle: "Unix Shell in C",
    date: "2025-10-12",
    githubUrl: "https://github.com/cutterrenowden/Terminal.c",
  },
  {
    slug: "sn-2023jvj",
    title: "Photometric analysis of Type Ia Supernova 2023jvj",
    shortTitle: "SN 2023jvj",
    subtitle: "Photometric Analysis of a Type Ia Supernova",
    date: "2024-09-03",
    paperUrl: "/projects/sn-2023jvj/paper.pdf",
    doiUrl: "https://doi.org/10.59720/23-312",
  },
];

export function projectShareCard(
  title: string,
  description: string,
  url: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title: `${title} | Cutter Renowden`,
      description,
      url,
      siteName: "Cutter Renowden",
      type: "article",
    },
    twitter: { card: "summary_large_image" },
  };
}
