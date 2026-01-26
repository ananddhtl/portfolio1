import { Server, Cpu, Cloud, Database, Brain, Shield, Terminal, Workflow } from "lucide-react";

export const capabilities = [
  {
    slug: "backend-development",
    title: "Backend Development",
    shortDescription: "Enterprise-grade backend systems with Node.js, TypeScript, and microservices architecture for high-traffic applications.",
    fullDescription: "Expert backend development services specializing in scalable, high-performance systems using Node.js, TypeScript, Express.js, and Nest.js. I design and implement microservices architectures, RESTful/GraphQL APIs, and database solutions serving global markets. Proven track record in optimizing system performance and reducing response times by up to 40% for enterprise clients.",
    Icon: Server,
    features: [
      "Node.js & TypeScript Backend Systems",
      "Microservices Architecture Design",
      "RESTful API & GraphQL Development",
      "Database Design & Optimization",
      "Authentication & Authorization Systems",
      "Performance Optimization & Scaling"
    ],
    stats: [
      { value: "40%", label: "API Response Improvement" },
      { value: "50K+", label: "Daily Active Users Supported" },
      { value: "4+", label: "Years Enterprise Experience" }
    ]
  },
  {
    slug: "fullstack-development",
    title: "Full-Stack Development",
    shortDescription: "End-to-end web application development with modern React, Next.js, and Vue.js ecosystems.",
    fullDescription: "Comprehensive full-stack development services building responsive, performant web applications from frontend to backend. Specializing in React.js, Next.js, Vue.js with TypeScript, Tailwind CSS, and modern component libraries. Experience delivering real-time applications with WebSockets and scalable solutions for international clients.",
    Icon: Terminal,
    features: [
      "React.js & Next.js Applications",
      "Vue.js Frontend Development",
      "TypeScript & Modern JavaScript",
      "Real-time WebSocket Applications",
      "Responsive UI/UX Development",
      "End-to-End Testing & Deployment"
    ],
    stats: [
      { value: "60%", label: "Throughput Improvement" },
      { value: "4+", label: "Countries Served" },
      { value: "35%", label: "Infrastructure Cost Reduction" }
    ]
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    shortDescription: "AWS infrastructure, Docker containerization, and CI/CD pipeline implementation for scalable deployments.",
    fullDescription: "Professional cloud infrastructure and DevOps services including AWS (EC2, S3, Lambda, RDS), Docker containerization, Kubernetes orchestration, and automated CI/CD pipelines. I implement auto-scaling solutions, load balancing, and monitoring systems to ensure high availability and performance for production applications.",
    Icon: Cloud,
    features: [
      "AWS Cloud Infrastructure Setup",
      "Docker & Kubernetes Orchestration",
      "CI/CD Pipeline Automation",
      "Linux Server Administration",
      "Nginx/Apache Configuration",
      "Monitoring & Performance Tuning"
    ],
    stats: [
      { value: "99.9%", label: "Uptime Guarantee" },
      { value: "AWS", label: "Certified Expertise" },
      { value: "Auto-Scaling", label: "Implemented Solutions" }
    ]
  },
  {
    slug: "database-optimization",
    title: "Database Optimization",
    shortDescription: "Advanced database design, query optimization, and Redis caching strategies for high-performance systems.",
    fullDescription: "Database engineering services specializing in MySQL, PostgreSQL, MongoDB design and optimization. Implementing advanced indexing strategies, query optimization, Redis caching, and ORM configurations (Prisma, Eloquent). Experience improving application throughput by 60% through systematic database optimization techniques.",
    Icon: Database,
    features: [
      "MySQL & PostgreSQL Optimization",
      "MongoDB NoSQL Solutions",
      "Redis Caching Strategies",
      "Database Schema Design",
      "Query Performance Tuning",
      "ORM Configuration (Prisma, Eloquent)"
    ],
    stats: [
      { value: "60%", label: "Throughput Improvement" },
      { value: "40%", label: "Response Time Reduction" },
      { value: "50K+", label: "Daily Queries Optimized" }
    ]
  },
  {
    slug: "api-integration",
    title: "API & Integration",
    shortDescription: "Secure RESTful/GraphQL API development and third-party service integration with OAuth/JWT security.",
    fullDescription: "API development and integration services including RESTful API design, GraphQL implementation, and third-party service integration. Specializing in secure authentication systems (JWT, OAuth 2.0), WebSocket real-time communication, and payment gateway integration for e-commerce and enterprise applications.",
    Icon: Cpu,
    features: [
      "RESTful API & GraphQL Development",
      "JWT & OAuth 2.0 Security",
      "Payment Gateway Integration",
      "WebSocket Real-time Communication",
      "Third-party API Integration",
      "API Documentation & Testing"
    ],
    stats: [
      { value: "100%", label: "Security Compliance" },
      { value: "24/7", label: "API Availability" },
      { value: "OAuth 2.0", label: "Industry Standards" }
    ]
  },
  {
    slug: "ai-ml-integration",
    title: "AI/ML Integration",
    shortDescription: "Machine learning model integration and intelligent feature development for modern web applications.",
    fullDescription: "AI and machine learning integration services bringing intelligent features to production applications. Experience integrating ML models for recommendation engines, chatbots, automation, and data-driven user experiences. Passionate about leveraging emerging AI technologies to solve complex engineering challenges.",
    Icon: Brain,
    features: [
      "Machine Learning Model Integration",
      "Intelligent Recommendation Systems",
      "Chatbot & AI Assistant Development",
      "Data-driven Feature Implementation",
      "AI-powered Automation",
      "Predictive Analytics Integration"
    ],
    stats: [
      { value: "AI-Pioneer", label: "Production Integrations" },
      { value: "ML-Models", label: "Successfully Deployed" },
      { value: "Enhanced", label: "User Experience" }
    ]
  },
  {
    slug: "system-architecture",
    title: "System Architecture",
    shortDescription: "Scalable system design, technical leadership, and development workflow optimization.",
    fullDescription: "System architecture and technical leadership services for designing scalable, maintainable software systems. Experience leading technical initiatives, establishing coding standards, optimizing development workflows, and mentoring teams. Proven ability to architect solutions that handle high traffic while maintaining performance and reliability.",
    Icon: Workflow,
    features: [
      "Scalable System Design",
      "Technical Leadership & Mentoring",
      "Code Review & Quality Standards",
      "Development Workflow Optimization",
      "Agile/Scrum Project Guidance",
      "Technical Documentation"
    ],
    stats: [
      { value: "Multi-team", label: "Standards Established" },
      { value: "40%", label: "Deployment Efficiency" },
      { value: "Global", label: "Client Projects" }
    ]
  },
  {
    slug: "security-compliance",
    title: "Security & Compliance",
    shortDescription: "API security implementation, authentication systems, and industry compliance standards.",
    fullDescription: "Application security and compliance services specializing in secure authentication/authorization systems, API security best practices, and industry compliance standards. Implementing JWT, OAuth 2.0, secure payment processing, and vulnerability protection for enterprise applications serving international markets.",
    Icon: Shield,
    features: [
      "JWT & OAuth 2.0 Implementation",
      "API Security Best Practices",
      "Payment Security & Compliance",
      "Vulnerability Assessment",
      "Industry Compliance Standards",
      "Secure Deployment Practices"
    ],
    stats: [
      { value: "100%", label: "Security Audits Passed" },
      { value: "Zero", label: "Major Vulnerabilities" },
      { value: "Compliant", label: "Industry Standards" }
    ]
  }
];