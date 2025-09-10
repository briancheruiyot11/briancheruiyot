"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import { BookOpen, ChevronDown, ChevronUp, FileText } from "lucide-react";
import ConstellationBackground from "../components/Constellation";

export default function Education() {
  const [openId, setOpenId] = useState(null);

  const toggleCertificates = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const schools = [
    {
      id: 1,
      degree: "Software Engineering",
      school: "Moringa School",
      year: "2025 - Ongoing",
      details:
        "Focused on software engineering, web development, and building real-world applications with modern technologies.",
    },

    // ✅ Professional Certifications block
    {
      id: 1.5,
      degree: "Professional Certifications (8)",
      school: "AMI (Business)",
      year: "2025 - Ongoing",
      details:
        "Earned professional certifications in business, leadership, and AI skills development.",
      certificates: [
        { name: "Self-Management", url: "/images/certificate_1.pdf" },
        { name: "Communication", url: "/images/certificate_2.pdf" },
        { name: "Entrepreneurship", url: "/images/certificate_3.pdf" },
        { name: "Influencing Others", url: "/images/certificate_4.pdf" },
        { name: "Setting Goals for Success", url: "/images/certificate_5.pdf" },
        { name: "Problem Solving", url: "/images/certificate_6.pdf" },
        { name: "Performance Management", url: "/images/certificate_7.pdf" },
        { name: "Emotional Intelligence", url: "/images/certificate_8.pdf" },
      ],
      isCertificateBlock: true,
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
        {/* Section Title */}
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
              {/* Icon */}
              <div className="absolute -left-[34px] top-2 w-8 h-8 flex items-center justify-center rounded-full bg-purple-500 border-4 border-black shadow-lg shadow-purple-400 animate-pulse">
                {school.isCertificateBlock ? (
                  <BookOpen className="text-white w-5 h-5" />
                ) : (
                  <FaGraduationCap className="text-white text-lg" />
                )}
              </div>

              {/* Content */}
              <div className="p-6 bg-white/10 rounded-2xl shadow-lg backdrop-blur-md">
                <h3 className="text-xl font-semibold flex items-center justify-between">
                  {school.degree}
                  {school.isCertificateBlock && (
                    <button
                      onClick={() => toggleCertificates(school.id)}
                      className="ml-3 p-1 rounded-md hover:bg-purple-600 transition"
                    >
                      {openId === school.id ? (
                        <ChevronUp className="w-5 h-5 text-purple-300" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-purple-300" />
                      )}
                    </button>
                  )}
                </h3>
                <p className="text-lg text-cyan-400">{school.school}</p>
                <p className="text-sm text-gray-300 mb-2">{school.year}</p>
                <p className="text-gray-200">{school.details}</p>

                {/* Dropdown Certificates as Cards */}
                <AnimatePresence>
                  {school.isCertificateBlock && openId === school.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6"
                    >
                      {school.certificates.map((cert, idx) => (
                        <motion.a
                          key={idx}
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.97 }}
                          className="p-4 rounded-xl bg-gradient-to-br from-purple-700/40 to-blue-600/30 border border-purple-500/30 shadow-md hover:shadow-purple-400/40 transition-all flex items-center gap-3"
                        >
                          <FileText className="w-6 h-6 text-purple-300" />
                          <span className="text-sm text-gray-100 font-medium">
                            {cert.name}
                          </span>
                        </motion.a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
