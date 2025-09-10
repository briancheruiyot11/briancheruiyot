"use client";
import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import ConstellationBackground from "../components/Constellation";

export default function Education() {
  const schools = [
    {
      id: 1,
      degree: "Software Engineering",
      school: "Moringa School",
      year: "2025 - Ongoing",
      details:
        "Focused on software engineering, web development, and building real-world applications with modern technologies.",
    },
    {
      id: 2,
      degree: "Diploma in Information Communication Technology (ICT)",
      school: "Railway Training Institute",
      year: "2021 - 2024",
      details:
        "Gained hands-on experience in ICT support, web design, server management, databases, and information security.",
    },
    {
      id: 3,
      degree: "High School Diploma",
      school: "Sunshine Secondary School",
      year: "2017 - 2021",
    },
  ];

  return (
    <section
      id="education"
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
            Education
            <motion.span
              className="absolute left-1/2 -bottom-2 w-20 h-1 -translate-x-1/2 bg-gradient-to-r from-purple-500 via-purple-400 to-purple-600 rounded-full shadow-lg shadow-purple-400/50"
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
        <div className="relative border-l-4 border-purple-500 ml-6 space-y-10">
          {schools.map((school, i) => (
            <motion.div
              key={school.id}
              className="relative pl-8"
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Graduation Cap Icon */}
              <div className="absolute -left-[34px] top-2 w-8 h-8 flex items-center justify-center rounded-full bg-purple-500 border-4 border-black shadow-lg shadow-purple-400 animate-pulse">
                <FaGraduationCap className="text-white text-lg" />
              </div>

              {/* Content */}
              <div className="p-6 bg-white/10 rounded-2xl shadow-lg backdrop-blur-md">
                <h3 className="text-xl font-semibold">{school.degree}</h3>
                <p className="text-lg text-cyan-400">{school.school}</p>
                <p className="text-sm text-gray-300 mb-2">{school.year}</p>
                <p className="text-gray-200">{school.details}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
