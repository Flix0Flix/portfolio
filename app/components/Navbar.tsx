"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="font-semibold text-lg">
          <span className="text-blue-400">&lt;/&gt;</span> DevPortfolio
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <button onClick={() => scrollTo("about")} className="hover:text-blue-400">About</button>
          <button onClick={() => scrollTo("skills")} className="hover:text-blue-400">Skills</button>
          <button onClick={() => scrollTo("projects")} className="hover:text-blue-400">Projects</button>
          <button onClick={() => scrollTo("contact")} className="hover:text-blue-400">Contact</button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md flex flex-col items-center py-4 space-y-3">
          <button onClick={() => scrollTo("about")} className="hover:text-blue-400">About</button>
          <button onClick={() => scrollTo("skills")} className="hover:text-blue-400">Skills</button>
          <button onClick={() => scrollTo("projects")} className="hover:text-blue-400">Projects</button>
          <button onClick={() => scrollTo("contact")} className="hover:text-blue-400">Contact</button>
        </div>
      )}
    </nav>
  );
}
