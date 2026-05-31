const projects = [
  {
    id: 1,
    title: "OrderFlow API",
    description:
      "A Spring Boot order orchestration service with idempotent checkout flows, PostgreSQL persistence, and Kafka-backed status events.",
    tags: ["Java", "Spring Boot", "Kafka", "PostgreSQL"],
    github: "#",
    demo: "#",
    status: "Live",
  },
  {
    id: 2,
    title: "AuthGate",
    description:
      "A secure authentication gateway with JWT issuance, refresh token rotation, role-based access, and request auditing.",
    tags: ["Spring Security", "Redis", "Docker", "REST"],
    github: "#",
    demo: "#",
    status: "Live",
  },
  {
    id: 3,
    title: "MetricsHub",
    description:
      "A microservice dashboard API that aggregates service health, latency, and deployment metadata for platform teams.",
    tags: ["Spring Boot", "AWS", "MySQL", "Maven"],
    github: "#",
    demo: "#",
    status: "Beta",
  },
];

export default projects;
