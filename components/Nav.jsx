"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const sections = ["Inicio","Sobre_Mi","Experiencia", "Proyectos", "Contacto"];

const Nav = () => {
    const [activeSection, setActiveSection] = useState("Inicio");

    useEffect(() => {
    const handleScroll = () => {
        const scrollY = window.scrollY;
        const heights = sections.map((_, i) => i * window.innerHeight);
        const currentSection = sections[
            heights.findIndex(
                (h, i) => scrollY >= h && (i === heights.length - 1 || scrollY < heights[i + 1])
            )
        ] || "Inicio";
        setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className="fixed top-6 right-1/2 translate-x-1/2 flex space-x-6 bg-white/10 backdrop-blur-md rounded-full p-4 shadow-lg z-50 ">
            {sections.map((section) => (
            <motion.div
              key={section}
              whileHover={{ scale: 1.1 }}
              className={`cursor-pointer text-lg px-4 py-2 rounded-full transition-all duration-200 ${
                activeSection === section
                  ? "border-2 border-[#1a73e8] text-[#1a73e8] font-bold bg-[#e8f0fe]"
                  : "text-white"
              }`}
              onClick={() => {
                const element = document.getElementById(section);
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {section}
            </motion.div>
          ))}
        </nav>
      );
    };
    
    export default Nav;
