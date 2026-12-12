// All copy for the site lives here. Keep it high level: what the work was and why it mattered.

export const site = {
  name: "Agnik Banerjee",
  first: "Agnik",
  last: "Banerjee",
  short: "A. Banerjee",
  url: "https://agnikbanerjee.com",
  description:
    "Portfolio of Agnik Banerjee, University of Maryland. AI agents, distributed systems and applied ML research.",
  school: "University of Maryland",
  email: "agnikulu@gmail.com",
  linkedin: "https://www.linkedin.com/in/agnikbanerjee/",
  github: "https://github.com/agnikulu",
};

export const nav = [
  { id: "about", label: "about" },
  { id: "interests", label: "interests" },
  { id: "work", label: "work" },
  { id: "research", label: "research" },
  { id: "travel", label: "travel" },
];

export type Icon = "agent" | "nodes" | "search" | "pipe" | "flask" | "pulse";

export const interests: {
  icon: Icon;
  title: string;
  text: string;
  href: string;
}[] = [
  {
    icon: "agent",
    title: "AI Agents & LLMs",
    text: "Agents that make real decisions, grounded in real data",
    href: "#tesla",
  },
  {
    icon: "nodes",
    title: "Distributed Systems",
    text: "Infrastructure that scales and stays efficient",
    href: "#aws",
  },
  {
    icon: "search",
    title: "Retrieval & RAG",
    text: "Answers people can trust, with the sources attached",
    href: "#booz",
  },
  {
    icon: "pipe",
    title: "Data Pipelines",
    text: "Turning messy sources into clean, usable signal",
    href: "#leo",
  },
  {
    icon: "flask",
    title: "Applied ML Research",
    text: "Peer-reviewed work on AI in healthcare",
    href: "#research",
  },
  {
    icon: "pulse",
    title: "Real-time Products",
    text: "End-to-end apps that react as the world changes",
    href: "#wikisurge",
  },
];

export const spotlight = {
  id: "tesla",
  co: "Tesla · Software Engineer Intern · Sep - Dec 2026",
  sw: "A",
  title: "gents for logistics",
  ctx: "Brought AI agents and vision models into how Tesla moves, repairs and supports its vehicles.",
  body: "I built agents that plan shipping routes the way experienced analysts do, models that read vehicle damage straight from photos, and guardrails that stop automated support workflows from firing when they shouldn't.",
  tags: [
    "AI agents",
    "knowledge graphs",
    "vision-language models",
    "fine-tuning",
  ],
  stats: [
    { n: "4M+", t: "shipments a year routed" },
    { n: "120K+", t: "damage claims auto-scored" },
    { n: "90%", t: "fewer false support workflow runs" },
  ],
  logo: { src: "/logos/tesla.svg", bg: "#E82127", alt: "Tesla logo", w: "30%" },
};

// A company mark shown centered on a brand-colored panel. `w` is the mark's width within the panel.
export type Logo = { src: string; bg: string; alt: string; w: string };

export type Kpi = { n: string; t: string; fill?: boolean };

export type Case = {
  id: string;
  co: string;
  sw: string;
  title: string;
  ctx: string;
  body: string;
  tags: string[];
  kpis?: Kpi[];
  tabs?: { key: string; label: string; kpis: Kpi[] }[];
  logo?: Logo;
  site?: { url: string; label: string; name: string; sub: string };
};

