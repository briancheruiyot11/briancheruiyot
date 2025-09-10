"use client";
import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";
import ConstellationBackground from "../components/Constellation";

export default function Experience() {
  const jobs = [
    {
      id: 1,
      role: "Software Developer",
      company: "Kenya Railways",
      year: "Aug 2024 - Sep 2024",
      details:
        "Developed the \"WakulimaConnect Demo App\" for the Nairobi-Mombasa Show at the Kenya Railways stand representing Railway Training Institute.",
    },
    {
      id: 2,
      role: "ICT Intern",
      company: "KenGen",
      year: "Sep 2022 - Dec 2022",
      details:
        "Gained experience in ICT support, system maintenance, web design, and database management.",
    },
  ];

  return (
    <section
      id="experience"
      className="relative py-20 text-white overflow-hidden"
    >
      <ConstellationBackground />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Section Title Centered */}
        <div className="flex justify-center mb-12">
          <motion.h2
            className="text-3xl font-bold text-center relative inline-block"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Experience
            <motion.span
              className="absolute left-1/2 -bottom-2 w-20 h-1 -translate-x-1/2 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full shadow-lg shadow-cyan-400/50"
              animate={{ scaleX: [1, 1.1, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "center" }}
            />
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative border-l-4 border-blue-500 ml-6 space-y-10">
          {jobs.map((job, i) => (
            <motion.div
              key={job.id}
              className="relative pl-8"
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Briefcase Icon */}
              <div className="absolute -left-[34px] top-2 w-8 h-8 flex items-center justify-center rounded-full bg-cyan-500 border-4 border-black shadow-lg shadow-cyan-400 animate-pulse">
                <FaBriefcase className="text-white text-lg" />
              </div>

              {/* Content */}
              <div className="p-6 bg-white/10 rounded-2xl shadow-lg backdrop-blur-md">
                <h3 className="text-xl font-semibold">{job.role}</h3>
                <p className="text-lg text-cyan-400">{job.company}</p>
                <p className="text-sm text-gray-300 mb-2">{job.year}</p>
                <p className="text-gray-200">{job.details}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
