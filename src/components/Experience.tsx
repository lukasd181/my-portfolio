import Flame from "./Flame";
import { ExternalLink } from "./icons";

type Job = {
  company: string;
  title: string;
  dates: string;
  summary: string;
  tech: string[];
};

const jobs: Job[] = [
  {
    company: "Walmart Global Tech",
    title: "Software Engineer",
    dates: "Apr 2025 – Aug 2026",
    summary:
      "I worked on Success Hub, a tool that helps Walmart Marketplace sellers grow their business. I owned Bulk Actions and Credit Program end to end: changing how sellers see recommendations, building a credit progress dashboard, and adding Mixpanel tracking that other teams used for GMV decisions. I worked closely with product, design, and backend, and the features we shipped reached tens of thousands of active sellers.",
    tech: ["TypeScript", "React", "GraphQL", "React Query", "Mixpanel"],
  },
  {
    company: "BeaconFire Inc.",
    title: "Software Engineer",
    dates: "Jun 2024 – Apr 2025",
    summary:
      "I built a full-stack Employee Management Portal for onboarding, OPT visa tracking, housing, and HR approvals. I also spent a lot of time on performance, getting LCP down from 4s to 2s, and set up token-gated registration with JWT auth and role-based access for HR and employee routes.",
    tech: [
      "JavaScript",
      "TypeScript",
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express",
    ],
  },
  {
    company: "Union College",
    title: "Research Assistant",
    dates: "Jun 2022 – Aug 2022",
    summary:
      "I helped with research on stock price prediction. That meant speeding up how we processed historical candlestick data so models trained faster, and building a Kafka pipeline so LSTM and time-series models could work off near-real-time market data.",
    tech: ["Python", "Kafka", "LSTM", "Multiprocessing"],
  },
  {
    company: "Solazu Co., Ltd",
    title: "Software Engineering Intern",
    dates: "Dec 2020 – Jul 2021",
    summary:
      "I replaced a polling-based REST signal system with Kafka so ML trade signals could go out in real time. I also built a Flask and MongoEngine service that pulled in trade data automatically, which saved the team a lot of manual monitoring.",
    tech: ["Python", "Flask", "MongoDB", "Kafka"],
  },
];

const Experience = () => {
  return (
    <section
      id="exp"
      className="flex scroll-mt-16 flex-col gap-8 p-4 lg:scroll-mt-12"
    >
      <div className="flex items-center gap-2">
        <h2 className="squiggle-text font-mono text-xs tracking-widest text-muted uppercase">
          Experience
        </h2>
        <Flame />
      </div>
      <div className="flex flex-col gap-12">
        {jobs.map((job) => (
          <article key={job.company} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <p className="font-mono text-[13px] text-muted tabular-nums">
                {job.dates}
              </p>
              <h3 className="font-medium">
                {job.title} <span className="text-muted">·</span>{" "}
                {job.company}
              </h3>
            </div>
            <p className="leading-relaxed">{job.summary}</p>
            <p className="font-mono text-[13px] text-muted">
              {job.tech.join(" · ")}
            </p>
          </article>
        ))}
      </div>

      <a
        href="/hung-duong-resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-fit items-center gap-1.5 font-medium text-accent underline-offset-4 hover:underline"
      >
        View resume
        <ExternalLink />
      </a>
    </section>
  );
};

export default Experience;
