export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  type: string;
  status: string;
  year: string;
  summary: string;
  description: string[];
  techStack: string[];
  metrics: string[];
  architecture: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details?: string;
}

export interface ActivityItem {
  role: string;
  organization: string;
  period: string;
  points: string[];
}

export interface PortfolioData {
  identity: {
    name: string;
    headline: string;
    subheadline: string;
    location: string;
    coordinates: string;
    availability: string;
    email: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
  };
  aboutCards: {
    number: string;
    title: string;
    tagline: string;
    body: string;
    keywords: string[];
  }[];
  skills: {
    category: string;
    items: string[];
  }[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  activities: ActivityItem[];
}

export const portfolioData: PortfolioData = {
  identity: {
    name: "ROHIT PAL",
    headline: "BUILDING RELIABLE LLM AGENTS & BACKEND SYSTEMS",
    subheadline:
      "Computer Science student & developer specializing in LLM agent orchestration, text-to-SQL tool routing, and hybrid-search RAG pipelines engineered for verifiable accuracy.",
    location: "Delhi, India",
    coordinates: "28.6139° N, 77.2090° E // IST (UTC+05:30)",
    availability: "OPEN TO INTERNSHIPS & BACKEND ROLES",
    email: "rohitpal98222@gmail.com",
    github: "https://github.com/Rohit-pal01",
    linkedin: "https://linkedin.com/in/rohit-pal02",
    resumeUrl: "/resume.pdf",
  },
  aboutCards: [
    {
      number: "01",
      title: "AGENTS",
      tagline: "Deterministic Query Routing",
      body: "Built LLM agents that intelligently route user queries between audited, read-only text-to-SQL execution for exact figures and hybrid RAG search.",
      keywords: ["LLM Agents", "Text-to-SQL", "Query Routing"],
    },
    {
      number: "02",
      title: "RAG",
      tagline: "Hybrid Retrieval & Reranking",
      body: "Hybrid retrieval pipelines combining Gemini embeddings, PostgreSQL pgvector (HNSW), BM25 sparse search, Reciprocal Rank Fusion (RRF), and reranking.",
      keywords: ["pgvector (HNSW)", "BM25 + RRF", "Gemini Embeddings"],
    },
    {
      number: "03",
      title: "EVALS",
      tagline: "Quantitative Benchmarks",
      body: "Structured evaluation suites measuring text-to-SQL execution accuracy, retrieval Hit@5 / MRR, and query routing precision.",
      keywords: ["Hit@5 / MRR", "SQL Accuracy", "LLM Evaluation"],
    },
    {
      number: "04",
      title: "FULL-STACK",
      tagline: "Production API Architecture",
      body: "Production-grade backend architectures, relational and NoSQL schemas, robust JWT authentication, and responsive frontend interfaces built across MERN and Python stacks.",
      keywords: ["FastAPI", "Express.js", "PostgreSQL", "React"],
    },
  ],
  skills: [
    {
      category: "AI & Backend Engineering",
      items: [
        "RAG",
        "LLM Agents",
        "Text-to-SQL",
        "Hybrid Search",
        "Embeddings",
        "LLM Evaluation",
        "FastAPI",
        "PostgreSQL",
        "pgvector",
        "Docker",
      ],
    },
    {
      category: "Programming Languages",
      items: [
        "Python",
        "Java",
        "C",
        "JavaScript (ES6+)",
        "SQL",
        "Swift (Learning)",
      ],
    },
    {
      category: "Web & Databases",
      items: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "MySQL",
        "PHP",
        "HTML5 / CSS3",
        "Tailwind CSS",
        "RESTful APIs",
      ],
    },
    {
      category: "Core Computer Science",
      items: [
        "Data Structures & Algorithms",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
        "Object-Oriented Programming (OOP)",
      ],
    },
  ],
  projects: [
    {
      id: "fintrix",
      number: "01",
      title: "FINTRIX",
      subtitle: "AI Finance Assistant & Agentic Copilot",
      type: "Academic Project",
      status: "Completed",
      year: "2026",
      summary:
        "An LLM agent that routes financial queries to audited text-to-SQL or a hybrid RAG search pipeline combining Gemini embeddings, pgvector (HNSW), BM25, RRF, and reranking.",
      description: [
        "Built an LLM agent that routes queries to audited text-to-SQL or hybrid RAG search.",
        "Implemented hybrid retrieval with Gemini embeddings, pgvector (HNSW), BM25, RRF, and reranking.",
        "Built an evaluation suite measuring SQL accuracy, retrieval Hit@5 / MRR, and query routing.",
        "Containerized with Docker alongside FastAPI and PostgreSQL for reproducible deployment.",
      ],
      techStack: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "pgvector (HNSW)",
        "Gemini Embeddings",
        "BM25",
        "Docker",
      ],
      metrics: [
        "Audited Text-to-SQL & Hybrid RAG routing",
        "Hybrid retrieval (pgvector HNSW + BM25 + RRF)",
        "Evaluation suite: SQL accuracy, Hit@5 / MRR",
      ],
      architecture: [
        "FastAPI Asynchronous Gateway",
        "LLM Query Router (Text-to-SQL vs. Hybrid RAG)",
        "Audited Read-Only SQL Engine",
        "Hybrid Retrieval: Gemini Embeddings, pgvector (HNSW), BM25 & RRF",
      ],
      githubUrl: "https://github.com/Rohit-pal01",
    },
    {
      id: "quickkart",
      number: "02",
      title: "QUICKKART",
      subtitle: "Quick Commerce Web Platform",
      type: "Academic Project",
      status: "Completed",
      year: "2024",
      summary:
        "A full-stack, high-concurrency quick commerce web application built with the MERN stack featuring real-time cart state management, inventory synchronization, and secure authentication.",
      description: [
        "Designed and implemented a responsive, modern commerce client with React.js and modular component architecture.",
        "Constructed RESTful API microservices in Express.js and Node.js with comprehensive input validation and error handling.",
        "Devised MongoDB aggregation pipelines to handle dynamic inventory checks, product catalogs, and transactional order records.",
        "Implemented secure JWT user authentication with encrypted credential storage and role-based access control.",
      ],
      techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
      metrics: [
        "Real-time cart state updates",
        "Atomic inventory decrements",
        "Full responsive mobile-first UI",
      ],
      architecture: [
        "React Single Page Application",
        "Express RESTful API Layer",
        "MongoDB Document Store with Indexing",
        "JWT Stateless Authentication Flow",
      ],
      githubUrl: "https://github.com/Rohit-pal01",
    },
    {
      id: "sams",
      number: "03",
      title: "SAMS",
      subtitle: "Student Attendance Management System",
      type: "Academic Project",
      status: "Completed",
      year: "2023",
      summary:
        "A structured web-based institutional record system built with PHP and MySQL, providing dual student and faculty modules with automated attendance reporting.",
      description: [
        "Engineered dual-tier access modules for students and faculty with strict permission boundaries and session management.",
        "Implemented relational schema in MySQL optimizing course enrollments, lecture attendance timestamps, and aggregate calculations.",
        "Generated automated monthly compliance reports and attendance percentage summaries for academic administration.",
      ],
      techStack: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
      metrics: [
        "Dual-module role isolation",
        "Automated statistical report generation",
        "Normalized relational database schema",
      ],
      architecture: [
        "Server-rendered PHP Architecture",
        "Relational MySQL Engine with Foreign Key Cascades",
        "Session-based Authentication & Access Control",
      ],
      githubUrl: "https://github.com/Rohit-pal01",
    },
  ],
  experience: [
    {
      role: "Freelance Web & Software Developer",
      organization: "Self-Employed",
      location: "Remote",
      period: "Apr 2026 – Present",
      type: "Professional Experience",
      points: [
        "Design, build, and deploy responsive web solutions and software tools tailored strictly to client specifications.",
        "Integrate efficient backend frameworks, API layers, and robust database architectures ensuring minimal latency and operational stability.",
        "Consult on technical design, automated testing, and performance optimization across diverse client initiatives.",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Technology in Computer Science & Engineering",
      institution: "Maharaja Surajmal Institute Of Technology (MSIT)",
      location: "New Delhi, India",
      period: "2025 – 2028",
      details: "Affiliated with GGSIPU • Core Focus: Advanced Systems, AI & Software Architecture",
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Delhi Skill and Entrepreneurship University (DSEU)",
      location: "New Delhi, India",
      period: "2022 – 2025",
      details: "Comprehensive foundation in computer programming, operating systems, and database systems.",
    },
    {
      degree: "Senior Secondary Education",
      institution: "G.B. Pant S.B.V",
      location: "New Delhi, India",
      period: "2021",
      details: "Science & Mathematics curriculum.",
    },
  ],
  activities: [
    {
      role: "Team Member",
      organization: "UBA (Unnat Bharat Abhiyan) · MSIT",
      period: "2025 – Present",
      points: [
        "Assisted in organizing high-impact technical workshops and community-driven technology events.",
        "Collaborated cross-functionally with student leadership teams to boost technical engagement and hands-on learning.",
      ],
    },
    {
      role: "Coordinator",
      organization: "E-CELL · D.S.E.U Dwarka",
      period: "2023 – 2025",
      points: [
        "Spearheaded entrepreneurship summits, startup pitch sessions, and campus-wide innovation challenges.",
        "Managed event planning, external speaker coordination, and cross-team execution for high-turnout events.",
      ],
    },
  ],
};
