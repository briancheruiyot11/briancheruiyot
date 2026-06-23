'use client';

import { motion } from 'framer-motion';
import { Github, Globe } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      whileHover={{ y: -12, scale: 1.02 }}
      className="relative rounded-xl p-6 h-full flex flex-col
                 bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-md
                 border border-blue-500/40 hover:border-blue-400/80
                 shadow-[0_0_15px_rgba(59,130,246,0.4)]
                 hover:shadow-[0_0_25px_rgba(59,130,246,0.7)]
                 transition-all duration-300"
    >
      {/* Active Project Glow */}
      {project.status === 'building' && (
        <div className="absolute inset-0 rounded-xl border border-cyan-400/30 animate-pulse pointer-events-none" />
      )}

      {/* Project Image */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-lg mb-6"
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 object-cover rounded-lg transition-transform duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* Shine Effect */}
        {project.status === 'building' && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -left-1/2 top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shine_4s_linear_infinite]" />
          </div>
        )}
      </motion.div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        {/* Category + Links */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-blue-400 font-medium text-xs tracking-wide uppercase">
            {project.category}
          </span>

          <div className="flex space-x-3 items-center">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/30 transition-colors"
              >
                <Github
                  size={16}
                  className="text-gray-400 hover:text-white"
                />
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 px-3 py-1 rounded-full bg-white/10 hover:bg-blue-500/30 transition-colors"
              >
                <span className="text-sm font-medium text-white">
                  {project.status === 'building'
                    ? 'Coming Soon'
                    : 'Live Demo'}
                </span>

                <Globe size={18} className="text-white" />
              </a>
            )}
          </div>
        </div>

        {/* Status */}
        {project.status === 'building' && (
          <div className="flex items-center gap-2 mb-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
            </span>

            <span className="text-emerald-400 text-[11px] font-medium tracking-[0.12em] uppercase">
              Currently Building
            </span>
          </div>
        )}

        {/* Title */}
        <h4 className="text-xl font-bold text-white mb-2">
          {project.title}
        </h4>

        {/* Description */}
        <p className="text-gray-300 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-blue-600/20 border border-blue-400/40 text-blue-300 rounded-full text-xs font-medium hover:bg-blue-600/30 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}