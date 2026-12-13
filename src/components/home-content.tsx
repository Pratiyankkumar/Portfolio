import type { ReactNode } from "react";
import { portfolio } from "@/data/portfolio";
import { ThemeToggle } from "@/components/theme-toggle";

const techLabels: Record<keyof typeof portfolio.tech, string> = {
  mostly: "Mostly",
  ai: "AI",
  also: "Also",
};

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-rule underline-offset-4 hover:decoration-foreground"
    >
      {children}
    </a>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="font-medium">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function HomeContent() {
  const { links } = portfolio;
  const techKeys = Object.keys(portfolio.tech) as (keyof typeof portfolio.tech)[];

  return (
    <main className="column py-16 text-base leading-7 md:py-24">
      <header className="flex items-baseline justify-between gap-6">
        <div>
          <h1 className="font-medium">{portfolio.name}</h1>
          <p className="text-muted">{portfolio.tagline}</p>
        </div>
        <ThemeToggle />
      </header>

      <p className="mt-10">{portfolio.about}</p>

      <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
        <A href={links.linkedin}>LinkedIn</A>
        <A href={links.github}>GitHub</A>
        <A href={links.x}>X</A>
        <A href={links.resume}>Résumé</A>
      </p>

      <Section title="Experience">
        <ul className="space-y-6">
          {portfolio.experience.map((job) => (
            <li key={job.company}>
              <p>
                <A href={job.url}>{job.company}</A>
              </p>
              {job.roles.map((role) => (
                <p key={role.title} className="text-muted">
                  {role.title} · {role.period}
                </p>
              ))}
              <p className="mt-1">{job.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Projects">
        <ul className="space-y-4">
          {portfolio.projects.map((p) => (
            <li key={p.name}>
              <p className="flex flex-wrap gap-x-5">
                <A href={p.live}>{p.name}</A>
                {"github" in p ? (
                  <span className="text-muted">
                    <A href={p.github}>Source</A>
                  </span>
                ) : null}
              </p>
              <p className="text-muted">{p.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Open source">
        <ul className="space-y-4">
          {portfolio.contributions.map((c) => (
            <li key={c.name}>
              <p className="flex flex-wrap gap-x-5">
                <A href={c.url}>{c.name}</A>
                <span className="text-muted">
                  <A href={c.proof.url}>{c.proof.label}</A>
                </span>
              </p>
              <p className="text-muted">{c.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Tech">
        <dl className="space-y-2 sm:space-y-1">
          {techKeys.map((key) => (
            <div key={key} className="sm:flex sm:gap-6">
              <dt className="shrink-0 text-muted sm:w-16">{techLabels[key]}</dt>
              <dd>{portfolio.tech[key].join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </main>
  );
}
