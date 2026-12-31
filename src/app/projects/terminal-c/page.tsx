import type { Metadata } from "next";
import Link from "next/link";
import { TerminalDemo } from "@/components/projects/terminal-demo";
import { PROJECTS, projectShareCard } from "@/lib/projects";

const project = PROJECTS.find((p) => p.slug === "terminal-c")!;

const metaDescription =
  "Working Bash terminal written in C that handles forking, background jobs, process handling, user input, command history navigation, and more.";

export const metadata: Metadata = {
  title: project.shortTitle,
  description: metaDescription,
  alternates: { canonical: `/projects/${project.slug}` },
  ...projectShareCard(project.shortTitle, metaDescription, `/projects/${project.slug}`),
};

const BUILTINS = ["cd", "exit", "help", "jobs", "fg", "bg", "history"];

const FEATURES = [
  "Pipes (|)",
  "Command chaining (;)",
  "Logical operators (&&, ||)",
  "Background jobs (&)",
  "Quoted arguments ('...', \"...\")",
  "Signals (Ctrl-C, Ctrl-Z)",
  "Command history",
  "External commands",
];

export default function TerminalCPage() {
  return (
    <article className="mx-auto max-w-[1040px] px-6 pt-4 pb-24 md:px-10 md:pt-10 md:pb-36">
      <header className="mx-auto max-w-[680px]">
        <div className="text-center">
          <h1 className="text-[36px] font-medium leading-[1.15] tracking-tight text-ink md:text-[44px]">
            {project.shortTitle}
          </h1>
          <p className="mt-2.5 text-[18px] font-normal leading-[1.4] tracking-tight text-ink-muted md:text-[21px]">
            {project.subtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-ink-faint">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="link-rule text-ink-muted transition-colors duration-300 hover:text-ink"
            >
              GitHub
            </a>
            <span aria-hidden>·</span>
            <a
              href={`${project.githubUrl}/blob/main/shell.c`}
              target="_blank"
              rel="noreferrer"
              className="link-rule text-ink-muted transition-colors duration-300 hover:text-ink"
            >
              shell.c
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-[15.5px] leading-[1.75] text-ink-muted">
          Working Bash terminal written in C that handles forking, background jobs, process handling, user input,
          command history navigation, and more.
        </p>
      </header>

      <div className="mx-auto max-w-[820px]">
        <TerminalDemo />
      </div>

      <div className="mx-auto max-w-[680px] space-y-12 text-[15.5px] leading-[1.78] text-ink">
        <section className="grid grid-cols-1 gap-10 border-t border-rule pt-8 sm:grid-cols-2">
          <div>
            <h2 className="label text-ink-faint">Built-ins</h2>
            <ul className="mt-4 space-y-1.5 font-mono text-[13.5px] text-ink">
              {BUILTINS.map((cmd) => (
                <li key={cmd}>{cmd}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="label text-ink-faint">Supported</h2>
            <ul className="mt-4 space-y-1.5 text-[14.5px] text-ink">
              {FEATURES.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-8 text-[13px]">
          <Link
            href="/projects"
            className="link-rule text-ink-muted transition-colors duration-300 hover:text-ink"
          >
            ← Projects
          </Link>
          <div className="flex items-center gap-5 text-ink-muted">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="link-rule transition-colors duration-300 hover:text-ink"
            >
              GitHub
            </a>
            <a
              href={`${project.githubUrl}/blob/main/shell.c`}
              target="_blank"
              rel="noreferrer"
              className="link-rule transition-colors duration-300 hover:text-ink"
            >
              shell.c
            </a>
          </div>
        </footer>
      </div>
    </article>
  );
}