export const cases: Case[] = [
  {
    id: "aws",
    co: "Amazon Web Services · Software Engineer Intern · Jun - Aug 2026",
    sw: "S",
    title: "tress-testing Redshift",
    ctx: "Making sure the data warehouse behind 50K+ customers breaks in testing, not in production.",
    body: "I rebuilt how nightly stress tests share clusters so far more of them run each night, then used LLMs to invent new edge-case queries modeled on past crashes.",
    tags: ["distributed systems", "LLMs", "cloud infrastructure", "testing"],
    kpis: [
      { n: "8×", t: "test coverage", fill: true },
      { n: "30%", t: "more crashes found" },
      { n: "2.3M+", t: "machine hours / yr saved" },
    ],
    logo: { src: "/logos/aws.svg", bg: "#232F3E", alt: "AWS logo", w: "44%" },
  },
  {
    id: "leo",
    co: "Amazon Leo · Software Engineer (Contract) · Jan - May 2026",
    sw: "S",
    title: "eeing policy shifts early",
    ctx: "Helping a satellite internet team spot space-policy trends before they become news.",
    body: "I built a pipeline that reads thousands of policy and news documents every month, forecasts which topics are rising, and has Claude draft the report so analysts can spend their time on judgment.",
    tags: ["forecasting", "ETL", "LLM reporting"],
    kpis: [
      { n: "6 wks", t: "earlier signal", fill: true },
      { n: "15K+", t: "docs read / month" },
      { n: "5h → 30m", t: "report prep" },
    ],
    logo: {
      src: "/logos/amazon-leo.svg",
      bg: "#1A1033",
      alt: "Amazon Leo logo",
      w: "58%",
    },
  },
  {
    id: "booz",
    co: "Booz Allen Hamilton · Software Engineer (Contract) · Sep - Dec 2025",
    sw: "A",
    title: "nswers with sources",
    ctx: "Giving Medicaid auditors a faster way to find what policy actually says.",
    body: "I built a retrieval chatbot that only answers from the policy text it finds, shows exactly where each answer came from, and stays fast across tens of thousands of documents.",
    tags: ["RAG", "vector search", "LLMs"],
    kpis: [
      { n: "60%", t: "faster reviews", fill: true },
      { n: "95%", t: "citation accuracy" },
      { n: "<100ms", t: "retrieval" },
    ],
    logo: {
      src: "/logos/booz-allen.svg",
      bg: "#2ED3D7",
      alt: "Booz Allen Hamilton logo",
      w: "60%",
    },
  },
  {
    id: "wikisurge",
    co: "Personal project · wikisurge.net",
    sw: "B",
    title: "reaking news, live",
    ctx: "A live tracker that watches every Wikipedia edit and flags stories as they break.",
    body: "Edits stream in, trending pages rise in real time, sudden spikes get flagged and summarized by an LLM, and everything is searchable in a fraction of a second.",
    tags: ["streaming", "search", "real-time", "full stack"],
    tabs: [
      {
        key: "scale",
        label: "scale",
        kpis: [
          { n: "400K+", t: "edits a day", fill: true },
          { n: "2K+", t: "users" },
        ],
      },
      {
        key: "speed",
        label: "speed",
        kpis: [
          { n: "200ms", t: "p95 search", fill: true },
          { n: "3×", t: "faster" },
          { n: "50K+", t: "pages indexed" },
        ],
      },
      {
        key: "signal",
        label: "signal",
        kpis: [
          { n: "live", t: "spike detection", fill: true },
          { n: "LLM", t: "surge summaries" },
        ],
      },
    ],
    site: {
      url: "https://wikisurge.net",
      label: "wikisurge.net",
      name: "WikiSurge",
      sub: "Live Wikipedia trends",
    },
  },
];

export type Pub = { title: string; venue: string; year: string; href: string };

export const research: {
  roles: {
    logo: Logo;
    org: string;
    role: string;
    text: string;
    details: string[];
    tags: string[];
    pubs: Pub[];
    when: string;
    where: string;
  }[];
} = {
  roles: [
    {
      logo: {
        src: "/logos/ucsf.svg",
        bg: "#052049",
        alt: "UCSF logo",
        w: "74%",
      },
      org: "UCSF TECH Lab",
      role: "AI Research Assistant",
      text: "Predicting stress, cravings and blood pressure spikes from wearable data.",
      details: [
        "Showed that carefully built task-specific models can beat large foundation models at personalized stress prediction.",
        "Turned millions of minute-level wearable readings into a clean, reusable research pipeline.",
      ],
      tags: ["deep learning", "wearables", "health AI"],
      pubs: [
        {
          title:
            "Personalized modeling of stress and blood pressure reactivity using mobile health data",
          venue: "npj Mental Health Research",
          year: "2026",
          href: "https://www.nature.com/articles/s44184-026-00210-9",
        },
        {
          title:
            "Limited utility of consumer wearable APIs for predicting substance use and craving, despite model personalization",
          venue: "npj Biosensing",
          year: "2026",
          href: "https://www.nature.com/articles/s44328-026-00117-7",
        },
        {
          title:
            "Person-specific blood pressure spike modeling using wearable data across multiple temporal aggregation scales",
          venue: "HCII · Augmenting Cognition",
          year: "2026",
          href: "https://dl.acm.org/doi/10.1007/978-3-032-29548-4_15",
        },
      ],
      when: "Jun 2024 - May 2026",
      where: "Remote",
    },
    {
      logo: {
        src: "/logos/stanford-medicine.png",
        bg: "#FFFFFF",
        alt: "Stanford Medicine logo",
        w: "60%",
      },
      org: "Stanford Medicine",
      role: "AI Research Intern · The Wall Lab",
      text: "Real-time emotion recognition for an autism therapy app used by 10K+ families.",
      details: [
        "Shrank a facial expression model enough to run entirely on a phone, so therapy video never leaves the device.",
        "Explored federated learning so the model could keep improving without collecting anyone's raw data.",
      ],
      tags: ["on-device ML", "privacy", "mobile"],
      pubs: [
        {
          title:
            "Training and profiling a pediatric facial expression classifier for children on mobile devices",
          venue: "JMIR Formative Research",
          year: "2023",
          href: "https://formative.jmir.org/2023/1/e39917",
        },
      ],
      when: "Jun 2021 - May 2023",
      where: "Stanford, CA",
    },
  ],
};

