export interface Project {
  id: string;
  title: string;
  slug: string;
  type: string;
  oneLiner: string;
  highlights: string[];
  stack: string[];
  images?: string[];
  links: {
    github?: string;
    demo?: string;
    sample?: string;
  };
  featured: boolean;
  category: string[];
  isNDA?: boolean;
  problem?: string;
  solution?: string;
  architecture?: string;
  keyFeatures?: string[];
  organization?: string;
  archived?: boolean;
}

export const projects: Project[] = [
  {
    id: "7",
    title: "Partner Integration Gateway",
    slug: "partner-integration-gateway",
    type: "Integration platform (Django REST API + Celery)",
    oneLiner:
      "Synthetic integration gateway with HMAC ingestion, idempotency, signed webhooks, and dead-letter tracking.",
    highlights: [
      "HMAC SHA-256 verification for public partner ingestion",
      "Per-source idempotency using event identifiers",
      "Stable internal event normalization",
      "Signed outbound webhook delivery and attempt tracking",
      "Dead-letter status after repeated failures",
      "Eight automated tests plus validated OpenAPI and CI",
    ],
    stack: ["Django", "REST API", "JWT", "HMAC", "Celery", "Redis", "PostgreSQL", "Docker", "OpenAPI/Swagger"],
    links: {
      github: "https://github.com/Gabriel-Rosa-Arcangelo/partner-integration-gateway",
    },
    featured: true,
    category: ["Django", "REST API", "Celery", "Automation"],
    problem:
      "Partner integrations need secure ingestion, duplicate protection, stable internal payloads, and transparent delivery failure handling.",
    solution:
      "A synthetic gateway that verifies inbound signatures, enforces idempotency, normalizes events, and tracks signed outbound webhook deliveries through dead-letter states.",
    architecture:
      "Partners send HMAC-signed events to a public Django endpoint; PostgreSQL enforces idempotency; Celery workers deliver normalized signed webhooks and record each result.",
    keyFeatures: [
      "Public signed-ingestion endpoint with JWT-protected management APIs",
      "Concurrent-safe idempotency backed by database constraints",
      "Independent inbound and outbound signing secrets",
      "Delivery terminal-state protection and dead-letter visibility",
      "No private endpoints, real partner payloads, or copied mappings",
    ],
  },
  {
    id: "6",
    title: "Assay Run Orchestrator",
    slug: "assay-run-orchestrator",
    type: "Backend platform (Django REST API + Celery)",
    oneLiner:
      "Workflow orchestration API with auditable state transitions, QC metrics, multi-organization RBAC, and async exports.",
    highlights: [
      "Multi-organization RBAC with admin, operator, and viewer roles",
      "Transactional state machine with explicit allowed transitions",
      "Immutable audit events for run, QC, and export operations",
      "Organization-scoped async CSV manifests with Celery",
      "Nine automated tests plus validated OpenAPI and CI",
    ],
    stack: ["Django", "REST API", "JWT", "Celery", "Redis", "PostgreSQL", "Docker", "OpenAPI/Swagger"],
    links: {
      github: "https://github.com/Gabriel-Rosa-Arcangelo/assay-run-orchestrator",
    },
    featured: true,
    category: ["Django", "REST API", "Celery", "Automation"],
    problem:
      "Operational teams need a reliable way to coordinate assay runs, review QC metrics, and understand every state change without exposing real laboratory workflows.",
    solution:
      "A fully synthetic API that demonstrates organization-scoped operations, transactional state transitions, immutable audit events, and asynchronous manifest exports.",
    architecture:
      "JWT clients call a Django REST API backed by PostgreSQL; Celery and Redis generate organization-scoped CSV manifests; every sensitive operation records an immutable audit event.",
    keyFeatures: [
      "Explicit CREATED → READY → RUNNING → QC_REVIEW → RELEASED state flow",
      "Configurable QC limits with computed pass status",
      "Viewer and operator permission boundaries covered by tests",
      "Docker Compose demo with synthetic seed data",
      "No client code, patient data, report templates, or real assay rules",
    ],
  },
  {
    id: "5",
    title: "NGS Lab Hub",
    slug: "ngs-lab-hub",
    type: "Fullstack (Django REST API + React + Celery)",
    oneLiner:
      "Full-stack data platform with async report exports, S3-compatible storage, presigned downloads, and role-based access.",
    images: [
      "/ngs-hub/dashboard.png",
      "/ngs-hub/samples-crud.png",
      "/ngs-hub/export-detail.png",
      "/ngs-hub/minio-objects.png",
    ],
    highlights: [
      "JWT authentication with access/refresh flow and /me endpoint",
      "Role-based authorization (ADMIN/USER) for samples and exports visibility",
      "NGS sample CRUD with pipeline metrics (reads, Q30, depth, variants, status)",
      "Async export jobs with Celery + Redis, progress counters, and execution event logs",
      "CSV/XLSX/ZIP report generation with secure presigned download links",
      "MinIO (S3-compatible) artifact storage plus cleanup lifecycle for expired exports",
    ],
    stack: [
      "Django",
      "REST API",
      "JWT",
      "Celery",
      "Redis",
      "PostgreSQL",
      "MinIO",
      "React",
      "Vite",
      "TypeScript",
      "Tailwind",
      "Docker",
      "OpenAPI/Swagger",
    ],
    links: {
      github: "https://github.com/Gabriel-Rosa-Arcangelo/ngs-lab-hub",
    },
    featured: true,
    category: ["Django", "REST API", "Automation", "React"],
    problem:
      "NGS teams need reliable, auditable pipelines to track sequencing samples and generate exports without blocking API performance or exposing sensitive data.",
    solution:
      "A fullstack platform that separates interactive API requests from heavy export processing using Celery workers, then delivers artifacts through secure presigned URLs.",
    architecture:
      "React + TypeScript dashboard (Vite/Tailwind) calling a Django REST API secured by JWT; PostgreSQL as system-of-record; Celery + Redis for async jobs; MinIO S3-compatible storage for generated artifacts; periodic cleanup jobs for expired exports.",
    keyFeatures: [
      "End-to-end NGS workflow: sample registry, pipeline states, and export lifecycle",
      "Operational dashboard with KPIs, recent samples, and report generation trends",
      "Exports API with job statuses, detail pages, and task-level execution events",
      "Multiple export formats (CSV, XLSX, ZIP) for different downstream workflows",
      "OpenAPI/Swagger documentation and Docker Compose local production-like setup",
    ],
  },
  {
    id: "1",
    title: "Nebula Analytics",
    slug: "nebula-analytics",
    type: "Fullstack (Django REST API + React)",
    oneLiner: "Modern analytics dashboard with dark UI, KPIs, trends, reports and data sources.",
    images: ["/nebula-1.png", "/nebula-2.png", "/nebula-3.png"],
    highlights: [
      "JWT authentication with access/refresh tokens",
      "Analytics endpoints (KPIs, trend analysis, top products, distribution)",
      "React + Vite + Tailwind dashboard with Recharts visualizations",
      "Seed script with synthetic data for demos"
    ],
    stack: ["Django", "REST API", "JWT", "React", "Vite", "Tailwind", "Recharts"],
    links: {
      github: "https://github.com/Gabriel-Rosa-Arcangelo/nebula-analytics",
    },
    featured: true,
    category: ["Django", "REST API", "React"],
    problem: "Businesses need real-time visibility into their analytics data but often struggle with scattered data sources and lack of actionable insights.",
    solution: "A unified analytics platform that aggregates multiple data sources, processes them through a Django REST API, and presents them in an intuitive React dashboard with real-time updates.",
    architecture: "Django REST API backend with JWT authentication, PostgreSQL database, React frontend with Recharts for data visualization, and a modular component architecture.",
    keyFeatures: [
      "Real-time KPI tracking with trend analysis",
      "Product performance distribution charts",
      "Secure JWT-based authentication",
      "Responsive dark-themed dashboard",
      "Synthetic data seeding for development"
    ]
  },
  {
    id: "2",
    title: "Excel → PDF Automation",
    slug: "excel-pdf-automation",
    type: "Automation platform (Django + async jobs)",
    oneLiner: "Convert Excel/CSV datasets into structured PDF reports with validation, background processing and logs.",
    images: ["/2.png", "/3.png", "/4.png"],
    highlights: [
      "Upload Excel/CSV via drag & drop interface",
      "Data validation & comprehensive error logging",
      "Background jobs with Celery + Redis",
      "Real-time progress tracking + job history",
      "PDF output with metrics + charts (ReportLab + Matplotlib)",
      "Portfolio-ready dark theme UI"
    ],
    stack: ["Django", "REST API", "Pandas", "Celery", "Redis", "ReportLab", "Matplotlib", "PostgreSQL", "Docker"],
    links: {
      github: "https://github.com/Gabriel-Rosa-Arcangelo/excel-pdf-automation",
    },
    featured: false,
    category: ["Django", "REST API", "Celery", "Automation"],
    problem: "Manual conversion of spreadsheet data to formatted reports is time-consuming, error-prone, and doesn't scale for large datasets.",
    solution: "An automated pipeline that validates, processes, and transforms Excel/CSV data into professional PDF reports with charts and metrics, all handled asynchronously.",
    architecture: "Django backend with Celery for async task processing, Redis as message broker, Pandas for data manipulation, and ReportLab + Matplotlib for PDF generation.",
    keyFeatures: [
      "Drag-and-drop file upload",
      "Automatic data validation with error reports",
      "Async processing with progress tracking",
      "Professional PDF output with charts",
      "Complete job history and audit trail"
    ]
  },
  {
    id: "3",
    title: "Healthcare API",
    slug: "healthcare-api",
    type: "REST API + background report generation",
    oneLiner: "Manage patients, lab samples and results with JWT auth, filtering/pagination, and background clinical PDF reports.",
    images: ["/api1.png", "/api2.png"],
    highlights: [
      "JWT authentication (access/refresh tokens)",
      "CRUD for Patients, Samples, Results",
      "Advanced filtering & pagination",
      "Celery background PDF generation",
      "OpenAPI/Swagger documentation",
      "Synthetic data seeding with Faker"
    ],
    stack: ["Django", "REST API", "JWT", "Celery", "Redis", "ReportLab", "Matplotlib", "OpenAPI/Swagger"],
    links: {
      github: "https://github.com/Gabriel-Rosa-Arcangelo/healthcare-api",
    },
    featured: false,
    category: ["Django", "REST API", "Celery", "Healthcare"],
    problem: "Clinical workflow demos need a structured API to manage synthetic patients, samples, results, and generated reports.",
    solution: "A portfolio REST API with JWT authentication, filtering, documented endpoints, and asynchronous PDF report generation.",
    architecture: "Django REST API with JWT authentication, Celery for async report generation, and validated OpenAPI documentation.",
    keyFeatures: [
      "JWT-protected write operations",
      "Synthetic patient and sample lifecycle management",
      "Automated clinical PDF reports",
      "RESTful API with OpenAPI docs",
      "Async processing with Celery"
    ]
  },
  {
    id: "4",
    title: "Sacroiliac Detection in Medical Images",
    slug: "sacroiliac-detection",
    type: "Academic / ML",
    oneLiner: "Deep learning + object detection pipeline to detect sacroiliac regions in medical images (Colab-based).",
    highlights: [
      "TensorFlow/Keras deep learning models",
      "OpenCV for image preprocessing",
      "Jupyter notebook workflow",
      "Dataset annotations and augmentation",
      "Educational/academic project disclaimer"
    ],
    stack: ["Python", "TensorFlow", "Keras", "OpenCV", "Jupyter", "Colab"],
    links: {
      github: "https://github.com/Gabriel-Rosa-Arcangelo/RIB0212-2023-1",
    },
    featured: false,
    archived: true,
    category: ["ML", "Healthcare"],
    problem: "Manual identification of sacroiliac regions in medical imaging is time-intensive and requires specialized radiological expertise.",
    solution: "A deep learning-based object detection pipeline that automates the identification of sacroiliac regions, reducing analysis time and supporting radiologists.",
    architecture: "Convolutional neural networks built with TensorFlow/Keras, image preprocessing with OpenCV, and a Jupyter/Colab-based training pipeline.",
    keyFeatures: [
      "Custom object detection model",
      "Data augmentation pipeline",
      "Reproducible Colab notebooks",
      "Visualization of detection results",
      "Academic documentation"
    ]
  },
  {
    id: "8",
    title: "G2P Sequence Workflow",
    slug: "g2p-app",
    type: "Sanitized workflow prototype (Django)",
    oneLiner:
      "Sanitized sequence-file submission workflow with controlled access and consolidated report retrieval.",
    highlights: [
      "Authenticated sequence-file submission workflow",
      "Controlled report access and retrieval",
      "Environment-based configuration with no embedded credentials",
      "Public repository intentionally stripped of client data and private rules",
    ],
    stack: ["Python", "Django", "Pandas", "Selenium", "ReportLab", "Docker"],
    links: {
      github: "https://github.com/Gabriel-Rosa-Arcangelo/g2p-app",
    },
    featured: false,
    archived: true,
    category: ["Django", "Automation", "Healthcare"],
    problem:
      "Sequence-processing workflows need a clear submission and report-retrieval experience while keeping operational details and sensitive data out of a public demonstration.",
    solution:
      "A sanitized Django prototype that demonstrates the workflow boundary, access controls, and report delivery without exposing client data, credentials, or proprietary rules.",
    architecture:
      "Django application with authenticated workflow views, environment-based configuration, and isolated processing utilities.",
    keyFeatures: [
      "Sanitized public demonstration",
      "Authenticated workflow access",
      "Sequence-file submission",
      "Consolidated report retrieval",
      "No real samples, client assets, or proprietary processing rules",
    ],
  }
];

