"use client";

import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const projects = [
    {
      id: 0,
      title: "Jcctc Church Website",
      description:
        "A modern website for Jcctc Church, showcasing their mission, events, and community involvement.",
      category: "Church Website",
      tech: ["React.js", "Next.js", "Vercel"],
      demo: "https://jcctc.vercel.app/",
      image: "/jcctc.png",
      status: "building", // NEW
    },
    {
      id: 1.0,
      title: "GreenLens-Nairobi",
      description:
        "Ai powered platform for environmental conservation in Nairobi.",
      category: "Ai powered platform",
      tech: ["next.js", "tailwind css", "vercel", "render", "grok ai"],
      demo: "https://green-lens-nairobi.vercel.app/",
      image: "/images/greenlens.png",
    },
    {
      id: 2,
      title: "KatPaw",
      description: "A cat adoption platform.",
      category: "Pets",
      tech: ["Next.js", "Tailwind CSS", "Vercel", "Render"],
      demo: "https://katpaw.vercel.app/",
      image: "/images/katpaw.jpg",
    },

    {
      id: 3,
      title: "VeloCity Cars",
      description: "A car store web application.",
      category: "E-Commerce (Cars)",
      tech: ["HTML", "CSS", "JavaScript"],
      demo: "https://velocitycars.vercel.app/",
      image: "/images/velocity.jpg",
    },
    {
      id: 4,
      title: "Smart Goal Planner",
      description: "A smart goal planning tool.",
      category: "Productivity",
      tech: ["Next.js", "Tailwind CSS", "Vercel", "Render"],
      demo: "https://mysmartgoalplanner.vercel.app/",
      image: "/images/goalplanner.jpg",
    },
    {
      id: 5,
      title: "My Car Blog",
      description: "A blog about my car adventures and experiences.",
      category: "Blog",
      tech: ["HTML", "CSS", "JavaScript"],
      demo: "https://mycarblogadventure.vercel.app/",
      image: "/images/carblog.jpg",
    },
    {
      id: 6,
      title: "Event Guest List",
      description:
        "An event management tool to track guests and RSVPs efficiently.",
      category: "Event Manager",
      tech: ["HTML", "CSS", "JavaScript"],
      demo: "https://briancheruiyot11.github.io/Event-Guest-List/",
      image: "/images/eventlist.jpg",
    },
    {
      id: 7,
      title: "Th3Tech Company",
      description:
        "A modern portfolio website showcasing my projects, skills, and experience in web development.",
      category: "Technology",
      tech: ["React.js", "TypeScript", "Vercel"],
      demo: "https://www.th3tech.co.ke/",
      image: "/images/th3tech.jpg",
    },
    {
      id: 8,
      title: "WakulimaConnect Demo App",
      description:
        "A demo mobile app connecting farmers and buyers, showcasing features and user interactions.",
      category: "Mobile App",
      tech: ["Flutter", "Dart", "Android"],
      demo: "https://drive.google.com/file/d/13yekG0bTV5GJnojq7feHfxbrbjLcIzBI/view",
      image: "/images/wakulima.jpg",
    },
    {
      id: 9,
      title: "Local-Skill-Matching-System",
      description:
        "A CLI project that helps connect skilled local workers with service requests.",
      category: "Backend/CLI",
      tech: ["Python", "MySql", "Backend"],
      image: "/images/skillmatching.jpg",
    },

    {
      id: 10,
      title: "Jambo-Kenya",
      description: "A travel blog showcasing the beauty and culture of Kenya.",
      category: "Kenya Travel Website",
      tech: ["HTML", "CSS", "JavaScript"],
      demo: "https://briancheruiyot11.github.io/Jambo-Kenya/",
      image: "/images/jambokenya.png",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-b from-black/20 to-black/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 cursor-default"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white glow-text mb-6 cursor-pointer">
            My Projects
          </h2>

          {/* Pulsing Line */}
          <motion.div
            className="relative w-32 h-1 mx-auto mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full cursor-default"
            animate={{ scaleX: [1, 1.1, 1] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "center" }}
          />

          <p className="text-xl text-gray-300 max-w-3xl mx-auto cursor-default">
            A showcase of my work and creative solutions
          </p>
        </motion.div>

        {/* All Projects in one grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div key={project.id} className="cursor-pointer">
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
