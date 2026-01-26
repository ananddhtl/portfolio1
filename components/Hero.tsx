"use client";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, FileText, Download } from "lucide-react";
import HeroGrid from "./HeroGrid";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadCV = (e: React.MouseEvent) => {
    e.preventDefault();
    const link = document.createElement("a");
    link.href = "/Ananda_Dhital_CV.pdf";
    link.download = "Ananda_Dhital_Full_Stack_Developer_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header
      id="hero"
      className="relative w-full min-h-screen overflow-hidden flex items-center border-b border-white/10"
    >
      <div className="w-full max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-[60%_40%] min-h-screen">
        {/* Left Content */}
        <div className="flex flex-col border-l border-white/10 relative min-h-[400px] lg:min-h-0">
          <motion.div
            className="hidden lg:block absolute top-8 right-8 opacity-60 z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <span className="font-mono text-xs uppercase tracking-widest text-white text-right block">
              Besisahar
              <br />
              Nepal
            </span>
          </motion.div>

          <div className="flex-1 relative">
            <HeroGrid />
          </div>
        </div>

        <div className="flex flex-col justify-center px-4 md:px-12 py-12 md:py-24 lg:py-32 bg-arch-grid relative z-10">
          <motion.div
            className="flex justify-between items-start w-full opacity-60 mb-6 lg:mb-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <span className="font-mono text-xs uppercase tracking-widest text-white">
              4+ Years Experience
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-white text-right lg:hidden">
              Besisahar
              <br />
              Nepal
            </span>
          </motion.div>

          <div className="flex-1 flex flex-col justify-center">
            <div className="relative z-10">
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl tracking-tighter leading-[0.9] text-white font-medium uppercase">
                <motion.span
                  className="block"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0, duration: 0.6, ease: "easeOut" }}
                >
                  Full Stack
                </motion.span>
                <motion.span
                  className="block text-primary"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.6, ease: "easeOut" }}
                >
                  Developer
                </motion.span>
                <motion.span
                  className="block text-2xl sm:text-3xl md:text-3xl font-normal tracking-normal normal-case mt-2 text-black bg-white px-2 py-1 w-fit"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                >
                  Ananda Dhital
                </motion.span>
              </h1>

              <motion.div
                className="mt-6 md:mt-8 flex flex-col gap-6 md:gap-8 border-t border-white/10 pt-6 md:pt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <div>
                  <p className="font-sans text-base md:text-lg max-w-lg text-neutral-300 font-light leading-relaxed  mb-3">
                    "Not a vibe coder. I just love to solve problems in digital
                    way and equal love for every programming language."
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    onClick={scrollToContact}
                    className="group flex items-center justify-center gap-4 border border-primary bg-primary/10 px-6 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300 w-full sm:w-fit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="font-mono text-xs tracking-widest uppercase">
                      Start a Project
                    </span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-all" />
                  </motion.button>

                  <motion.a
                    href="/Ananda_Dhital_CV.pdf"
                    onClick={downloadCV}
                    className="group flex items-center justify-center gap-3 border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition-all duration-300 w-full sm:w-fit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FileText className="w-4 h-4" />
                    <span className="font-mono text-xs tracking-widest uppercase">
                      Download CV
                    </span>
                    <Download className="w-3 h-3 group-hover:translate-y-0.5 transition-all" />
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="w-6 h-6 text-primary" />
      </motion.div>
    </header>
  );
};

export default Hero;
