"use client";

import { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaDatabase,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";
import { SiNextdotjs, SiFlask, SiUbuntu } from "react-icons/si";

export default function About() {
  const [duration, setDuration] = useState(25);
  const [iconSet, setIconSet] = useState([]);
  const controls = useAnimation();
  const [isPaused, setIsPaused] = useState(false);

  const programmingIcons = [
    { name: "HTML", icon: <FaHtml5 />, color: "#E34F26" },
    { name: "CSS", icon: <FaCss3Alt />, color: "#1572B6" },
    { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E" },
    { name: "Node.js", icon: <FaNodeJs />, color: "#68A063" },
    { name: "React", icon: <FaReact />, color: "#61DAFB" },
    { name: "Next.js", icon: <SiNextdotjs />, color: "#FFFFFF" },
    { name: "Python", icon: <FaPython />, color: "#3776AB" },
    { name: "MySQL", icon: <FaDatabase />, color: "#4479A1" },
    { name: "Flask", icon: <SiFlask />, color: "#FFFFFF" },
    { name: "Git", icon: <FaGitAlt />, color: "#F05032" },
    { name: "WSL Ubuntu", icon: <SiUbuntu />, color: "#E95420" },
  ];

  // Adjust speed + repetition based on screen size
  useEffect(() => {
    const updateSpeed = () => {
      if (window.innerWidth < 768) {
        setDuration(40);
        setIconSet([...programmingIcons, ...programmingIcons, ...programmingIcons]); // triple icons for mobile
      } else {
        setDuration(25);
        setIconSet([...programmingIcons, ...programmingIcons]); // double icons for desktop
      }
    };

    updateSpeed();
    window.addEventListener("resize", updateSpeed);
    return () => window.removeEventListener("resize", updateSpeed);
  }, []);

  // Start the infinite animation
  useEffect(() => {
    controls.start({
      x: ["0%", "-75%"],
      transition: { repeat: Infinity, duration: duration, ease: "linear" },
    });
  }, [controls, duration]);

  // Pause/resume without jump
  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  useEffect(() => {
    if (isPaused) {
      controls.stop();
    } else {
      controls.start({
        x: ["0%", "-75%"],
        transition: { repeat: Infinity, duration: duration, ease: "linear" },
      });
    }
  }, [isPaused, controls, duration]);

  return (
    <section id="about" className="py-20 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white glow-text mb-10 relative inline-block">
            About Me
            <motion.span
              className="absolute left-1/2 -bottom-3 w-24 h-1 -translate-x-1/2 bg-gradient-to-r from-purple-500 via-cyan-400 to-blue-500 rounded-full shadow-lg shadow-cyan-400/50"
              animate={{ scaleX: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: 'center' }}
            />
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Passionate about creating exceptional software experiences
          </p>
        </motion.div>

        {/* Intro + Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 items-center">
          {/* Intro */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glow-border p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Hello, I'm Brian</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                A passionate Software developer with 2+ years of experience
                creating beautiful, performant applications. I specialize in
                full-stack web development using modern technologies and love
                turning complex problems into simple, elegant solutions.
              </p>
              <p className="text-gray-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open source projects, or mentoring aspiring
                developers.
              </p>
            </div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center cursor-pointer"
          >
            <img
              src="/images/about-brian.jpg"
              alt="Brian"
              className="rounded-2xl glow-border w-80 h-80 object-cover"
            />
          </motion.div>
        </div>

        {/* Programming Icons Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 overflow-hidden"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Technologies I Work With
          </h3>

          <div className="relative w-full overflow-hidden">
            <motion.div
              className="flex gap-6 min-w-max" // ensures horizontal scrolling
              animate={controls}
            >
              {iconSet.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center glow-border p-4 rounded-lg cursor-pointer min-w-[100px]"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="text-5xl mb-2" style={{ color: item.color }}>
                    {item.icon}
                  </div>
                  <p className="text-white text-sm font-medium text-center">
                    {item.name}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
