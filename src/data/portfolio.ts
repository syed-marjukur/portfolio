export type ProjectCategory =
  | "All"
  | "Security & GRC"
  | "AI & RAG"
  | "Cloud & Systems";

export interface SiteProfile {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  email: string;
  github: string;
  linkedin: string;
  resumePath: string;
  location: string;
  availability: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  period: string;
  categories: Exclude<ProjectCategory, "All">[];
  summary: string;
  problem: string;
  controlsAndArchitecture: string[];
  verificationMetrics: string[];
  techStack: string[];
  repoUrl?: string;
  highlightMetric: string;
  status: string;
}

export interface CapabilityGroup {
  title: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: string;
  detail: string;
}

export interface Certification {
  title: string;
  issuer: string;
  platform: string;
  date: string;
  credentialId: string;
  verifyUrl: string;
}

export const SITE_PROFILE: SiteProfile = {
  name: "Syed Marjukur Rohman",
  shortName: "Syed Marjukur",
  role: "M.Sc. Computer Science Candidate | Information Security, AI & Systems",
  tagline:
    "Building privacy-first AI systems, security controls, and verifiable cloud software.",
  email: "syedmarjukurrohman@gmail.com",
  github: "https://github.com/syed-marjukur",
  linkedin: "https://linkedin.com/in/syed-marjukur-rohman-a40a31397",
  resumePath: "/resumes/Syed_Marjukur_Rohman_GRC_Resume.pdf",
  location: "Assam, India",
  availability: "Open to AI Engineering & Security Roles",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Overview", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Projects", href: "#projects" },
  { label: "Sandbox", href: "#sandbox" },
  { label: "Education", href: "#education" },
];

