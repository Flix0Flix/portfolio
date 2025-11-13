"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-50 text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-blue-400 mb-8">Contact</h2>

        <div className="space-y-5 text-gray-700 text-sm sm:text-base">
          <div className="flex items-center justify-center gap-3">
            <Mail className="w-5 h-5 text-blue-400" />
            <span>felix.karlstrom@optistud.fi</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Phone className="w-5 h-5 text-blue-400" />
            <span>+358 46 938 7990</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <MapPin className="w-5 h-5 text-blue-400" />
            <span>Pietarsaari, Finland</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
