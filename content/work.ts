import type { Company, School } from "./types";

// Feeds the homepage, all three resume views and the PDF. Dates, order and the timeline are worked out for you.

// TODO: everything here is from January 2025. Add your current role and what you did since.
export const companies: Company[] = [
  {
    name: "Valsoft, Aspire Software",
    home: "Django product work and AI prototypes on DockMaster. Before that, a documentation chat, automatic first replies for support tickets and an AI analyst for the hospitality teams.",
    jobs: [
      {
        role: "Software developer",
        team: "DockMaster",
        from: "2024-04",
        points: [
          "Builds features and AI prototypes in a Django product used by marinas.",
          "Looks after servers, performance and releases with the wider team.",
        ],
        tools: "Django, Python, AWS, Redis, Postgres, Datadog",
      },
      {
        role: "AI backend developer",
        team: "Hospitality",
        from: "2023-10",
        to: "2024-04",
        points: [
          "Built a documentation chat for the support team.",
          "Automated first replies to tickets, with suggested fixes.",
          "Built an AI analyst that answers questions from reports.",
        ],
        tools: "FastAPI, OpenAI, Pinecone, Langchain, Docker",
      },
      {
        role: "API implementation engineer",
        place: "Valsoft, InnQuest",
        from: "2022-10",
        to: "2023-10",
        points: [
          "Built, tested and deployed hotel system integrations.",
          "Wrote tools that made it faster to find and explain issues.",
        ],
        tools: "Python, Postman, Selenium, Pandas",
      },
    ],
  },
  {
    name: "FlairsTech",
    home: "Built Quality AI from the first commit to the servers it ran on. It transcribes support calls, scores them, and cut review time by up to 80%.",
    jobs: [
      {
        role: "AI full-stack developer",
        team: "consultant",
        from: "2023-02",
        to: "2024-12", // TODO: is this the right end date?
        points: [
          "Built Quality AI, which transcribes and scores support calls.",
          "Cut review time by up to 80%.",
          "Handled everything: frontend, backend, models and servers.",
        ],
        tools: "SvelteKit, FastAPI, Whisper, Mistral, Postgres, AWS",
      },
    ],
  },
  {
    name: "Vodafone UK",
    home: "Looked after a team of 17 agents. Good training for writing software that support teams actually want to use.",
    jobs: [
      {
        role: "Resolution manager",
        from: "2019-11",
        to: "2022-10",
        points: ["Led a team of 17 agents in home broadband support.", "Worked with teams in Egypt, India and the UK."],
        tools: "People, mostly",
      },
    ],
  },
];

export const school: School = {
  role: "Electronics and Communication Engineering",
  short: "Engineering degree",
  place: "Higher Technological Institute",
  from: "2016-09",
  to: "2021-09",
  points: ["Bachelor’s degree, graded Very Good.", "Final project: an automated greenhouse, graded Excellent."],
  tools: "Arduino, C, networks",
};

export const resume = {
  intro: "Software developer in Cairo. I build AI features, web products and open source tools.",
  timelineTitle: "Ten years, one line",
  skills: [
    { name: "Languages", list: "Python, TypeScript, JavaScript, Go" },
    { name: "Web", list: "Django, FastAPI, Next.js, React, SvelteKit, Postgres, Redis" },
    { name: "AI", list: "OpenAI, Langchain, Whisper, vLLM, LiveKit, Pinecone" },
    { name: "Servers", list: "AWS, Azure, Docker, GitHub Actions, NGINX, Datadog" },
  ],
  spoken: "Arabic (native), English (professional)",
};
