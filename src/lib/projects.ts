export interface Project {
  slug: string;
  title: string;
  subtitle: string;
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
    description:
      "A scalable marketplace for trading and purchasing books, featuring real-time chat, JWT hybrid authentication, and a robust RESTful architecture.",
    longDescription:
      "BookFlow is a full-stack application engineered to handle end-to-end book trading workflows. Built with a decoupled Next.js frontend and Django REST Framework backend, it incorporates real-time WebSocket messaging, transaction lifecycle management, and a hybrid Firebase + JWT authentication flow. The system utilizes PostgreSQL for transactional data integrity and normalized schema design.",
    tech: [
      "Django REST Framework",
      "Next.js",
      "PostgreSQL",
      "WebSockets",
      "Firebase Auth",
      "JWT",
      "Tailwind CSS",
      "Python",
    ],
    role: "Full Stack Software Engineer",
    highlights: [
      "Engineered real-time chat functionality using WebSockets (Django Channels) and Redis, reducing message delivery latency to milliseconds",
      "Architected a custom authentication pipeline hybridizing Firebase OAuth with native Django JWTs for seamless cross-platform security",
      "Designed a normalized PostgreSQL schema to maintain strict ACID compliance across users, listings, messages, and trade transactions",
      "Developed comprehensive RESTful APIs with DRF ViewSets, optimizing query performance via prefetch_related and select_related",
      "Implemented state machine logic for trade negotiations (Pending -> Accepted -> Completed/Cancelled)",
    ],
    github: "https://github.com/harshalahire07/bookflow",
    featured: true,
  },
  {
    slug: "edgemakers-facility",
    title: "EdgeMakers Multisolutions",
    subtitle: "Facility Management Platform",
    description:
      "Facility management platform handling asset tracking, maintenance scheduling, staff coordination, and work order management via REST APIs.",
    longDescription:
      "A facility management system built for EdgeMakers Multisolutions providing a centralized backend platform for managing assets, scheduled maintenance, work orders, and facility staff. Built with Django REST Framework for APIs consumed by a frontend client, with PostgreSQL as the production database to handle complex hierarchical data models.",
    tech: [
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "Python",
      "REST API",
      "JWT",
      "Bootstrap",
    ],
    role: "Backend Engineer",
    highlights: [
      "Architected the RESTful API layer using DRF serializers, ViewSets, and strict permission classes for resource authorization",
      "Designed normalized PostgreSQL schemas mapping facility hierarchies (Buildings -> Floors -> Assets) and maintenance workflows",
      "Implemented secure JWT-based authentication with Role-Based Access Control (RBAC) supporting Admin, Staff, and Viewer contexts",
      "Built automated notification mechanisms using Django signals for real-time work order dispatching",
    ],
    github: "https://github.com/harshalahire07/EDGEMAKERS-Multisolutions",
    featured: true,
  },
  {
    slug: "dr-precaution",
    title: "Dr. Precaution",
    subtitle: "AI Medical Diagnostic System",
    description:
      "A healthcare advisory system that predicts diseases from reported symptoms using ML classification models and Cohere LLM integration for precautions.",
    longDescription:
      "Dr. Precaution is a Flask-based medical diagnostic platform that predicts potential health conditions based on user-reported symptoms using trained ML classifiers. The system maps symptoms, computes prediction probabilities, and integrates the Cohere API to deliver contextual precautions, dietary advice, and medication guidance. The backend is architected with SQLAlchemy, using SQLite during local development and PostgreSQL in production.",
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
    role: "Backend & ML Engineer",
    highlights: [
      "Trained and serialized ML classifiers (Decision Tree, Naive Bayes) achieving 90%+ accuracy on cross-validated symptom datasets",
      "Integrated Cohere API to generate contextual medical explanations, precautions, and dietary recommendations for predicted conditions",
      "Architected backend using Flask and SQLAlchemy with normalized schemas, utilizing SQLite in development and PostgreSQL in production",
      "Engineered automated data preprocessing pipelines using Pandas to clean and vectorize symptom datasets for real-time inference",
    ],
    github: "https://github.com/harshalahire07/My_First_Project",
    featured: true,
  },
  {
    slug: "smart-hydroponics",
    title: "Smart Hydroponics IoT System",
    subtitle: "Distributed Sensor Network",
    description:
      "1st Prize winner at IoT Tech Fest — An automated telemetry system streaming real-time sensor data from microcontrollers to a centralized Django backend.",
    longDescription:
      "An end-to-end distributed IoT solution for automated hydroponics management. The architecture relies on ESP32 microcontrollers acting as edge nodes that stream sensor telemetry (pH, temp, humidity, EC) to a central Django backend via MQTT and HTTP protocols. The web dashboard visualizes time-series data and triggers threshold-based automated relay controls.",
    tech: [
      "Python",
      "Django",
      "MQTT",
      "IoT Architecture",
      "REST API",
      "ESP32",
      "C++",
    ],
    role: "Systems Engineer",
    highlights: [
      "Won 1st Prize at college IoT Tech Fest for demonstrating robust hardware-to-software integration and system reliability",
      "Implemented MQTT message brokering between ESP32 edge devices and Django consumer services",
      "Engineered an automated control loop that processes incoming telemetry and dispatches relay-actuation commands based on configured thresholds",
      "Built a real-time WebSocket dashboard for live sensor visualization and designed alert systems for anomalous readings",
    ],
    github: null,
    featured: true,
    badge: "1st Prize",
  },
];
