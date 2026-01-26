"use client";
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Globe,
  Award,
  Cpu,
  Database,
  Cloud,
  Shield,
  Layers,
  Terminal,
  Zap,
} from "lucide-react";

// TechCard Component
const TechCard = ({
  Icon,
  title,
  subtitle,
  index,
}: {
  Icon: React.ElementType;
  title: string;
  subtitle: string;
  index: number;
}) => {
  return (
    <motion.div
      className="p-6 border border-white/10 bg-neutral-900/50 hover:bg-neutral-900 transition-colors group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <motion.div
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
        className="inline-block"
      >
        <Icon className="w-8 h-8 text-primary mb-4" />
      </motion.div>
      <h5 className="font-sans text-lg font-medium text-white mb-1">{title}</h5>
      <p className="font-mono text-xs text-neutral-400 uppercase tracking-wider">
        {subtitle}
      </p>
    </motion.div>
  );
};

const techStack = [
  { Icon: Server, title: "Backend", subtitle: "Node.js / TypeScript /PHP" },
  { Icon: Layers, title: "Frameworks", subtitle: "Laravel / Express.js" },
  {
    Icon: Code2,
    title: "Frontend",
    subtitle: "React / Next.js / Vue.js / HTML / CSS / JS",
  },
  {
    Icon: Database,
    title: "Databases",
    subtitle: "MySQL / PostgreSQL / MongoDB",
  },
  { Icon: Cloud, title: "Cloud", subtitle: "AWS / Docker / Kubernetes" },
  { Icon: Cpu, title: "APIs", subtitle: "REST / GraphQL / Microservices" },
  { Icon: Zap, title: "DevOps", subtitle: "CI/CD / Jenkins / GitHub Actions" },
  { Icon: Shield, title: "Security", subtitle: "JWT / OAuth / API Security" },
];

const About = () => {
  return (
    <section
      id="about"
      className="grid grid-cols-1 md:grid-cols-2 w-full border-b border-white/10"
    >
      {/* Left: Narrative */}
      <motion.div
        className="border-r border-white/10 p-6 md:p-12 flex flex-col justify-between min-h-[500px]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <motion.h4
            className="font-mono text-xs tracking-widest text-primary mb-8 uppercase flex items-center gap-2"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <Globe className="w-3.5 h-3.5" />
            </motion.div>
            My Expertise
          </motion.h4>

          <motion.p
            className="font-sans text-xl md:text-2xl text-white leading-relaxed font-light mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Accomplished Full Stack Developer with 4+ years of progressive
            experience architecting and deploying enterprise-grade applications
            across international markets. Deep expertise in backend systems
            engineering, microservices architecture, RESTful API design, and
            modern JavaScript ecosystems. Demonstrated success building scalable
            solutions for clients in UK, UAE, and US markets. Passionate about
            leveraging AI/ML technologies and emerging frameworks to solve
            complex engineering challenges. Proven ability to lead technical
            initiatives, optimize system performance, and deliver measurable
            business impact in agile environments.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-3 gap-8 border-t border-white/10 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <motion.span
              className="block text-4xl font-display text-primary mb-1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.35 }}
            >
              4+
            </motion.span>
            <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
              Years Experience
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <motion.span
              className="block text-4xl font-display text-primary mb-1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.45 }}
            >
              50K+
            </motion.span>
            <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
              Daily Users
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <motion.span
              className="block text-4xl font-display text-primary mb-1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.55 }}
            >
              60%
            </motion.span>
            <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
              Throughput Gain
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Right: Tech Stack Grid - Updated to 2x4 grid */}
      <div className="p-6 md:p-12 bg-arch-grid">
        <motion.h4
          className="font-mono text-xs tracking-widest text-primary mb-8 uppercase flex items-center gap-2"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="inline-flex"
          >
            <Award className="w-3.5 h-3.5" />
          </motion.div>
          Technical Stack
        </motion.h4>

        <div className="grid grid-cols-2 gap-4">
          {techStack.map((tech, index) => (
            <TechCard key={index} {...tech} index={index} />
          ))}
        </div>

        {/* Additional Skills Mention */}
        <motion.div
          className="mt-8 pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <p className="font-mono text-xs text-neutral-500 uppercase tracking-wider mb-2">
            Additional Skills
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "Python",
              "Redis",
              "Nginx",
              "Apache",
              "Linux",
              "Agile/Scrum",
              "JIRA",
              "Postman",
              "Payment Gateways",
              "WebSockets",
              "AI/ML",
            ].map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-xs font-mono bg-white/5 text-neutral-300 rounded-full border border-white/10"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
