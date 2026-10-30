"use client";

import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Réintégration complète de tous les liens essentiels y compris le Recrutement
  const menuItems = [
    { number: "01", label: "Nos Pôles", href: "/poles" },
    { number: "02", label: "Placement Domestique", href: "/placement", pulse: true },
    { number: "03", label: "Sécurité & Moralité", href: "/charte-confiance" },
    { number: "04", label: "Agence Douala", href: "/agence-douala" },
    { number: "05", label: "Recrutement", href: "/recrutement" },
  ];

  // Variantes d'animation Framer Motion avec typage strict pour éliminer toute erreur TypeScript
  const menuVariants: Variants = {
    hidden: { 
      opacity: 0,
      y: -15,
      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
    },
    visible: { 
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.5, 
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#FCFBFA]/90 via-[#FCFBFA]/95 to-brand-green/5 backdrop-blur-md border-b border-neutral-200/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto h-20 px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
        
        {/* LOGO */}
        <div className="flex items-center shrink-0">
          <a href="/" className="block">
            <img 
              src="/worldchangerslogo.jpg" 
              alt="World Changers & Co Logo" 
              className="h-10 w-auto object-contain"
            />
          </a>
        </div>

        {/* NAVIGATION DESKTOP & AJUSTEMENT DE L'INTERVALLE CRITIQUE POUR ACCUEILLIR LE 5E LIEN */}
        <nav className="hidden lg:flex items-center xl:gap-6 lg:gap-3 transition-all duration-300">
          {menuItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="group flex items-center gap-1.5 py-2 relative whitespace-nowrap"
            >
              <span className="text-[9px] font-mono font-bold text-brand-green/70 transition-colors duration-300 group-hover:text-brand-green">
                {item.number}
              </span>
              <span className="text-neutral-600 font-sans text-xs xl:text-sm font-medium tracking-wide transition-colors duration-300 group-hover:text-brand-dark">
                {item.label}
              </span>
              {/* Ligne d'accentuation épurée */}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-brand-green transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* BOUTON D'ACTION PRINCIPAL (DESKTOP) */}
        <div className="hidden lg:block shrink-0">
          <a 
            href="demande-profil" 
            className="inline-flex items-center gap-2 px-5 h-11 bg-white border border-neutral-200 hover:border-brand-green text-brand-dark hover:text-white hover:bg-brand-green rounded-md font-sans text-xs font-bold uppercase tracking-wider shadow-sm transition-all duration-400 group"
          >
            <span className="whitespace-nowrap">Trouver un profil</span>
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* BOUTON MENU MOBILE */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-brand-dark hover:text-brand-green focus:outline-none transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* RIDEAU DU MENU MOBILE AVEC EFFET RADIAL DOUX ET STAGGER ANIMATION */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="lg:hidden fixed inset-x-0 top-20 bg-[#FCFBFA]/95 border-b border-neutral-200 shadow-xl z-40 overflow-hidden"
          >
            {/* Tache de lumière douce centrée (Effet d'immersion de marque) */}
            <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,168,89,0.08)_0%,transparent_65%)]" />

            <div className="px-6 py-8 space-y-6 flex flex-col relative z-10">
              <div className="flex flex-col space-y-4">
                {menuItems.map((item, index) => (
                  <motion.a
                    variants={itemVariants}
                    key={index}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 py-2 border-b border-neutral-100 text-brand-dark hover:text-brand-green font-sans text-sm font-semibold transition-colors"
                  >
                    <span className="text-[10px] font-mono font-bold text-brand-green">
                      {item.number}
                    </span>
                    <span>{item.label}</span>
                  </motion.a>
                ))}
              </div>
              
              <motion.div variants={itemVariants} className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full h-12 bg-brand-dark text-white font-sans text-xs font-bold uppercase tracking-wider rounded-md flex items-center justify-center gap-2 hover:bg-brand-green transition-all duration-300"
                >
                  <span>Trouver un profil</span>
                  <ArrowUpRight size={14} />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;