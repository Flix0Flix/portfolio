"use client";

import { motion } from "framer-motion";
import { Github } from "lucide-react";

interface Props {
  image: string;
  title: string;
  desc: string;
  tech: string[];
  code: string;
}

export default function ProjectCard({ image, title, desc, tech, code }: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition flex flex-col"
    >
      <img src={image} alt={title} className="h-48 w-full object-cover" />
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
          <p className="text-gray-600 text-sm mb-4">{desc}</p>
          <div className="flex flex-wrap gap-2 mb-4 justify-center md:justify-start">
            {tech.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-gray-100 border border-gray-300 px-2 py-1 rounded-md text-gray-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-start">
          <a
            href={code}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 border border-gray-300 px-3 py-1.5 rounded-md text-sm hover:bg-gray-100 transition"
          >
            <Github className="w-4 h-4" /> Code
          </a>
        </div>
      </div>
    </motion.div>
  );
}
