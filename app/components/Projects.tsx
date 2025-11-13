"use client";

import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const projects = [
    {
      image: "/projects/diceduel.jpg",
      title: "1v1 Dice Duel Game",
      desc: "A Dice Duel game where you can challenge each other in a 1v1 match to see who rolls the highest number.",
      tech: ["Next.js", "Tailwind CSS", "Postgres DB"],
      code: "https://github.com/Flix0Flix/projekt-1",
    },
    {
      image: "/projects/taskmanager.jpg",
      title: "Task Management App",
      desc: "An interactive task management application.",
      tech: ["JavaScript", "HTML", "CSS"],
      code: "https://github.com/Flix0Flix/task-manager",
    },
    {
      image: "/projects/numberguess.jpg",
      title: "Guess The Number Game",
      desc: "A game where the player has to guess a randomly generated number.",
      tech: ["TypeScript", "CSS", "JavaScript"],
      code: "https://github.com/Flix0Flix/gissatalet",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-white text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-blue-400 mb-10">Featured Projects</h2>
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
