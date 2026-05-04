// ─── lib/data.ts — Verified from Resume (May 2026) ───────────────────
// Source: resume.pdf + github.com/kenisha007 + user corrections
// NO fabricated content. Everything here is directly evidenced.

export const personalInfo = {
  name: "Kenisha P",
  title: "AI/ML Engineer & Full Stack Developer",
  tagline:
    "Building intelligent systems at the intersection of GenAI, RAG pipelines, and scalable web engineering.",
  bio: [
    "I'm Kenisha P, an AI/ML engineering student driven by one question: how do we make machines truly useful? My work spans production-grade RAG systems, voice-based ML diagnostics, and full-stack applications — built with a strong emphasis on scalable architecture and maintainable code.",
    "I thrive where research meets real engineering. Whether designing GenAI pipelines, competing in datathons, or shipping deployable ML systems — I bring precision and creative problem-solving to everything I build.",
    "Currently seeking AI/ML engineering internships and research collaborations where I can push what's possible.",
  ],
  location: "Bangalore, India",
  email: "kenishaken07@gmail.com",
  phone: "+91 99005 06099",
  github: "https://github.com/kenisha007",
  linkedin: "https://www.linkedin.com/in/kenisha-p-5bb002314/",
  resumeUrl: "/resume.pdf",
  availability: true,
  roles: [
    "AI/ML Engineer",
    "GenAI & RAG Builder",
    "Full Stack Developer",
    "Hackathon Builder",
  ],
};

// Verified: 8 public repos on GitHub
export const stats = [
  { label: "GitHub Repos", value: 8, suffix: "" },
  { label: "Competitions", value: 4, suffix: "+" },
  { label: "Projects Shipped", value: 6, suffix: "+" },
];

export const philosophyCards = [
  {
    icon: "🔬",
    title: "Research-First",
    description: "Every line of code starts with a question",
  },
  {
    icon: "🧠",
    title: "Systems Thinker",
    description: "I see the architecture before the code",
  },
  {
    icon: "🚀",
    title: "Execution-Obsessed",
    description: "Ideas mean nothing without deployment",
  },
  {
    icon: "🤝",
    title: "Collaborative",
    description: "The best models are built in teams",
  },
];

export type SkillLevel = "Expert" | "Advanced" | "Familiar";
export interface Skill {
  name: string;
  level: SkillLevel;
  icon?: string;
  description: string;
}

// Directly from resume Technical Skills section
export const skillsData: Record<string, Skill[]> = {
  Languages: [
    { name: "Python",     level: "Expert",   icon: "🐍", description: "Primary language for all ML, backend, and scripting work" },
    { name: "TypeScript", level: "Advanced", icon: "🔷", description: "Type-safe frontend and full-stack development" },
    { name: "JavaScript", level: "Advanced", icon: "🌐", description: "React ecosystems and Node.js backends" },
    { name: "SQL",        level: "Advanced", icon: "🗄️", description: "Queries, schema design, and data pipelines" },
    { name: "HTML5/CSS3", level: "Advanced", icon: "🎨", description: "Semantic markup and responsive styling" },
  ],
  "AI/ML": [
    { name: "LangChain LCEL",  level: "Advanced", icon: "🔗", description: "RAG pipelines and LLM orchestration end-to-end" },
    { name: "HuggingFace",     level: "Advanced", icon: "🤗", description: "BGE embeddings, transformers, and model hub" },
    { name: "Scikit-learn",    level: "Expert",   icon: "📊", description: "Classical ML, pipelines, RandomForest, evaluation" },
    { name: "TensorFlow",      level: "Advanced", icon: "🤖", description: "Model training and production pipelines" },
    { name: "RAG / ChromaDB",  level: "Advanced", icon: "🗃️", description: "Semantic search, vector stores, cosine similarity" },
    { name: "Prompt Eng.",     level: "Advanced", icon: "✍️", description: "System prompts, few-shot, chain-of-thought techniques" },
    { name: "SHAP / RAGAS",    level: "Familiar", icon: "📈", description: "Explainability and RAG evaluation frameworks" },
    { name: "Weights & Biases",level: "Familiar", icon: "🔭", description: "Experiment tracking and hyperparameter sweeps" },
    { name: "NLP",             level: "Advanced", icon: "📝", description: "Tokenization, feature engineering, text classification" },
  ],
  "Backend & APIs": [
    { name: "FastAPI",      level: "Expert",   icon: "⚡", description: "High-performance async APIs for ML services" },
    { name: "Flask",        level: "Advanced", icon: "🌶️", description: "Lightweight web apps and ML deployment" },
    { name: "Express.js",   level: "Advanced", icon: "🚂", description: "Node.js REST APIs and middleware" },
    { name: "MongoDB",      level: "Advanced", icon: "🍃", description: "Document storage, Atlas, and aggregation pipelines" },
    { name: "PostgreSQL",   level: "Advanced", icon: "🐘", description: "Relational databases and complex queries" },
    { name: "Redis",        level: "Familiar", icon: "⚡", description: "Caching and session management" },
    { name: "LangSmith",    level: "Familiar", icon: "🔍", description: "LLM tracing, debugging, and observability" },
  ],
  "Frontend & Cloud": [
    { name: "React.js",      level: "Advanced", icon: "⚛️", description: "Component-driven UIs and state management" },
    { name: "Next.js",       level: "Advanced", icon: "▲",  description: "Full-stack React with App Router" },
    { name: "Tailwind CSS",  level: "Advanced", icon: "🎨", description: "Utility-first responsive design" },
    { name: "Framer Motion", level: "Advanced", icon: "🎬", description: "Declarative animations and transitions" },
    { name: "AWS (EC2, S3)", level: "Familiar", icon: "☁️", description: "Cloud compute and object storage" },
    { name: "Docker",        level: "Advanced", icon: "🐳", description: "Containerised ML pipelines and services" },
    { name: "Vercel/Render", level: "Advanced", icon: "🚀", description: "CI/CD and serverless deployment" },
  ],
};

