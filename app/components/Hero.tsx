"use client";

import { motion } from "framer-motion";
import { Github, Mail } from "lucide-react";

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20"
    >
      <motion.img
        src="/profile.jpg"
        alt="Profile picture"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-32 h-32 rounded-full mb-6 shadow-md object-cover"
      />

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl sm:text-4xl font-semibold mb-2"
      >
        Hi, I'm <span className="text-blue-400 font-bold">Flix Dev</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="text-gray-700 mb-3"
      >
        3rd Year Computer Science Student at Optima
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-gray-600 max-w-xl mb-8 text-sm sm:text-base"
      >
        I build elegant web applications with modern technologies. Passionate about
        clean code, user experience, and turning ideas into reality through software.
      </motion.p>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <button
          onClick={() => scrollTo("projects")}
          className="bg-gray-900 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-800"
        >
          View My Work
        </button>
        <button
          onClick={() => scrollTo("contact")}
          className="border border-gray-300 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100"
        >
          Get In Touch
        </button>
      </div>

      <div className="flex space-x-5">
        <a href="https://github.com/Flix0Flix" target="_blank" rel="noreferrer">
          <Github className="w-6 h-6 hover:text-blue-400" />
        </a>
        <a href="mailto:felix.karlstrom@optistud.fi">
          <Mail className="w-6 h-6 hover:text-blue-400" />
        </a>
      </div>
    </section>
  );
}
