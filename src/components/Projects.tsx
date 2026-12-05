import Flame from "./Flame";
import { ExternalLink } from "./icons";

type Project = {
  name: string;
  tagline: string;
  year: string;
  summary: string;
  tech: string[];
  links: { label: string; href: string }[];
};

const projects: Project[] = [
  {
    name: "Vizier",
    tagline: "a Civ 6 coach built on Claude",
    year: "2026",
    summary:
      "I built an MCP server that connects Claude to a live game of Civilization VI and turns it into a coach for the human player. Each turn it reads the game, checks it against 28 rules drawn from benchmark research and pro players, and points out the three things that matter most, with exact numbers and only what the player could see. It never makes a move for you. It has 19 MCP tools and 117 tests running on macOS, Windows, and Linux, and its game rules are verified by reverse-engineering the game's own database.",
    tech: ["Python", "Lua", "MCP", "Claude"],
    links: [{ label: "GitHub", href: "https://github.com/lukasd181/vizier" }],
  },
  {
    name: "Clash",
    tagline: "a social app for martial artists",
    year: "2025",
    summary:
      "A place for fighters and clubs to find each other, still in progress. The data model covers fighters with their style and weight division, clubs and their activities, and user locations for finding people nearby. So far I've built the Express and MongoDB API, with JWT sign-up and login, hashed passwords, and request validation. The React frontend is next.",
    tech: ["TypeScript", "React", "Node.js", "Express", "MongoDB"],
    links: [
      { label: "Frontend", href: "https://github.com/lukasd181/clash-fe" },
      { label: "Backend", href: "https://github.com/lukasd181/clash-be" },
    ],
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="flex scroll-mt-16 flex-col gap-8 p-4 lg:scroll-mt-12"
    >
      <div className="flex items-center gap-2">
        <h2 className="squiggle-text font-mono text-xs tracking-widest text-muted uppercase">
          Projects
        </h2>
        <Flame />
      </div>
      <div className="flex flex-col gap-12">
        {projects.map((project) => (
          <article key={project.name} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <p className="font-mono text-[13px] text-muted tabular-nums">
                {project.year}
              </p>
              <h3 className="font-medium">
                {project.name} <span className="text-muted">·</span>{" "}
                {project.tagline}
              </h3>
            </div>
            <p className="leading-relaxed">{project.summary}</p>
            <p className="font-mono text-[13px] text-muted">
              {project.tech.join(" · ")}
            </p>
            <div className="flex gap-5">
              {project.links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 font-medium text-accent underline-offset-4 hover:underline"
                >
                  {label}
                  <ExternalLink />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
