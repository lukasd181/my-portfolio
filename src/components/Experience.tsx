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
    dates: "Apr 2025 - Aug 2026",
    summary:
      "I worked on Success Hub, a tool that helps Walmart Marketplace sellers grow their business. I owned Bulk Actions and Credit Program end to end: changing how sellers see recommendations, building a credit progress dashboard, and adding Mixpanel tracking that other teams used for GMV decisions. I worked closely with product, design, and backend, and the features we shipped reached tens of thousands of active sellers.",
    tech: ["TypeScript", "React", "GraphQL", "React Query", "Mixpanel"],
  },
  {
    company: "BeaconFire Inc.",
    title: "Software Engineer",
    dates: "Jun 2024 - Apr 2025",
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
    dates: "Jun 2022 - Aug 2022",
    summary:
      "I helped with research on stock price prediction. That meant speeding up how we processed historical candlestick data so models trained faster, and building a Kafka pipeline so LSTM and time-series models could work off near-real-time market data.",
    tech: ["Python", "Kafka", "LSTM", "Multiprocessing"],
  },
  {
    company: "Solazu Co., Ltd",
    title: "Software Engineering Intern",
    dates: "Dec 2020 - Jul 2021",
    summary:
      "I replaced a polling-based REST signal system with Kafka so ML trade signals could go out in real time. I also built a Flask and MongoEngine service that pulled in trade data automatically, which saved the team a lot of manual monitoring.",
    tech: ["Python", "Flask", "MongoDB", "Kafka"],
  },
];

const Experience = () => {
  return (
    <section
      id="exp"
      aria-labelledby="exp-heading"
      className="flex flex-col gap-8 p-4"
    >
      <h2 id="exp-heading" className="text-lg text-gray-400">
        Experience
      </h2>

      <div className="flex flex-col">
        {jobs.map((job, index) => (
          <div
            key={job.company}
            className={`flex flex-col gap-3 ${index > 0 ? "mt-8 border-t border-gray-200 pt-8" : ""}`}
          >
            <div className="flex flex-col gap-1">
              <p className="text-sm text-gray-400">{job.dates}</p>
              <h3 className="font-medium">
                {job.title} · {job.company}
              </h3>
            </div>
            <p className="leading-relaxed text-gray-700">{job.summary}</p>
            <ul className="flex flex-row flex-wrap gap-2">
              {job.tech.map((item) => (
                <li
                  key={item}
                  className="rounded-md bg-blue-50 px-2 py-0.5 text-sm font-medium text-blue-600"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <a
        href="/hung-duong-resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-medium text-blue-600 transition-colors duration-150 hover:text-blue-800"
      >
        View resume
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={16}
          height={16}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        </svg>
      </a>
    </section>
  );
};

export default Experience;