export const PROOF_STRIP: ProofMetric[] = [
  {
    value: "60+",
    label: "Automated Test Suites",
    detail:
      "Backend Pytest suites, fail-closed JWT/PII controls, plus 4 Playwright E2E specs (SWENA).",
  },
  {
    value: "90%+",
    label: "Local RAG Relevance",
    detail:
      "Offline medical document retrieval across 100+ test queries with zero external API leakage.",
  },
  {
    value: "99.38%",
    label: "Biometric Accuracy",
    detail:
      "Local 128-D face verification at <200ms CPU latency with timestamped CSV audit trails.",
  },
  {
    value: "~60%",
    label: "Position Bias Audited",
    detail:
      "LLM-as-a-Judge evaluation bias analyzed across peer-reviewed reasoning benchmarks.",
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Security & GRC",
  "AI & RAG",
  "Cloud & Systems",
] as const;

export const PROJECTS: Project[] = [
  {
    slug: "swena-travel-intelligence",
    title: "SWENA — Sovereign Travel Intelligence Platform",
    subtitle: "Core Backend, Security & CI/CD Contributor",
    period: "Oct 2026 – Dec 2026",
    categories: ["Security & GRC", "Cloud & Systems"],
    summary:
      "Hardened backend APIs, fail-closed authentication middleware, log sanitization, and least-privilege CI/CD pipelines for a full-stack geospatial travel intelligence platform.",
    problem:
      "Multi-service cloud APIs handling user requests and external integrations must reject malformed or unsigned tokens strictly, prevent PII leakage and log-injection attacks, enforce rate limits, and stay within serverless packaging and schema-sync guardrails.",
    controlsAndArchitecture: [
      "Fail-closed RS256 (JWKS) and HS256 JWT authentication middleware rejecting unsigned tokens and placeholder secrets with strict HTTP 401/403 responses.",
      "PII log redaction and CRLF log-injection sanitization across structured backend logging paths.",
      "Input validation, idempotency checks, and HTTP 429 rate limiting protecting core FastAPI endpoints.",
      "Least-privilege GitHub Actions CI (`contents: read`) enforcing OpenAPI-to-TypeScript schema synchronization and AWS Lambda packaging size limits.",
      "Containerized full-stack architecture combining FastAPI, Next.js, PostgreSQL/PostGIS, AWS SAM, and Docker.",
    ],
    verificationMetrics: [
      "60+ automated backend Pytest files covering auth, security controls, and API behavior.",
      "4 Playwright end-to-end specs verifying critical user flows.",
      "Automated OpenAPI-to-TypeScript drift checks and Lambda bundle verification on CI.",
    ],
    techStack: [
      "FastAPI",
      "Next.js",
      "PostgreSQL / PostGIS",
      "AWS SAM",
      "Docker",
      "GitHub Actions",
      "Pytest",
      "Playwright",
      "JWT / JWKS",
    ],
    repoUrl: "https://github.com/SGOD-pro/travel-agent",
    highlightMetric: "60+ Pytest · 4 E2E",
    status: "Contributor",
  },
  {
    slug: "ai-reliability-evaluation-research",
    title: "AI Reliability & Evaluation Research",
    subtitle: "Academic Conference Review Paper",
    period: "In Progress",
    categories: ["AI & RAG", "Security & GRC"],
    summary:
      "Systematic literature review examining LLM reasoning evaluation, Reverse-Engineered Reasoning (REER), and structural fragility in LLM-as-a-Judge benchmarking.",
    problem:
      "Automated LLM evaluation pipelines increasingly stand in for human verification, yet benchmark scores can be distorted by judge position bias, rubric artifacts, and reward hacking.",
    controlsAndArchitecture: [
      "Structured evaluation taxonomy comparing Reverse-Engineered Reasoning (REER) approaches against standard automated grading loops.",
      "Audit of LLM-as-a-Judge failure modes including position bias, rubric overfitting, and reward-hacking dynamics.",
      "Cross-paper synthesis of peer-reviewed reasoning literature including Writing-Zero, RaR, SRaR, and Open Thoughts.",
    ],
    verificationMetrics: [
      "~60% judge position bias analyzed across reviewed evaluation setups.",
      "Comparative synthesis spanning peer-reviewed reasoning benchmarks and literature.",
    ],
    techStack: [
      "AI Governance",
      "LLM Evaluation",
      "REER",
      "Benchmark Auditing",
      "Technical Writing",
    ],
    highlightMetric: "~60% Bias Audited",
    status: "In Progress",
  },
  {
    slug: "wireless-security-owe-tofu",
    title: "Wireless Security — Rogue AP Detection (owe_tofu Patch)",
    subtitle: "Opportunistic Wireless Encryption Security Patch",
    period: "Nov 2026",
    categories: ["Security & GRC", "Cloud & Systems"],
    summary:
      "Implemented an `owe_tofu` rogue access point detection patch in C for `wpa_supplicant` and `hostapd`, mitigating OWE rogue AP spoofing attacks.",
    problem:
      "Opportunistic Wireless Encryption (OWE) encrypts open Wi-Fi links without prior authentication, leaving clients exposed to rogue AP spoofing unless trust-on-first-use anomaly detection is enforced.",
    controlsAndArchitecture: [
      "C-level `owe_tofu` patch integrated directly into `wpa_supplicant` and `hostapd` connection flows.",
      "Detection logic mitigating rogue access point spoofing attempts during OWE association.",
      "Isolated virtual wireless testbed built with `mac80211_hwsim` on Kali Linux for reproducible attack and validation runs.",
    ],
    verificationMetrics: [
      "Validated against simulated rogue AP spoofing scenarios in `mac80211_hwsim`.",
      "Tested end-to-end across both supplicant and hostapd components on Kali Linux.",
    ],
    techStack: ["C", "wpa_supplicant", "hostapd", "mac80211_hwsim", "Kali Linux"],
    highlightMetric: "C · wpa_supplicant",
    status: "Validated",
  },
  {
    slug: "local-medical-rag-chatbot",
    title: "AI-Powered Medical Chatbot (Local RAG Pipeline)",
    subtitle: "Zero-API-Leakage Offline Retrieval",
    period: "Mar 2024",
    categories: ["AI & RAG", "Security & GRC"],
    summary:
      "Fully offline retrieval-augmented generation pipeline running local LLMs and vector search over private medical PDFs with zero external API data exposure.",
    problem:
      "Querying sensitive medical documents through third-party LLM APIs introduces confidentiality, compliance, and external data-leakage risks.",
    controlsAndArchitecture: [
      "Air-gapped local inference using Llama 2 orchestrated through LangChain with zero external API calls.",
      "Dense document chunking and local embedding generation via Sentence Transformers indexed in FAISS.",
      "Source-grounded retrieval flow returning answers strictly anchored to private local medical PDFs.",
    ],
    verificationMetrics: [
      "90%+ retrieval relevance across 100+ local test queries.",
      "Zero external API calls or third-party document transmission during ingestion or inference.",
    ],
    techStack: [
      "Python",
      "Llama 2",
      "LangChain",
      "Sentence Transformers",
      "FAISS",
      "Local RAG",
    ],
    highlightMetric: "90%+ Relevance",
    status: "Completed",
  },
  {
    slug: "biometric-audit-pipeline",
    title: "Biometric Facial Recognition & Audit Pipeline",
    subtitle: "Local Verification & Anomaly Detection",
    period: "Oct 2023",
    categories: ["AI & RAG", "Cloud & Systems"],
    summary:
      "Privacy-conscious local biometric verification pipeline pairing 128-D face encodings with timestamped CSV audit logs and duplicate-entry anomaly detection.",
    problem:
      "Identity verification workflows often rely on cloud vision APIs with poor auditability and unnecessary transmission of biometric data.",
    controlsAndArchitecture: [
      "Local 128-D face encoding and matching pipeline built with Python, Flask, OpenCV, and `face_recognition`.",
      "0.25x frame quantization pipeline delivering responsive real-time CPU-only inference without cloud offloads.",
      "Automated timestamped CSV audit-trail generation paired with duplicate-entry anomaly detection.",
    ],
    verificationMetrics: [
      "99.38% biometric verification accuracy on local encoding comparisons.",
      "75% throughput boost via 0.25x frame quantization at <200ms CPU latency.",
      "Timestamped CSV audit logs flagging duplicate-entry anomalies automatically.",
    ],
    techStack: [
      "Python",
      "Flask",
      "OpenCV",
      "face_recognition",
      "CSV Audit Logging",
    ],
    highlightMetric: "99.38% · <200ms",
    status: "Completed",
  },
  {
    slug: "aes-256-gcm-vault-docs",
    title: "AES-256-GCM Vault Architecture & S-DES Documentation",
    subtitle: "Cryptographic Design & Threat Analysis",
    period: "Sep 2026 – Dec 2026",
    categories: ["Security & GRC"],
    summary:
      "Structured security architecture documentation detailing authenticated encryption vault design with AES-256-GCM + PBKDF2 alongside step-by-step S-DES cryptographic traces.",
    problem:
      "Cryptographic implementations routinely fail from weak key derivation, nonce reuse, missing integrity checks, or undocumented memory exposure rather than cipher flaws alone.",
    controlsAndArchitecture: [
      "AES-256-GCM vault design specifying PBKDF2 key derivation with 600,000 iterations.",
      "Explicit controls for salt and nonce uniqueness, Additional Authenticated Data (AAD) integrity tags, and tamper-detection failure modes.",
      "Threat analysis contrasting on-disk ciphertext protections versus in-memory secret exposure.",
      "Complete Simplified DES (S-DES) encryption and key-generation walkthrough traces for audit and academic review.",
    ],
    verificationMetrics: [
      "600,000 PBKDF2 iterations documented with salt, nonce, and AAD verification requirements.",
      "Failure-mode matrix covering tag tampering, nonce collision risks, and memory exposure.",
    ],
    techStack: [
      "AES-256-GCM",
      "PBKDF2",
      "AAD",
      "S-DES",
      "Threat Modeling",
      "Security Documentation",
    ],
    highlightMetric: "600k PBKDF2 Iters",
    status: "Published Docs",
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    title: "Security, Privacy & GRC Foundations",
    items: [
      "Information Security Fundamentals",
      "Governance Risk & Compliance (GRC)",
      "Policy & Control Documentation",
      "Risk & Anomaly Assessment",
      "Audit Evidence & Traceability",
      "ISO 27001 / SOC 2 / GDPR / DPDP Awareness",
      "Access Control (JWT/JWKS, OAuth 2.1 Concepts)",
      "Cryptography Basics (AES-256-GCM, PBKDF2, S-DES)",
    ],
  },
  {
    title: "AI Governance & RAG",
    items: [
      "Responsible AI Evaluation",
      "LLM-as-a-Judge Bias Analysis",
      "Source-Grounded AI Verification",
      "Local LLMs & RAG Pipelines (LangChain, FAISS, Llama 2)",
      "Confidential Data Protection",
    ],
  },
  {
    title: "Cloud & Backend",
    items: [
      "AWS (IAM, S3, Lambda, SAM, SQS, Bedrock)",
      "FastAPI",
      "Next.js",
      "PostgreSQL / PostGIS",
      "Docker",
      "GitHub Actions CI/CD",
      "API Rate Limiting & PII Redaction",
    ],
  },
  {
    title: "Systems, Security & Testing",
    items: [
      "Python",
      "SQL",
      "C",
      "C++",
      "Java",
      "Linux (Ubuntu, Kali Linux)",
      "Wireshark",
      "Nmap",
      "Pytest",
      "Playwright",
      "Power BI",
      "Structured Technical Documentation",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Master of Science (M.Sc.) in Computer Science",
    institution: "Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar",
    period: "2025 – 2027",
    status: "Pursuing",
    detail:
      "Focus on information security, AI evaluation reliability, and resilient cloud systems.",
  },
  {
    degree: "Bachelor of Science (B.Sc.) in Information Technology",
    institution: "Jorhat Institute of Science & Technology (JIST), Assam",
    period: "2021 – 2024",
    status: "Completed",
    detail:
      "Foundation in systems programming, databases, networking, and applied ML.",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Data Science Foundations: Tools, Careers & Real-World Applications",
    issuer: "IBM",
    platform: "Coursera",
    date: "Aug 27, 2026",
    credentialId: "92P0NJWHVZYK",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/verify/92P0NJWHVZYK",
  },
  {
    title:
      "Generative AI Essentials: From Fundamentals to Real-World Applications",
    issuer: "IBM",
    platform: "Coursera",
    date: "Aug 30, 2026",
    credentialId: "B7V57O1QKXI5",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/verify/B7V57O1QKXI5",
  },
  {
    title: "Prompt Engineering for Generative AI: Build Better AI Prompts",
    issuer: "IBM",
    platform: "Coursera",
    date: "Aug 30, 2026",
    credentialId: "JFV0JUXL7HVD",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/verify/JFV0JUXL7HVD",
  },
  {
    title: "Prompt Engineering for ChatGPT",
    issuer: "Vanderbilt University",
    platform: "Coursera",
    date: "Aug 31, 2026",
    credentialId: "DUO6W43TCSGZ",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/verify/DUO6W43TCSGZ",
  },
];
