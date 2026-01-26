'use client';

import { motion } from "framer-motion";
import { ExternalLink, FolderOpen, Briefcase, Server, Code2, Database, Cloud, Users, Globe, Award, Zap, MapPin, Calendar, Building2, Cpu, Layers, Workflow, Shield, Brain, Terminal } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";

// Professional Experience Timeline based on your CV
const experiences = [
  {
    company: "W3 Web Technology Ltd.",
    role: "Back End Developer",
    period: "May 2025 – Present",
    location: "London, UK (Remote)",
    description: "Architecting enterprise-grade backend solutions for high-traffic web applications serving global client base.",
    technologies: ["Node.js", "TypeScript", "Express.js", "Microservices", "Docker", "AWS", "MySQL", "PostgreSQL"],
    achievements: [
      "Reduced API response times by 40% through database optimization",
      "Designed and implemented microservices architecture with Docker containerization",
      "Leading AWS cloud infrastructure with auto-scaling and load balancing solutions"
    ],
    icon: Server,
    type: "backend",
  },
  {
    company: "ADROETECH",
    role: "Laravel Developer",
    period: "Sep 2024 – May 2025",
    location: "Dubai, UAE (Remote)",
    description: "Engineered robust RESTful APIs and backend services supporting 50,000+ daily active users.",
    technologies: ["Laravel", "PHP", "RESTful APIs", "Redis", "MySQL", "JWT", "OAuth 2.0"],
    achievements: [
      "Achieved 60% improvement in application throughput with Redis caching",
      "Developed secure authentication systems with JWT and OAuth 2.0",
      "Mentored junior developers and established coding standards"
    ],
    icon: Layers,
    type: "laravel",
  },
  {
    company: "Prologic Solutions",
    role: "Back End Developer",
    period: "Aug 2023 – Sep 2024",
    location: "Kathmandu, Nepal",
    description: "Designed and implemented complex database systems and API integrations for enterprise applications.",
    technologies: ["MySQL", "PostgreSQL", "REST APIs", "Stripe", "PayPal", "GitHub Actions", "CI/CD"],
    achievements: [
      "Processed 10,000+ monthly transactions through payment gateway integrations",
      "Reduced deployment time by 50% with CI/CD pipelines",
      "Reduced server resource consumption by 35% through optimization"
    ],
    icon: Database,
    type: "backend",
  },
  {
    company: "Studify",
    role: "Back End Developer",
    period: "May 2023 – Oct 2023",
    location: "Kathmandu, Nepal",
    description: "Developed scalable backend infrastructure for educational technology platform with real-time features.",
    technologies: ["Laravel", "MySQL", "RESTful APIs", "Real-time", "Documentation"],
    achievements: [
      "Built scalable backend for educational technology platform",
      "Implemented comprehensive API documentation",
      "Enabled seamless integration with mobile and web applications"
    ],
    icon: Workflow,
    type: "laravel",
  },
  {
    company: "Sewa Chautari Pvt Ltd",
    role: "Back-end Developer",
    period: "Oct 2022 – Oct 2023",
    location: "Texas, United States (Remote)",
    description: "Built backend systems for community service platform with geolocation and real-time features.",
    technologies: ["Node.js", "MongoDB", "Geolocation", "WebSockets", "Email/SMS", "Real-time"],
    achievements: [
      "Implemented geolocation features and real-time notifications",
      "Designed complex database architecture for user relationships",
      "Improved user engagement metrics by 45% with notification systems"
    ],
    icon: Globe,
    type: "backend",
  },
  {
    company: "Tukisoft",
    role: "Full-stack Developer",
    period: "Jun 2021 – Aug 2022",
    location: "Pokhara, Nepal",
    description: "Delivered end-to-end web applications with real-time features and responsive interfaces.",
    technologies: ["React.js", "Express.js", "Laravel", "WebSockets", "Socket.io", "CSS Frameworks"],
    achievements: [
      "Implemented real-time features using WebSockets and Socket.io",
      "Created responsive mobile-first user interfaces",
      "Managed complete development lifecycle from requirements to deployment"
    ],
    icon: Code2,
    type: "fullstack",
  },
  {
    company: "Websoft Technologies",
    role: "Developer",
    period: "Jul 2021 – Sep 2021",
    location: "Nepal",
    description: "Gained foundational experience in full-stack development and software methodologies.",
    technologies: ["Full-stack", "Web Development", "Production", "Collaboration"],
    achievements: [
      "Contributed to web development projects",
      "Collaborated with senior developers on production features",
      "Gained foundational software development experience"
    ],
    icon: Terminal,
    type: "fullstack",
  },
];

// Key Metrics from your experience
const metrics = [
  { value: "50K+", label: "Daily Active Users", description: "Supported through Laravel applications" },
  { value: "40%", label: "Response Time Reduction", description: "Through database optimization" },
  { value: "60%", label: "Throughput Improvement", description: "With Redis caching strategies" },
  { value: "35%", label: "Cost Reduction", description: "Through infrastructure optimization" },
  { value: "45%", label: "Engagement Increase", description: "Via notification systems" },
  { value: "50%", label: "Deployment Time Reduction", description: "With CI/CD automation" },
];

