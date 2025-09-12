"use client";

import { Github, Linkedin, Twitter, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { SiX } from "react-icons/si"; // X icon
import { FaHeart } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/briancheruiyot11",
      label: "GitHub",
      color: "#ffffff",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/brian-cheruiyot-360644323/",
      label: "LinkedIn",
      color: "#0A66C2",
    },
    {
      icon: SiX, // Replaces Twitter
      href: "https://x.com/BrianCheru3",
      label: "X",
      color: "#ffffff", // or "#1d9bf0" if you want X Blue
    },
  ];

  return (
    <footer className="bg-black/50 backdrop-blur-md border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white glow-text">
              Brian Cheruiyot
            </h3>
            <p className="text-gray-400 max-w-md">
              Software Developer crafting beautiful experiences with modern
              technologies and design.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <div className="space-y-2">
              <button
                onClick={() => {
                  const element = document.getElementById("hero");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="block text-blue-400 hover:text-purple-400 transition-colors cursor-pointer"
              >
                Home
              </button>
              {["About", "Projects", "Contact"].map((link) => (
                <button
                  key={link}
                  onClick={() => {
                    const element = document.getElementById(link.toLowerCase());
                    if (element) element.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="block text-blue-400 hover:text-purple-400 transition-colors cursor-pointer"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="glow-border p-8">
            {/* Reverted title */}
            <h3 className="text-xl font-bold text-white mb-6">Connect</h3>
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, label, href, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-purple-500/20 transition-all duration-300 cursor-pointer"
                >
                  <Icon className="w-6 h-6" style={{ color }} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-blue-400 text-sm">
            © {currentYear} Brian Cheruiyot. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm flex items-center mt-4 md:mt-0">
            Made with <FaHeart className="mx-1 text-red-900" /> and lots of
            coffee
          </p>
        </div>
      </div>
    </footer>
  );
}