export const ndaProjects: Project[] = [
  {
    id: "nda-yello",
    title: "Enterprise SaaS Platform",
    slug: "yello-enterprise-saas",
    type: "Current role",
    organization: "Yello · Symba",
    oneLiner:
      "Backend for a US enterprise SaaS platform that runs internship, apprenticeship, and onboarding programs.",
    highlights: [
      "Multi-tenant data isolation and organization-level access control",
      "Enterprise SSO (SAML) integrations for corporate customers",
      "Async and scheduled workflows with Celery, Celery Beat, and Redis",
      "Security hardening and broader test coverage (pytest, Vitest)",
    ],
    stack: ["Python", "Django", "Django REST Framework", "Celery", "Redis", "PostgreSQL"],
    links: {},
    featured: false,
    category: ["Automation"],
    isNDA: true,
  },
  {
    id: "nda-bioma",
    title: "Operations Platform & Integrations",
    slug: "bioma-operations-platform",
    type: "Confidential client work",
    organization: "Bioma Genetics",
    oneLiner:
      "Backend services, partner integrations, and automated reporting for a biotech company's operations platform.",
    highlights: [
      "Data ingestion and validation services",
      "REST APIs for partner and internal system integrations",
      "Celery pipelines for large-volume data processing",
      "Automated PDF and Excel report generation",
    ],
    stack: ["Python", "Django", "REST API", "Celery", "PostgreSQL", "Docker"],
    links: {},
    featured: false,
    category: ["Automation"],
    isNDA: true,
  },
  {
    id: "nda-freelance",
    title: "Analytics & Data Pipelines",
    slug: "freelance-analytics-pipelines",
    type: "Confidential delivery",
    organization: "Tekhub · Genika",
    oneLiner:
      "Backend services, real-time dashboards, and data pipelines for contract clients.",
    highlights: [
      "Analytics dashboards used across 200+ client sites",
      "~70% faster critical endpoints by moving heavy exports to Celery + Redis and S3",
      "Statistical analysis pipelines in Python and R with automated reporting",
      "Database query optimization and cloud storage integration",
    ],
    stack: ["Python", "Django", "Celery", "Redis", "PostgreSQL", "AWS", "R"],
    links: {},
    featured: false,
    category: ["Automation", "React"],
    isNDA: true,
  },
];

