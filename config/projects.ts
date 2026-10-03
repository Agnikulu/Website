import { ValidCategory, ValidSkills } from "./constants";

export interface ProjectInterface {
  id: string;
  name: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  publicationLink?: string;
  techStack: (ValidSkills | string)[];
  descriptionBullets: string[];
}

export const projects: ProjectInterface[] = [
  {
    id: "wikisurge",
    name: "WikiSurge",
    category: ["Full Stack", "Systems", "Data Engineering"],
    shortDescription:
      "Live Wikipedia trend tracker streaming 400K+ daily edits through Go and Kafka to detect breaking news as it happens.",
    websiteLink: "https://wikisurge.net",
    techStack: [
      "Go",
      "Kafka",
      "Elasticsearch",
      "Redis",
      "React",
      "WebSockets",
      "Grafana",
      "Prometheus",
    ],
    descriptionBullets: [
      "Built a live Wikipedia trend tracker in Go for 2K+ users, streaming 400K+ daily edits via Kafka into per-page counters",
      "Served search on 50K+ pages at 200ms p95 (3× faster) by indexing by day so queries skip old data, and caching in Redis",
      "Detected breaking news by flagging sliding-window edit-rate spikes per page, then summarizing each surge with an LLM",
    ],
  },
  {
    id: "guesswhat",
    name: "GuessWhat?",
    category: ["AI/ML", "Mobile Dev"],
    shortDescription:
      "A Stanford University research game for families with children ages 3-12. Uses AI to analyze children's behavioral expressions from home video to aid autism research.",
    websiteLink: "https://formative.jmir.org/2023/1/e39917",
    techStack: ["Python", "Java", "Kotlin", "TensorFlow Lite", "Android"],
    descriptionBullets: [
      "Shipped an on-device facial expression classifier to 10K+ Android users, so therapy-session video never leaves the phone",
      "Shrank the model 14× at a 1.12% accuracy cost by quantizing weights to 8-bit integers and pruning near-zero ones in TFLite",
      "Built a Flower federated learning pipeline that keeps raw data on-device and shares only model weights, raising accuracy by 8%",
    ],
  },
];

export const featuredProjects = projects.slice(0, 2);