export const radarData = [
  { axis: "Languages", value: 84 },
  { axis: "AI/ML",     value: 80 },
  { axis: "Backend",   value: 82 },
  { axis: "Frontend",  value: 75 },
  { axis: "Cloud/DevOps", value: 68 },
  { axis: "Research",  value: 72 },
];

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tech: string[];
  tags: string[];
  category: string[];
  status: string;
  statusColor: string;
  featured: boolean;
  gradient: string;
  github?: string;
  live?: string;
  highlight?: string;
}

// All projects verified from resume + GitHub repos
export const projects: Project[] = [
  {
    id: "parkinsons",
    title: "Parkinson's Voice Detection",
    subtitle: "ML Diagnostic via Acoustic Biomarkers",
    description:
      "Extracts 22 MDVP acoustic biomarkers from voice recordings (jitter, shimmer, HNR, RPDE, DFA) and classifies Parkinson's risk using a Random Forest model with ROC-AUC validation.",
    longDescription:
      "Built with librosa and parselmouth for feature extraction from 30-second voice samples. Trained on the UCI Parkinson's Dataset with StandardScaler normalisation. Deployed as a Flask web app with real-time risk prediction and confidence scoring. Awarded 2nd place out of 15 teams (60 students) at GAT Departmental Project Competition, Nov 2025. Paper submission currently in progress.",
    tech: ["Python", "librosa", "Scikit-learn", "Flask", "parselmouth", "UCI Dataset"],
    tags: ["ML", "Healthcare", "Flask"],
    category: ["Research", "NLP/AI"],
    status: "2nd Place — GAT Competition",
    statusColor: "rose",
    featured: true,
    gradient: "from-rose-600/20 via-transparent to-violet-500/20",
    github: "https://github.com/kenisha007",
    highlight: "🥈 2nd Place · GAT Dept. Competition · Nov 2025",
  },
  {
    id: "rag-support",
    title: "RAG Customer Support",
    subtitle: "Production-Grade Retrieval-Augmented Generation",
    description:
      "Production RAG pipeline for intelligent customer support — BGE embeddings in ChromaDB for semantic search with top-K cosine similarity, orchestrated via LangChain LCEL and Groq LLM.",
    longDescription:
      "FastAPI backend with RESTful endpoints for query ingestion and context-grounded response generation. LangChain LCEL orchestrates the full retrieval-synthesis pipeline. Uses HuggingFace BGE embeddings stored in ChromaDB. Real project available on GitHub.",
    tech: ["Python", "LangChain", "ChromaDB", "FastAPI", "HuggingFace", "Groq"],
    tags: ["RAG", "GenAI", "FastAPI"],
    category: ["NLP/AI", "Full Stack"],
    status: "Public Repo",
    statusColor: "cyan",
    featured: true,
    gradient: "from-cyan-600/20 via-transparent to-violet-500/20",
    github: "https://github.com/kenisha007/RAG-Based-Customer-Support-Assistant",
    highlight: "BGE Embeddings · ChromaDB · Groq",
  },
  {
    id: "banditos",
    title: "BanditOS",
    subtitle: "A/B Testing & Experiment Platform",
    description:
      "Full-stack live A/B testing platform with per-variant event recording, configurable exposure limits, real-time Matplotlib dashboards, and automated winner-determination logic.",
    longDescription:
      "Records per-variant click events (reward, timestamp, experiment ID) with server-side exposure limits enforced before every MongoDB insert. Real-time dashboards render bar/pie charts as base64-encoded PNGs in Jinja2 templates. Statistical comparison and full experiment reset built in. Deployed on Render via Procfile.",
    tech: ["Python", "Flask", "MongoDB Atlas", "Matplotlib", "Jinja2", "Render"],
    tags: ["Full Stack", "Data Science"],
    category: ["Full Stack"],
    status: "Deployed",
    statusColor: "violet",
    featured: false,
    gradient: "from-violet-600/20 via-transparent to-cyan-500/20",
    github: "https://github.com/kenisha007/ab-testing-project",
  },
  {
    id: "clarity",
    title: "CLARITY",
    subtitle: "AI-Powered Analysis Tool",
    description:
      "Python-based intelligent analysis system applying AI/ML techniques to structured data tasks. Available on GitHub.",
    longDescription:
      "CLARITY is a Python project on Kenisha's GitHub exploring applied AI/ML on structured analysis challenges.",
    tech: ["Python"],
    tags: ["AI/ML"],
    category: ["NLP/AI"],
    status: "Public Repo",
    statusColor: "cyan",
    featured: false,
    gradient: "from-cyan-500/20 via-transparent to-violet-600/20",
    github: "https://github.com/kenisha007/CLARITY",
  },
  {
    id: "mental-health",
    title: "Mental Health Analyser",
    subtitle: "NLP Text Classification for Mental Health Signals",
    description:
      "Applies NLP and classification models to analyse text for mental health signals and sentiment patterns.",
    longDescription:
      "Jupyter Notebook project using Scikit-learn and NLP techniques to detect mental health indicators in text. Forked and extended with additional analysis.",
    tech: ["Python", "Jupyter", "NLP", "Scikit-learn"],
    tags: ["NLP/AI", "Research"],
    category: ["NLP/AI", "Research"],
    status: "Public Repo",
    statusColor: "violet",
    featured: false,
    gradient: "from-violet-500/20 via-transparent to-rose-500/20",
    github: "https://github.com/kenisha007/Mental-Health-Analyser",
  },
  {
    id: "silentsigns",
    title: "SilentSigns",
    subtitle: "Passive Neurological Screening via Digital Biomarkers",
    description:
      "Smartphone-native platform detecting early neurological indicators through passive behavioural signals — voice tremor, typing dynamics, gait, and touch patterns. No clinical hardware needed.",
    longDescription:
      "Submitted to Cognizant Technoverse Hackathon 2026 under the Lifesciences/Digital Biomarkers domain. Uses TinyML models deployed on-device for passive biomarker analysis.",
    tech: ["Python", "TinyML", "TensorFlow Lite", "FastAPI", "React Native"],
    tags: ["TinyML", "Healthcare", "Hackathon"],
    category: ["Research", "NLP/AI"],
    status: "Cognizant Technoverse 2026",
    statusColor: "rose",
    featured: false,
    gradient: "from-rose-500/20 via-transparent to-violet-600/20",
    github: "https://github.com/kenisha007",
    highlight: "Cognizant Technoverse 2026",
  },
];