export const principles = [
  {
    id: "1",
    title: "APIs that stay boring",
    subtitle: "Design",
    icon: "Webhook",
    description: "Clear contracts and documented endpoints, so integrations keep working as the product changes.",
    points: [
      "OpenAPI / Swagger documentation",
      "Idempotent, retry-safe operations",
      "Permissions, pagination, and filtering by default",
    ],
  },
  {
    id: "2",
    title: "Heavy work off the request path",
    subtitle: "Async",
    icon: "Workflow",
    description: "Queues and scheduled jobs keep the app fast under load and make long-running work observable.",
    points: [
      "Celery + Redis workers and Celery Beat",
      "Progress tracking and audit events",
      "Exports delivered from object storage",
    ],
  },
  {
    id: "3",
    title: "Security and tenancy first",
    subtitle: "Data",
    icon: "ShieldCheck",
    description: "Multi-tenant boundaries, authentication, and data integrity are designed in, not bolted on.",
    points: [
      "Organization-level data isolation",
      "SSO (SAML) and JWT authentication",
      "Dependency and permission audits",
    ],
  },
  {
    id: "4",
    title: "AI-assisted, human-owned",
    subtitle: "AI",
    icon: "Sparkles",
    description: "LLM features and agent tooling where they add real value, with code that is reviewed, tested, and owned.",
    points: [
      "LLM API integrations",
      "AI agents and MCP tooling",
      "Tests and code review on every change",
    ],
  },
];

