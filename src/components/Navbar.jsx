'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuTop, setMenuTop] = useState(0);
  const navRef = useRef(null);

  useEffect(() => {
    // navbar shadow after scrolling
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // measure navbar height and update on resize
    const updateMenuTop = () => {
      const h = navRef.current?.offsetHeight ?? 0;
      setMenuTop(h);
    };
    updateMenuTop();
    window.addEventListener('resize', updateMenuTop);
    return () => window.removeEventListener('resize', updateMenuTop);
  }, []);

  // prevent background scroll when mobile menu is open
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = isOpen ? 'hidden' : original;
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const navItems = [
    { name: 'Home', id: 'hero' },
    { name: 'About', id: 'about' },
    { name: 'Education', id: 'education' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' },
  ];

  /** Mobile menu: fixed full-width panel just below the navbar */
  const renderMobileMenu = () => (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      // fixed so it spans the full viewport width (not just the centered container)
      className="md:hidden fixed left-0 w-full bg-black/95 backdrop-blur-md p-4 shadow-lg z-40 overflow-auto"
      style={{
        top: menuTop, // place it directly under the measured navbar height
        maxHeight: `calc(100vh - ${menuTop}px)`, // allow scrolling if menu is taller than viewport
      }}
      role="menu"
      aria-label="Mobile navigation"
    >
      {navItems.map((item) => (
        <button
          key={item.name}
          onClick={() => scrollToSection(item.id)}
          className="block w-full text-left py-3 text-white hover:text-purple-400 transition-colors cursor-pointer text-lg"
          role="menuitem"
        >
          {item.name}
        </button>
      ))}
    </motion.div>
  );

  return (
    <motion.nav
      ref={navRef}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold glow-text cursor-pointer"
            onClick={() => scrollToSection('hero')}
          >
            Brian Cheruiyot
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(item.id)}
                className="text-white hover:text-purple-400 transition-colors duration-200 font-medium cursor-pointer"
              >
                {item.name}
              </motion.button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-purple-400 transition-colors cursor-pointer"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && renderMobileMenu()}
      </div>
    </motion.nav>
  );
}
