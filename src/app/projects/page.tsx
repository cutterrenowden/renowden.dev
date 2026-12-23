import type { Metadata } from "next";
import Link from "next/link";
import { PROJECTS, projectShareCard } from "@/lib/projects";

const description = "Projects by Cutter Renowden.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  ...projectShareCard("Projects", description, "/projects"),
};

const formatDate = (iso: string) => iso.replaceAll("-", "");

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 pt-6 pb-24 md:px-10 md:pt-14 md:pb-36">
      <h1 className="sr-only">Projects</h1>
      <ul className="border-t border-rule">
        {PROJECTS.map((project) => (
          <li key={project.slug} className="border-b border-rule">
            <Link
              href={`/projects/${project.slug}`}
              className="group flex flex-wrap items-baseline gap-x-3 gap-y-1 py-6"
            >
              <span className="text-[22px] tracking-tight">
                <span className="link-rule font-medium text-ink">{project.shortTitle}:</span>{" "}
                <span className="font-normal text-ink-muted">{project.subtitle}</span>
              </span>
              <span className="ml-auto text-[13px] text-ink-faint tabular-nums">
                {formatDate(project.date)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