export const experience = [
  {
    id: "1",
    role: "Python Software Engineer",
    company: "Yello · Symba platform",
    type: "Contract",
    period: "Jul 2026 – Present",
    location: "Chicago, US · Remote",
    highlights: [
      "Build and evolve backend features in Python, Django, and DRF across participant journeys, events, notifications, and program administration.",
      "Work on the multi-tenant architecture, enforcing organization-level data isolation and access control.",
      "Implement enterprise SSO (SAML) integrations and async workflows with Celery, Celery Beat, and Redis.",
      "Drive security improvements and test coverage (pytest, Vitest) through GitLab CI/CD and Docker; use AI coding agents and MCP tooling daily.",
    ],
  },
  {
    id: "2",
    role: "Senior Backend Engineer",
    company: "Bioma Genetics",
    type: "Contract",
    period: "Jul 2025 – Aug 2026",
    location: "Remote",
    highlights: [
      "Led backend development of the company's operations platform: data ingestion, validation, authentication, and third-party integrations.",
      "Built REST APIs for partner and internal integrations, plus Celery pipelines for large-volume data processing.",
      "Automated PDF/Excel report generation, removing a recurring manual workload from operations teams.",
    ],
  },
  {
    id: "3",
    role: "Freelance Software Engineer",
    company: "Tekhub Solutions & Genika Multiomics",
    type: "Independent contractor",
    period: "Oct 2024 – Present",
    location: "Remote",
    highlights: [
      "Built backend services and real-time analytics dashboards (Django, PostgreSQL) used across 200+ client sites.",
      "Cut response times on critical endpoints by ~70% by moving heavy exports to Celery + Redis with files delivered from S3.",
      "Built data-processing and statistical analysis pipelines in Python and R with automated reporting.",
    ],
  },
  {
    id: "4",
    role: "Software Engineer Intern",
    company: "Eurofins Brazil",
    type: "Internship",
    period: "Oct 2023 – Oct 2024",
    location: "Remote",
    highlights: [
      "Built Django tools and Selenium-based extraction pipelines that automated research data collection.",
    ],
  },
  {
    id: "5",
    role: "Student Researcher",
    company: "University of São Paulo (USP)",
    type: "Research",
    period: "Apr 2023 – Sep 2023",
    location: "Ribeirão Preto, Brazil",
    highlights: ["Data-processing scripts and pipelines for large datasets."],
  },
  {
    id: "6",
    role: "Software Engineering Intern / Scholarship",
    company: "Kidopi",
    type: "Internship",
    period: "Aug 2021 – Oct 2022",
    location: "Ribeirão Preto, Brazil",
    highlights: [
      "Delivered features, access control, and internationalization for a production web platform (PHP, SQL).",
    ],
  },
];