export type TravelPhoto = {
  src: string;
  w: number;
  h: number;
  title: string;
  place: string;
  when: string;
};

// Italy (🇮🇹 album). Ordered so neighbouring frames (and the loop seam) never repeat a place.
// Files are resized and stripped of location metadata.
export const travel: { trip: string; photos: TravelPhoto[] } = {
  trip: "Italy",
  photos: [
    {
      src: "/travel/italy/italy-6081.jpg",
      w: 1600,
      h: 1200,
      title: "Arms out over the coast",
      place: "Path of the Gods",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6299.jpg",
      w: 1200,
      h: 1600,
      title: "Climbing the stairs",
      place: "Positano",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6096.jpg",
      w: 1600,
      h: 1200,
      title: "Halfway up the trail",
      place: "Path of the Gods",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-2177.jpg",
      w: 1200,
      h: 1600,
      title: "Flowers on the steps",
      place: "Positano",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6366.jpg",
      w: 1200,
      h: 1600,
      title: "Colosseum, from the gardens",
      place: "Rome",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6796.jpg",
      w: 1200,
      h: 1600,
      title: "Lunch with a view",
      place: "Positano",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6144.jpg",
      w: 1600,
      h: 1200,
      title: "Cliffside selfie",
      place: "Path of the Gods",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6618.jpg",
      w: 1200,
      h: 1600,
      title: "Pebble beach",
      place: "Capri",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-2178.jpg",
      w: 1600,
      h: 1200,
      title: "Sunset on the sand",
      place: "Positano",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6410.jpg",
      w: 1600,
      h: 1200,
      title: "Under the colonnade",
      place: "Rome",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6160.jpg",
      w: 1200,
      h: 1600,
      title: "Looking down the coastline",
      place: "Path of the Gods",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6330.jpg",
      w: 1200,
      h: 1600,
      title: "Spiaggia Grande",
      place: "Positano",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6436.jpg",
      w: 1600,
      h: 1200,
      title: "Over the rooftops",
      place: "Rome",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-1785.jpg",
      w: 900,
      h: 1600,
      title: "Old town after dark",
      place: "Matera",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6209.jpg",
      w: 1200,
      h: 1600,
      title: "The railing lookout",
      place: "Path of the Gods",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-2180.jpg",
      w: 1200,
      h: 1600,
      title: "Cliffs above the sea",
      place: "Capri",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6331.jpg",
      w: 1200,
      h: 1600,
      title: "One last walk",
      place: "Positano",
      when: "Mar 2026",
    },
    {
      src: "/travel/italy/italy-6450.jpg",
      w: 1600,
      h: 1200,
      title: "Two of us, above the city",
      place: "Rome",
      when: "Mar 2026",
    },
  ],
};

// Places on the travel map. Each one counts as one stop: its country is tinted and it gets a pin
// at `pin`, labelled with `region` ("Name · When"). `code` is the Natural Earth ADM0_A3 code
// (usually the ISO 3166 alpha-3 code), which is how components/atlas-data.ts keys countries.
export type Visit = {
  code: string;
  country: string;
  region: string;
  pin: { lat: number; lon: number };
};

export const visits: Visit[] = [
  {
    code: "ITA",
    country: "Italy",
    region: "Southern Italy · Mar 2026",
    pin: { lat: 40.8518, lon: 14.2681 },
  }, // pin on Naples
];
