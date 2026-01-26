'use client'

import { motion } from "framer-motion";
import { LayoutGrid, Server, Cloud, Cpu, Database, Code2, Shield, Brain, BarChart, Zap, Globe, Layers, Terminal, Workflow } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  Icon: React.ElementType;
  index: number;
  tags: string[];
  category: string;
}

const ServiceCard = ({ title, description, Icon, index, tags, category }: ServiceCardProps) => {
  return (
    <motion.div
      className="group relative p-6 md:p-8 border border-white/10 bg-gradient-to-br from-neutral-900/50 to-neutral-950/50 hover:from-neutral-800/50 hover:to-neutral-900/50 transition-all duration-300 overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      {/* Background glow effect */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />
      
      {/* Category badge */}
      <motion.div 
        className="absolute top-4 right-4"
        initial={{ opacity: 0, rotate: -90 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
      >
        <span className="font-mono text-[10px] text-primary bg-primary/10 px-2 py-1 rounded-full border border-primary/20">
          {category}
        </span>
      </motion.div>
      
      {/* Icon with animation */}
      <motion.div 
        className="mb-6 relative"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
      >
        <motion.div
          className="absolute inset-0 bg-primary/10 rounded-lg blur-xl group-hover:blur-2xl transition-all duration-300"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <Icon className="w-12 h-12 text-primary relative z-10 group-hover:scale-110 transition-transform duration-300" />
      </motion.div>
      
      {/* Title */}
      <motion.h3 
        className="text-xl font-display text-white mb-3 group-hover:text-primary transition-colors duration-300"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.1 + 0.1 }}
      >
        {title}
      </motion.h3>
      
      {/* Description */}
      <motion.p 
        className="text-neutral-400 text-sm mb-6 leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.1 + 0.15 }}
      >
        {description}
      </motion.p>
      
      {/* Tags */}
      <motion.div 
        className="flex flex-wrap gap-2"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
      >
        {tags.slice(0, 3).map((tag, tagIndex) => (
          <motion.span
            key={tagIndex}
            className="px-3 py-1 text-xs font-mono bg-white/5 text-neutral-300 rounded-full border border-white/10 group-hover:border-primary/30 group-hover:text-primary transition-all duration-300"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.1 + 0.25 + tagIndex * 0.05 }}
            whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
          >
            {tag}
          </motion.span>
        ))}
        {tags.length > 3 && (
          <motion.span
            className="px-3 py-1 text-xs font-mono bg-white/5 text-neutral-500 rounded-full border border-white/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.1 + 0.3 }}
          >
            +{tags.length - 3}
          </motion.span>
        )}
      </motion.div>
      
      {/* Hover indicator */}
      <motion.div 
        className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-primary via-primary/50 to-transparent"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      title: "Enterprise Backend",
      description: "Scalable Node.js & TypeScript systems with microservices architecture for high-traffic applications.",
      Icon: Server,
      category: "Backend",
      tags: ["Node.js", "TypeScript", "Microservices", "Express.js", "Nest.js"],
    },
    {
      title: "Full-Stack Apps",
      description: "Modern React/Next.js frontends with robust backends for seamless user experiences.",
      Icon: Code2,
      category: "Frontend",
      tags: ["React.js", "Next.js", "Vue.js", "Tailwind CSS", "TypeScript"],
    },
    {
      title: "Cloud & DevOps",
      description: "AWS infrastructure, Docker containers, and CI/CD pipelines for scalable deployments.",
      Icon: Cloud,
      category: "Infrastructure",
      tags: ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux"],
    },
    {
      title: "API Development",
      description: "Secure RESTful & GraphQL APIs with OAuth/JWT authentication and integration services.",
      Icon: Cpu,
      category: "Integration",
      tags: ["RESTful APIs", "GraphQL", "OAuth 2.0", "JWT", "WebSockets"],
    },
    {
      title: "Database Design",
      description: "MySQL, PostgreSQL optimization, Redis caching, and performance tuning strategies.",
      Icon: Database,
      category: "Data",
      tags: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Query Optimization"],
    },
    {
      title: "AI Integration",
      description: "Machine learning model integration and intelligent feature development.",
      Icon: Brain,
      category: "AI/ML",
      tags: ["Machine Learning", "AI Models", "Chatbots", "Automation"],
    },
    {
      title: "System Architecture",
      description: "Scalable system design and technical leadership for enterprise solutions.",
      Icon: Workflow,
      category: "Architecture",
      tags: ["System Design", "Technical Leadership", "Code Review", "Best Practices"],
    },
    {
      title: "Security & Compliance",
      description: "Secure authentication systems and API security for enterprise applications.",
      Icon: Shield,
      category: "Security",
      tags: ["JWT", "OAuth", "API Security", "Compliance", "Authentication"],
    },
  ];

  return (
    <section id="services" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      {/* Sticky Header */}
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          className="mb-16 md:mb-24 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-3 mb-6"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <motion.div
              animate={{ rotate: [0, 90, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <LayoutGrid className="w-5 h-5 text-primary" />
            </motion.div>
            <span className="font-mono text-sm tracking-[0.25em] uppercase text-primary">Technical Services</span>
          </motion.div>
          
          <motion.h2 
            className="font-display text-4xl md:text-6xl lg:text-7xl text-white font-normal tracking-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Specialized Expertise
          </motion.h2>
          
          <motion.p 
            className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Full-stack development services tailored for enterprise applications and global markets
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>

        {/* Footer CTA */}
        <motion.div 
          className="mt-16 md:mt-24 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 text-neutral-500 font-mono text-sm uppercase tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Zap className="w-4 h-4" />
            <span>Ready to build something amazing?</span>
            <Zap className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;