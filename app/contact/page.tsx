'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Phone, MapPin, Github, Linkedin, FileText, Code2, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", company: "", projectType: "", message: "" });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const projectTypes = [
    "Enterprise Backend Development",
    "Full-Stack Application",
    "API Development & Integration",
    "System Architecture Design",
    "Cloud Infrastructure Setup",
    "Database Optimization",
    "AI/ML Integration",
    "Technical Consultation",
    "Other"
  ];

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
              <Code2 className="w-5 h-5 text-primary" />
              <span className="font-mono text-xs tracking-widest text-primary uppercase">Technical Collaboration</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl text-white font-medium tracking-tight mb-6">
              Let's Build<br />
              <span className="text-primary">Together</span>
            </h1>
            <p className="text-neutral-400 text-lg max-w-2xl">
              Interested in collaborating on an enterprise project or need technical consultation? 
              Let's discuss how we can transform your ideas into scalable, high-performance applications.
            </p>
          </motion.div>
        </section>

        {/* Contact Form & Info */}
        <section className="grid md:grid-cols-2 border-b border-white/10">
          {/* Form */}
          <div className="p-6 md:p-12 border-r border-white/10">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border border-white/10 px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border border-white/10 px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-transparent border border-white/10 px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                    placeholder="Your Company"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2">
                    Project Type
                  </label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full bg-background border border-white/10 px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                  >
                    <option value="">Select project type</option>
                    {projectTypes.map((type, index) => (
                      <option key={index} value={type.toLowerCase().replace(/\s+/g, '-')}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2">
                  Project Details *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-transparent border border-white/10 px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Describe your project, technical requirements, timeline, and any specific challenges..."
                />
              </div>

              <motion.button
                onClick={handleSubmit}
                className="w-full md:w-auto border border-primary bg-primary/10 text-primary px-8 py-4 hover:bg-primary hover:text-background transition-colors flex items-center justify-center gap-3 font-mono text-sm uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitted}
              >
                {isSubmitted ? (
                  <>
                    <span className="animate-spin">⟳</span>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Technical Inquiry</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </motion.button>

              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-primary/10 border border-primary/20 p-4 text-primary text-sm font-mono"
                >
                  ✓ Technical inquiry sent! I'll review and respond within 24 hours.
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* Contact Info */}
          <div className="p-6 md:p-12 bg-secondary/20">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="font-mono text-xs tracking-widest text-primary mb-8 uppercase">Get in Touch</h2>

              <div className="space-y-8">
                <motion.a
                  href="mailto:anandadhital@example.com"
                  className="flex items-start gap-4 group"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:border-primary transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-neutral-500 uppercase mb-1">Email</span>
                    <span className="text-white group-hover:text-primary transition-colors">anandadhital@example.com</span>
                  </div>
                </motion.a>

                <motion.a
                  href="tel:+9779865505986"
                  className="flex items-start gap-4 group"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:border-primary transition-colors">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-neutral-500 uppercase mb-1">Phone / WhatsApp</span>
                    <span className="text-white group-hover:text-primary transition-colors">+977 986 5505 986</span>
                  </div>
                </motion.a>

                <motion.a
                  href="/Ananda_Dhital_CV.pdf"
                  download
                  className="flex items-start gap-4 group"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:border-primary transition-colors">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-neutral-500 uppercase mb-1">Resume / CV</span>
                    <span className="text-white group-hover:text-primary transition-colors">Download Full CV</span>
                  </div>
                </motion.a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-white/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-neutral-500 uppercase mb-1">Location</span>
                    <span className="text-white">
                      Based in Nepal<br />
                      Available for Remote Work Worldwide
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-white/10 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-neutral-500 uppercase mb-1">Availability</span>
                    <span className="text-white">
                      Currently Available<br />
                      For New Projects & Consultations
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-12 pt-8 border-t border-white/10">
                <span className="block text-xs font-mono text-neutral-500 uppercase mb-4">Connect With Me</span>
                <div className="flex gap-4">
                  <motion.div whileHover={{ y: -3 }}>
                    <Link
                      href="https://github.com/anandadhital"
                      target="_blank"
                      className="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-colors"
                    >
                      <Github className="w-5 h-5 text-primary" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -3 }}>
                    <Link
                      href="https://linkedin.com/in/anandadhital"
                      target="_blank"
                      className="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-colors"
                    >
                      <Linkedin className="w-5 h-5 text-primary" />
                    </Link>
                  </motion.div>
                </div>
              </div>

              {/* Response Time */}
              <div className="mt-8 p-4 border border-white/10 bg-background/50">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-primary animate-pulse rounded-full" />
                  <span className="text-xs font-mono text-primary uppercase">Response Time</span>
                </div>
                <p className="text-sm text-neutral-400">
                  I typically respond to technical inquiries within 24 hours. For urgent matters, please call or WhatsApp.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="p-6 md:p-12 border-b border-white/10 bg-secondary/10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-2xl md:text-3xl text-white mb-6 text-center">Common Collaboration Types</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Enterprise Backend",
                  description: "Node.js, Laravel, microservices, database design, and API development for high-traffic applications."
                },
                {
                  title: "Full-Stack Development",
                  description: "End-to-end application development with React/Next.js frontends and scalable backends."
                },
                {
                  title: "Technical Consultation",
                  description: "System architecture review, performance optimization, and technical leadership for development teams."
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  className="border border-white/10 p-6 hover:border-primary/30 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <h3 className="font-display text-xl text-white mb-3">{service.title}</h3>
                  <p className="text-neutral-400 text-sm">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Minimal Footer */}
        <footer className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-center text-xs font-mono uppercase tracking-widest text-neutral-500">
          <span>© {new Date().getFullYear()} Ananda Dhital. Full Stack Developer</span>
          <span className="mt-2 md:mt-0">Available for Remote Collaboration</span>
        </footer>
      </main>
    </div>
  );
}