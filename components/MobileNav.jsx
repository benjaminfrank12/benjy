"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, User, Briefcase, Mail } from "lucide-react";

const sections = [
  { name: "Inicio", icon: <Home size={20} /> },
  { name: "Sobre_Mi", icon: <User size={20} /> },
  { name: "Experiencia", icon: <Briefcase size={20} /> },
  { name: "Proyectos", icon: <Briefcase size={20} /> },
  { name: "Contacto", icon: <Mail size={20} /> },
];

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Inicio");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heights = sections.map((_, i) => i * window.innerHeight);
      const current = sections[
        heights.findIndex((h, i) => scrollY >= h && (i === heights.length - 1 || scrollY < heights[i + 1]))
      ]?.name || "Inicio";
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeIcon = sections.find((section) => section.name === activeSection)?.icon;

  return (
    <div className="fixed top-4 right-4 z-50">
      {/* Botón de menú */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white/10 backdrop-blur-md p-3 rounded-full shadow-md"
      >
        <span className="text-white text-2xl">{isOpen ? "✖️" : "☰"}</span>
      </button>

      {/* Menú */}
      <motion.div
        initial={{ width: "3rem" }}
        animate={{ width: isOpen ? "12rem" : "3rem" }}
        transition={{ type: "spring", stiffness: 100 }}
        className="mt-1 bg-white/10 backdrop-blur-md rounded-4xl overflow-hidden shadow-lg flex flex-col items-center"
      >
        {/* Mostrar solo el ícono activo si no está abierto */}
        {!isOpen && (
          <div className="flex justify-center items-center w-full h-16 bg-[#e8f0fe] text-[#1a73e8]">
            {activeIcon}
          </div>
        )}

        {/* Mostrar todos si está abierto */}
        <AnimatePresence>
          {isOpen &&
            sections.map((section) => (
              <motion.div
                key={section.name}
                whileHover={{ scale: 1.05 }}
                onClick={() => {
                  const el = document.getElementById(section.name);
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                  setIsOpen(false); // Cerrar menú al hacer clic
                }}
                className={`w-full flex items-center gap-4 px-4 py-3 cursor-pointer transition-all ${
                  activeSection === section.name
                    ? "bg-[#e8f0fe] text-[#1a73e8] font-bold"
                    : "text-white"
                }`}
              >
                {section.icon}
                  {section.name}
              </motion.div>
            ))}
        </AnimatePresence>

      </motion.div>
    </div>
  );
};

export default MobileNav;