export const filterTabs = ["All", "NLP/AI", "Full Stack", "Research"];

export interface TimelineEntry {
  id: string;
  type: "education" | "experience" | "achievement";
  icon: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  tags?: string[];
  side: "left" | "right";
}

export const timelineData: TimelineEntry[] = [
  {
    id: "gat",
    type: "education",
    icon: "🎓",
    title: "B.E. — Computer Science Engineering (AI & ML)",
    organization: "Global Academy of Technology, VTU — Bangalore",
    period: "2023 – 2027",
    description:
      "Specialisation in AI and Machine Learning. Coursework covering Data Structures, Algorithms, OOP, System Design, Computer Vision, Deep Learning, and NLP.",
    tags: ["AI/ML", "VTU", "Bangalore"],
    side: "left",
  },
  {
    id: "ibm-datathon",
    type: "achievement",
    icon: "📊",
    title: "IBM Datathon — National Level Participant",
    organization: "IBM — National Level",
    period: "Jan 2026 (2 consecutive editions)",
    description:
      "Participated in IBM Datathon at national level across two consecutive editions, applying data science and ML skills in a competitive environment.",
    tags: ["National", "IBM", "Data Science"],
    side: "right",
  },
  {
    id: "gat-competition",
    type: "achievement",
    icon: "🥈",
    title: "2nd Place — GAT Departmental Project Competition",
    organization: "Global Academy of Technology",
    period: "Nov 2025",
    description:
      "Awarded 2nd place out of 15 teams (60 students) for the Parkinson's Disease Detection via Voice Analysis project — real-time ML diagnostic tool with acoustic biomarker extraction.",
    tags: ["2nd Place", "ML", "Healthcare"],
    side: "left",
  },
  {
    id: "surana",
    type: "achievement",
    icon: "🥈",
    title: "2nd Place — Surana College Technical Workshop",
    organization: "Surana College, Bangalore",
    period: "Nov 2024",
    description:
      "Awarded 2nd place among 20 teams (60+ participants) at Surana College Technical Workshop Competition.",
    tags: ["2nd Place", "Technical"],
    side: "right",
  },
  {
    id: "cognizant",
    type: "achievement",
    icon: "🏆",
    title: "Cognizant Technoverse Hackathon 2026",
    organization: "Cognizant — National Level",
    period: "2026",
    description:
      "Submitted SilentSigns — a smartphone-native passive neurological screening platform using TinyML and digital biomarkers (voice tremor, typing dynamics, gait, touch patterns) — under the Lifesciences/Digital Biomarkers domain.",
    tags: ["National", "TinyML", "Healthcare"],
    side: "left",
  },
  {
    id: "sih",
    type: "achievement",
    icon: "⚡",
    title: "Smart India Hackathon — Participant",
    organization: "Ministry of Education, India",
    period: "2024",
    description:
      "Participated in Smart India Hackathon — one of India's largest national-level innovation platforms.",
    tags: ["National", "Hackathon"],
    side: "right",
  },
];

