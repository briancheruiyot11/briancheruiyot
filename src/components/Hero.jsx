"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Download, FolderOpen, Mail, Github, Linkedin } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 lg:px-12 overflow-hidden pt-24 sm:pt-0"
    >
      {/* Background Glow Effect */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cyan-900/20 via-transparent to-black" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />

      {/* Content Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-6 items-center justify-items-center">
        {/* Left: Intro Text */}
        <div className="text-center lg:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent leading-tight"
          >
            Hi, I’m Brian Cheruiyot
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-6 text-gray-400 text-lg sm:text-xl max-w-xl leading-relaxed mx-auto lg:mx-0"
          >
            A passionate{" "}
            <span className="text-cyan-400">Software Engineer</span> crafting
            scalable applications & elegant digital solutions with modern tech.
          </motion.p>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-8 flex justify-center lg:justify-center gap-6"
          >
            <motion.a
              href="https://github.com/briancheruiyot11"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-purple-500/20 transition-all duration-300 cursor-pointer"
            >
              <Github className="w-6 h-6" style={{ color: "#ffffff" }} />
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/brian-cheruiyot-360644323/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-purple-500/20 transition-all duration-300 cursor-pointer"
            >
              <Linkedin className="w-6 h-6" style={{ color: "#0A66C2" }} />
            </motion.a>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-8 flex flex-row flex-wrap gap-2 sm:gap-4 items-center justify-center"
          >
            <Link href="#projects">
              <button className="flex items-center justify-center gap-2 w-24 sm:w-40 px-3 py-2 rounded-full border-2 border-blue-500 text-blue-500 text-sm sm:text-base font-medium hover:bg-blue-500 hover:text-white transition shadow-md cursor-pointer">
                <FolderOpen size={16} />
                Projects
              </button>
            </Link>

            <Link href="#contact">
              <button className="flex items-center justify-center gap-2 w-24 sm:w-40 px-3 py-2 rounded-full border-2 border-blue-500 text-blue-500 text-sm sm:text-base font-medium hover:bg-blue-500 hover:text-white transition shadow-md cursor-pointer">
                <Mail size={16} />
                Contact
              </button>
            </Link>

            <a
              href="/Briancheruiyot-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center"
            >
              <button className="flex items-center justify-center gap-2 w-24 sm:w-40 px-3 py-2 rounded-full border-2 border-blue-500 text-blue-500 text-sm sm:text-base font-medium hover:bg-blue-500 hover:text-white transition shadow-md cursor-pointer">
                <Download size={16} />
                Resume
              </button>
            </a>
          </motion.div>
        </div>

        {/* Right: Avatar Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center mt-6 lg:mt-0"
        >
          <img
            src="/images/brian.JPEG"
            alt="Brian Cheruiyot"
            className="rounded-full shadow-2xl glow-border w-72 h-72 object-cover cursor-pointer"
          />
        </motion.div>
      </div>
    </section>
  );
}