// Technical Specializations
const specializations = [
  { title: "Backend Systems", icon: Server, tech: ["Node.js", "TypeScript", "Laravel", "PHP"] },
  { title: "Database Engineering", icon: Database, tech: ["MySQL", "PostgreSQL", "MongoDB", "Redis"] },
  { title: "Cloud & DevOps", icon: Cloud, tech: ["AWS", "Docker", "CI/CD", "Linux"] },
  { title: "API Development", icon: Cpu, tech: ["RESTful APIs", "GraphQL", "WebSockets", "Microservices"] },
  { title: "Security", icon: Shield, tech: ["JWT", "OAuth 2.0", "API Security", "Authentication"] },
  { title: "AI Integration", icon: Brain, tech: ["Machine Learning", "AI Models", "Automation"] },
];

export default function Journey() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="w-full mx-auto max-w-[1920px] md:border-x border-white/10 bg-background pt-16">
        {/* Hero Section */}
        <section className="p-6 md:p-16 border-b border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Briefcase className="w-5 h-5 text-primary" />
              <span className="font-mono text-xs tracking-widest text-primary uppercase">Professional Journey</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl text-white font-medium tracking-tight mb-6">
              Experience &<br />
              <span className="text-primary">Projects</span>
            </h1>
            <p className="text-neutral-400 text-lg max-w-2xl">
              4+ years of progressive experience architecting enterprise-grade applications for global markets (UK, UAE, US). 
              Specializing in backend systems, microservices, and scalable solutions that deliver measurable business impact.
            </p>
          </motion.div>
        </section>

        {/* Key Metrics */}
        <section className="p-6 md:p-12 border-b border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h2 className="font-display text-3xl md:text-4xl text-white mb-2">Impact Metrics</h2>
            <p className="text-neutral-400">Measurable results achieved through technical optimization</p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                className="border border-white/10 p-4 bg-secondary/20 hover:bg-secondary/40 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="font-display text-2xl text-primary mb-1">{metric.value}</div>
                <div className="font-medium text-white text-sm mb-1">{metric.label}</div>
                <div className="text-xs text-neutral-400">{metric.description}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Technical Specializations */}
        <section className="p-6 md:p-12 border-b border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h2 className="font-display text-3xl md:text-4xl text-white mb-2">Technical Specializations</h2>
            <p className="text-neutral-400">Core areas of expertise and technologies</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {specializations.map((spec, index) => (
              <motion.div
                key={index}
                className="border border-white/10 p-6 hover:border-primary/30 transition-colors group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2 border border-white/10 rounded-lg group-hover:border-primary/30">
                    <spec.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-xl text-white">{spec.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {spec.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 text-xs font-mono bg-white/5 text-neutral-300 rounded-full border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Professional Experience Timeline */}
        <section className="p-6 md:p-12 border-b border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="w-5 h-5 text-primary" />
              <h2 className="font-display text-3xl md:text-4xl text-white">Professional Experience</h2>
            </div>
            <p className="text-neutral-400">4+ years building enterprise applications for global markets</p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/10" />
            
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className={`relative mb-12 ${
                  index % 2 === 0 ? 'md:pr-8 md:ml-auto md:w-1/2' : 'md:pl-8 md:mr-auto md:w-1/2'
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Timeline dot */}
                <div className={`absolute top-0 ${
                  index % 2 === 0 ? 'left-[-28px] md:left-[-28px]' : 'left-[-28px] md:right-[-28px]'
                }`}>
                  <div className="w-4 h-4 bg-primary rounded-full border-4 border-background" />
                </div>

                <div className="border border-white/10 bg-secondary/20 p-6 hover:bg-secondary/40 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <exp.icon className="w-5 h-5 text-primary" />
                        <h3 className="font-display text-xl text-white">{exp.role}</h3>
                      </div>
                      <div className="font-medium text-primary">{exp.company}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-primary font-mono">{exp.period}</div>
                      <div className="text-xs text-neutral-400 flex items-center gap-1 justify-end mt-1">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  <p className="text-neutral-300 mb-4">{exp.description}</p>

                  <div className="mb-4">
                    <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">Technologies Used</div>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 text-xs font-mono bg-white/5 text-neutral-300 rounded border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">Key Achievements</div>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="text-sm text-neutral-400 flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      
        {/* CTA Section */}
        <section className="p-6 md:p-16 bg-primary text-background">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-medium mb-2">Ready to build something amazing?</h2>
              <p className="text-background/70">Let's collaborate on your next enterprise project.</p>
            </div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="/contact"
                className="inline-block border-2 border-background px-8 py-4 font-mono text-sm uppercase tracking-wider hover:bg-background hover:text-primary transition-colors"
              >
                Start Your Project
              </Link>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}