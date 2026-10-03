import { ValidSkills } from "./constants";

export interface CareerExperienceInterface {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  skills: (ValidSkills | string)[];
  companyUrl?: string;
  logo?: string;
}

export const careerExperiences: CareerExperienceInterface[] = [
  {
    id: "tesla",
    position: "Software Engineer Intern",
    company: "Tesla",
    location: "Fremont, CA",
    startDate: new Date("2026-08-01"),
    endDate: "Present",
    description: [
      "• Automated routing for 4M+ shipments/year with LangGraph agents that match analysts' route choices 75% of the time, pulling candidates from a Neo4j graph of shipping lanes via MCP and ranking them by cost, transit time, and carrier history",
      "• Auto-scored 120K+ vehicle damage claims at 0.85 AUC by LoRA fine-tuning a vision-language model on 2M+ labeled claim photos with Hugging Face PEFT and Accelerate, tracking each run in MLflow",
      "• Cut 90% of false support-ticket workflow runs with a Go rules engine that checks ticket fields against preconditions before firing",
    ],
    skills: ["Python", "Go", "LangGraph", "MCP", "Neo4j", "Hugging Face", "PEFT", "LoRA", "MLflow"],
    companyUrl: "https://www.tesla.com",
    logo: "/career/tesla.jpg",
  },
  {
    id: "aws",
    position: "Software Engineer Intern",
    company: "Amazon Web Services",
    location: "Palo Alto, CA",
    startDate: new Date("2026-06-01"),
    endDate: new Date("2026-08-31"),
    description: [
      "• Increased coverage of nightly stress tests for AWS Redshift (50K+ customers) by 8× with a Python scheduler that runs tests concurrently as lightweight greenlets on a shared pool of clusters instead of reserving one cluster per test",
      "• Developed an LLM-based SQL generator on Amazon Bedrock that surfaced 30% more crashes than existing tests by creating edge-case variants of past crash-inducing queries, grounded in table schemas",
      "• Saved a projected 2.3M+ machine hours/year by tracking instances in DynamoDB and reassigning idle ones to queued tests",
    ],
    skills: ["Python", "AWS", "Redshift", "Amazon Bedrock", "DynamoDB", "SQL", "LLMs"],
    companyUrl: "https://aws.amazon.com",
    logo: "/career/aws.jpg",
  },
  {
    id: "amazon",
    position: "Software Engineer, Contract",
    company: "Amazon Leo",
    location: "Arlington, VA",
    startDate: new Date("2026-01-01"),
    endDate: new Date("2026-05-31"),
    description: [
      "• Flagged space-policy trends 6 weeks before manual review by forecasting weekly counts of KeyBERT keywords with Chronos",
      "• Built a biweekly Selenium ETL that scrapes policy and news sites, de-dupes articles, and extracts text from 15K+ docs/month",
      "• Cut report prep from 5 hours to 30 min with a dashboard where Claude drafts reports from topics, forecasts, and sources",
    ],
    skills: ["Python", "Selenium", "KeyBERT", "Chronos", "Claude API", "ETL", "React"],
    companyUrl: "https://www.amazon.com",
    logo: "/career/amazon.png",
  },
  {
    id: "booz-allen",
    position: "Software Engineer, Contract",
    company: "Booz Allen Hamilton",
    location: "Bethesda, MD",
    startDate: new Date("2025-09-01"),
    endDate: new Date("2025-12-31"),
    description: [
      "• Cut review time 60% for 40+ auditors with a RAG chatbot that answers only from retrieved Medicaid policy sections",
      "• Hit 95% citation accuracy on 20K+ docs by chunking at section breaks and using MMR to pull diverse sections across sources",
      "• Kept retrieval under 100ms by filtering policies by state, program, and effective date first, then running vector search in Qdrant",
    ],
    skills: ["Python", "RAG", "LangChain", "Qdrant", "LLMs", "Vector Search"],
    companyUrl: "https://www.boozallen.com",
    logo: "/career/booz.png",
  },
  {
    id: "ucsf-techlab",
    position: "AI Research Assistant",
    company: "University of California, San Francisco - TECH Lab",
    location: "Remote",
    startDate: new Date("2024-06-01"),
    endDate: new Date("2026-05-31"),
    description: [
      "• Published in npj Mental Health Research (2026) and HCII 2026 on personalized stress and blood pressure spike modeling from wearable data",
      "• Showed an XGBoost-LSTM ensemble beats AI foundation models at predicting stress by 0.235 AUC, and self-supervised PyTorch models predict blood pressure spikes with 7× fewer labels",
      "• Achieved 0.85 AUROC for drug craving and hypertension prediction using BiLSTM-attention models in PyTorch",
      "• Reduced manual data processing by 90% engineering a Python ETL pipeline (Pandas, scikit-learn) to process 3M+ minute-level FitBit records across 40+ study participants",
    ],
    skills: ["Python", "PyTorch", "Pandas", "scikit-learn", "Deep Learning", "ETL"],
    companyUrl: "https://techlab.ucsf.edu",
    logo: "/career/ucsf.png",
  },
  {
    id: "stanford-wall-lab",
    position: "AI Research Intern",
    company: "The Wall Lab, Stanford Medicine",
    location: "Stanford, CA",
    startDate: new Date("2021-06-01"),
    endDate: new Date("2023-05-01"),
    description: [
      "• Published paper in JMIR Formative Research; collaborated with Stanford's Wall Lab on real-time autism screening",
      "• Shipped facial expression classifier to 10K+ users on Android with on-device ML inference for clinical therapy sessions",
      "• Achieved 14× model compression with 1.12% accuracy trade-off via TensorFlow Lite quantization and weight pruning",
    ],
    skills: ["TensorFlow", "TensorFlow Lite", "Python", "Java", "Android"],
    companyUrl: "https://med.stanford.edu/wall-lab.html",
    logo: "/career/stanford.png",
  },
];