export const skills = {
  backend: ["Python", "Django", "Django REST Framework", "Celery", "Redis", "REST API"],
  ai: ["LLM APIs", "AI Agents", "MCP"],
  data: ["PostgreSQL", "Pandas", "R"],
  frontend: ["React", "TypeScript", "Tailwind", "Vite"],
  devops: ["Docker", "AWS", "GitLab CI", "GitHub Actions", "Heroku", "Git"],
  testing: ["pytest", "Vitest", "OpenAPI/Swagger"],
};

export const resumes = [
  { label: "English", href: "/cv/Gabriel_Rosa_Arcangelo_Resume_EN.pdf" },
  { label: "English (US Letter)", href: "/cv/Gabriel_Rosa_Arcangelo_Resume_EN_Letter.pdf" },
  { label: "Português", href: "/cv/Gabriel_Rosa_Arcangelo_Curriculo_PT-BR.pdf" },
  { label: "Español", href: "/cv/Gabriel_Rosa_Arcangelo_CV_ES.pdf" },
];

export const socialLinks = {
  github: "https://github.com/Gabriel-Rosa-Arcangelo",
  linkedin: "https://www.linkedin.com/in/gabriel-rosa-arcangelo/",
  website: "https://gabriel-rosa-arcangelo.github.io/",
  email: "grosarcangelo@gmail.com",
};