export interface Achievement {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
  badge: string;
  badgeColor: string;
}

export const achievements: Achievement[] = [
  {
    id: "a1",
    number: "01",
    icon: "🥈",
    title: "2nd Place — GAT Dept. Competition",
    description:
      "2nd out of 15 teams (60 students) for Parkinson's Voice Detection project. Real-time ML diagnostic with acoustic biomarker extraction. Nov 2025.",
    badge: "Academic",
    badgeColor: "rose",
  },
  {
    id: "a2",
    number: "02",
    icon: "🥈",
    title: "2nd Place — Surana College Workshop",
    description:
      "2nd among 20 teams (60+ participants) at Surana College Technical Workshop Competition. Nov 2024.",
    badge: "Technical",
    badgeColor: "cyan",
  },
  {
    id: "a3",
    number: "03",
    icon: "🏆",
    title: "Cognizant Technoverse 2026",
    description:
      "Submitted SilentSigns — passive neurological screening via TinyML and digital biomarkers — at national level under Lifesciences domain.",
    badge: "National",
    badgeColor: "violet",
  },
  {
    id: "a4",
    number: "04",
    icon: "📊",
    title: "IBM Datathon — National (×2)",
    description:
      "Participated in IBM Datathon at national level across two consecutive editions, Jan 2026.",
    badge: "National",
    badgeColor: "cyan",
  },
];

export interface Certification {
  id: string;
  name: string;
  provider: string;
  providerIcon: string;
  date: string;
  credentialUrl?: string;
}

// Verified from resume — Infosys Springboard certifications only
export const certifications: Certification[] = [
  {
    id: "c1",
    name: "NLP: Text Processing, Tokenization & Language Models",
    provider: "Infosys Springboard",
    providerIcon: "📝",
    date: "Jun 2025",
  },
  {
    id: "c2",
    name: "Data Science Foundations: Statistical Analysis, EDA & ML Pipelines",
    provider: "Infosys Springboard",
    providerIcon: "📊",
    date: "May 2025",
  },
  {
    id: "c3",
    name: "Machine Learning Foundations",
    provider: "Infosys Springboard",
    providerIcon: "🤖",
    date: "Dec 2025",
  },
];

export const navLinks = [
  { label: "About",        href: "#about" },
  { label: "Skills",       href: "#skills" },
  { label: "Projects",     href: "#projects" },
  { label: "Journey",      href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact",      href: "#contact" },
];
