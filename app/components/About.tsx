"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-blue-400 mb-6">About Me</h2>
        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
          I'm a passionate developer with over 3 years of experience building web applications.
          I specialize in React, TypeScript, and modern web technologies.
          <br /><br />
          When I'm not coding, I'm at the gym or with friends and loved ones.
          <br /><br />
          I believe in writing clean, maintainable code and creating intuitive
          user experiences that make a real difference in people's lives.
        </p>
      </motion.div>
    </section>
  );
}
