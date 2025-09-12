'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Github, Linkedin, Instagram } from 'lucide-react'; 
import emailjs from '@emailjs/browser';
import { SiX } from "react-icons/si"; // X icon
import Swal from 'sweetalert2'; // ✅ SweetAlert2

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      Swal.fire({
        title: '⚠️ Missing Info',
        text: 'Please fill in all required fields.',
        icon: 'warning',
        confirmButtonColor: '#fbbf24',
        background: '#1f2937',
        color: '#e5e7eb',
      });
      return;
    }

    setIsSubmitting(true);

    const emailSubject = formData.subject
      ? `${formData.subject} - ${formData.email}`
      : `New Contact - ${formData.email}`;

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: emailSubject,
          message: formData.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );

      // ✅ Success popup
      Swal.fire({
        title: 'Message Sent!',
        html: 'Thank you for reaching out. I’ll get back to you soon!<br/>~ Brian ~',  
        icon: 'success',
        confirmButtonColor: '#8b5cf6',
        background: '#1f2937',
        color: '#e5e7eb',
        showClass: { popup: 'animate__animated animate__fadeInDown' },
        hideClass: { popup: 'animate__animated animate__fadeOutUp' },
      });

      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error(error);

      // ❌ Error popup
      Swal.fire({
        title: 'Oops!',
        text: 'Something went wrong. Please try again later.',
        icon: 'error',
        confirmButtonColor: '#f43f5e',
        background: '#1f2937',
        color: '#e5e7eb',
      });
    }

    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: process.env.NEXT_PUBLIC_CONTACT_RECIPIENT,
      href: `mailto:${process.env.NEXT_PUBLIC_CONTACT_RECIPIENT}`,
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+254 797 622 129',
      href: 'tel:+254797622129',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Nairobi, Kenya',
      href: null,
    },
  ];

  const socialLinks = [
    { icon: Github, name: 'GitHub', href: 'https://github.com/briancheruiyot11', color: '#ffffff' },
    { icon: Linkedin, name: 'LinkedIn', href: 'https://www.linkedin.com/in/brian-cheruiyot-360644323/', color: '#0077b5' },
    { icon: SiX, name: 'X', href: 'https://x.com/BrianCheru3', color: "#ffffff" },
    { icon: Instagram, name: 'Instagram', href: 'https://www.instagram.com/_brio11_/', color: '#E1306C' },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-black/40 to-black/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white glow-text mb-6">
            Get In Touch
          </h2>

          <motion.div
            className="relative w-32 h-1 mx-auto mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
            animate={{ scaleX: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'center' }}
          />

          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Let's work together to bring your ideas to life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glow-border p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Let's Work Together</h3>
              <p className="text-gray-300 leading-relaxed mb-8">
                I'm always interested in new opportunities and exciting projects. 
                Whether you have a question, want to collaborate, or just want to say hello, 
                I'd love to hear from you!
              </p>

              <div className="space-y-6">
                {contactInfo.map((info) => (
                  <motion.div
                    key={info.title}
                    whileHover={{ x: 10 }}
                    className="flex items-center space-x-4 cursor-pointer"
                  >
                    <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <info.icon size={20} className="text-purple-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium">{info.title}</h4>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-blue-400 hover:text-purple-400 transition-colors cursor-pointer"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <span className="text-blue-400">{info.value}</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="glow-border p-8">
              <h3 className="text-xl font-bold text-white mb-6">Follow Me</h3>
              <div className="flex space-x-4">
                {socialLinks.map(({ icon: Icon, name, href, color }) => (
                  <motion.a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-purple-500/20 transition-all duration-300 cursor-pointer"
                  >
                    <Icon size={20} style={{ color }} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glow-border p-8 space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Message *</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors resize-none"
                  placeholder="Tell me about your project or idea..."
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all duration-300 flex items-center justify-center space-x-2 ${
                  isSubmitting
                    ? 'bg-gray-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-pink-600 shadow-lg hover:shadow-purple-500/25 cursor-pointer'
                }`}
              >
                <Send size={20} />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
