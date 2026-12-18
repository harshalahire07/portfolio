export type ProjectStatus = "completed" | "ongoing";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  description: string;
  longDescription: string;
  tech: string[];
  role: string;
  highlights: string[];
  github: string | null;
  live?: string;
  badge?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "bookflow",
    title: "BookFlow",
    subtitle: "Full-Stack Book Marketplace",
    status: "completed",
    description:
      "A full-stack marketplace for listing, buying, and trading books, featuring real-time chat, hybrid Firebase and JWT authentication, and a RESTful backend.",
    longDescription:
      "BookFlow is a full-stack web application built to support end-to-end book listing and trading workflows. Built with a Next.js frontend and a Django REST Framework backend, it uses WebSockets for real-time buyer-seller messaging, manages trade state transitions, and uses PostgreSQL for relational data modeling.",
    tech: [
      "Python",
      "Django REST Framework",
      "Next.js",
      "PostgreSQL",
      "WebSockets",
      "Firebase Auth",
      "JWT",
      "Tailwind CSS",
    ],
    role: "Full-Stack Developer",
    highlights: [
      "Implemented real-time chat between buyers and sellers using WebSockets (Django Channels) and Redis",
      "Built an authentication pipeline combining Firebase OAuth with Django JWT tokens",
      "Designed a normalized PostgreSQL schema for users, listings, messages, and trade records",
      "Developed RESTful APIs with DRF ViewSets, optimizing queries using select_related and prefetch_related",
      "Implemented trade state transitions (Pending -> Accepted -> Completed/Cancelled)",
    ],
    github: "https://github.com/harshalahire07/bookflow",
    featured: true,
  },
  {
    slug: "edgemakers-facility",
    title: "EdgeMakers Multisolutions",
    subtitle: "Facility Management Platform",
    status: "completed",
    description:
      "A facility management platform handling asset tracking, maintenance scheduling, staff coordination, and work order management via REST APIs.",
    longDescription:
      "A facility management system built for EdgeMakers Multisolutions providing a centralized backend for managing assets, scheduled maintenance, work orders, and facility staff. Built with Django REST Framework and PostgreSQL to model hierarchical facility data and role-based workflows.",
    tech: [
      "Python",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "REST API",
      "JWT",
      "Bootstrap",
    ],
    role: "Backend Developer",
    highlights: [
      "Built the RESTful API layer using DRF serializers, ViewSets, and permission classes for resource authorization",
      "Designed normalized PostgreSQL schemas mapping facility hierarchies (Buildings -> Floors -> Assets) and maintenance workflows",
      "Implemented JWT-based authentication with Role-Based Access Control (RBAC) for Admin, Staff, and Viewer roles",
      "Added automated notification triggers using Django signals for work order updates",
    ],
    github: "https://github.com/harshalahire07/EDGEMAKERS-Multisolutions",
    featured: true,
  },
  {
    slug: "dr-precaution",
    title: "Dr. Precaution",
    subtitle: "AI Medical Diagnostic System",
    status: "completed",
    description:
      "A healthcare advisory web application that predicts potential conditions from user-reported symptoms using machine learning classifiers and Cohere API guidance.",
    longDescription:
      "Dr. Precaution is a Flask-based diagnostic advisory application that predicts potential health conditions from user-reported symptoms using trained machine learning classifiers. It maps symptoms, computes prediction probabilities, and integrates the Cohere API to provide contextual precautions, dietary advice, and medication guidance. The backend uses SQLAlchemy with SQLite for local development and PostgreSQL support.",
    tech: [
      "Python",
      "Flask",
      "SQLAlchemy",
      "PostgreSQL",
      "SQLite",
      "Scikit-learn",
      "Cohere API",
      "Pandas",
    ],
    role: "Backend & ML Developer",
    highlights: [
      "Trained and serialized symptom classification models (Decision Tree, Naive Bayes) using Scikit-learn",
      "Integrated the Cohere API to generate contextual explanations, precautions, and dietary recommendations",
      "Built the backend with Flask and SQLAlchemy using normalized schemas with SQLite and PostgreSQL support",
      "Created data preprocessing pipelines using Pandas to clean and vectorize symptom datasets for inference",
    ],
    github: "https://github.com/harshalahire07/My_First_Project",
    featured: true,
  },
  {
    slug: "smart-hydroponics",
    title: "Smart Hydroponics IoT System",
    subtitle: "IoT Sensor & Automation System",
    status: "completed",
    description:
      "1st Prize winner at IoT Tech Fest — An automated telemetry system streaming sensor data from ESP32 microcontrollers to a Django backend.",
    longDescription:
      "An IoT monitoring and automation system for hydroponics management. ESP32 microcontrollers act as edge nodes that stream sensor readings (pH, temperature, humidity, EC) to a central Django backend via MQTT and HTTP. A web dashboard displays live readings and triggers threshold-based automated relay controls.",
    tech: [
      "Python",
      "Django",
      "MQTT",
      "REST API",
      "ESP32",
      "C++",
    ],
    role: "Systems & Backend Developer",
    highlights: [
      "Won 1st Prize at the college IoT Tech Fest for hardware-to-software integration",
      "Implemented MQTT message brokering between ESP32 edge devices and Django consumer services",
      "Built an automated control loop that evaluates incoming telemetry and triggers relay commands based on configured thresholds",
      "Built a WebSocket dashboard for live sensor visualization and threshold alerts",
    ],
    github: null,
    featured: true,
    badge: "1st Prize — IoT Tech Fest",
  },
  {
    slug: "ai-document-verification",
    title: "AI Document Verification & Hallucination Repair",
    subtitle: "Final-Year B.Tech Major Project",
    status: "ongoing",
    description:
      "An ongoing final-year B.Tech project where users upload PDF documents, ask questions, receive page-referenced answers, and verify or repair unsupported claims.",
    longDescription:
      "An ongoing final-year B.Tech major project developed by a team of four students. Users upload PDF documents and ask questions about their contents. The system extracts and processes document text, grounds answers with exact page references and supporting sources, identifies unsupported answers or conflicting information across documents, validates responses against retrieved evidence, and attempts to repair unsupported or incorrect answers.",
    tech: ["Python", "PDF Processing", "LLM Integration"],
    role: "Backend Development & Hallucination Repair (Team of 4)",
    highlights: [
      "Extracting and processing text from uploaded PDF documents with page-level source tracking",
      "Answering user queries grounded in uploaded documents with exact page references and supporting sources",
      "Identifying unsupported answers and detecting conflicting information between documents",
      "Validating generated answers against retrieved evidence and attempting repair of unsupported or incorrect claims (in progress)",
    ],
    github: null,
    featured: true,
    badge: "Ongoing",
  },
];

const PROJECT_ORDER = [
  "bookflow",
  "edgemakers-facility",
  "ai-document-verification",
  "dr-precaution",
  "smart-hydroponics",
] as const;

export function getOrderedProjects(): Project[] {
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const ordered = PROJECT_ORDER.map((slug) => bySlug.get(slug)).filter(
    (p): p is Project => Boolean(p),
  );
  const remaining = projects.filter(
    (p) => !(PROJECT_ORDER as readonly string[]).includes(p.slug),
  );
  return [...ordered, ...remaining];
}
