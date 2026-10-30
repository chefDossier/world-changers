"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Ship, CheckCircle2, ArrowRight } from 'lucide-react';

const CommercialHub = () => {
  return (
    <section id="commerce" className="w-full bg-[#FCFBFA] py-24 px-6 md:px-12 relative overflow-hidden border-t border-neutral-200/60">
      
      {/* --- LIGNES DE STRUCTURE GÉOMÉTRIQUES --- */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-neutral-200/60" />
        <div className="absolute top-0 left-2/3 w-[1px] h-full bg-neutral-200/60" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        
        {/* --- GRILLE PRINCIPALE --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* BLOC GAUCHE : COMMERCE GÉNÉRAL (6 Colonnes) */}
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 group relative bg-white border border-neutral-200/80 p-8 md:p-12 rounded-2xl flex flex-col justify-between overflow-hidden transition-colors duration-500 hover:border-brand-green/40"
          >
            <div className="absolute -inset-px bg-radial from-brand-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="p-4 bg-brand-dark border border-neutral-800 text-white rounded-xl inline-block transition-all duration-500 group-hover:bg-brand-green group-hover:border-brand-green-dark">
                <ShoppingBag size={24} />
              </div>
              
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-widest font-bold text-brand-green">Pôle Négoce</span>
                <h3 className="text-2xl md:text-3xl font-serif font-medium text-brand-dark">Commerce Général</h3>
                <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed pt-2">
                  Distribution, négoce et fourniture de biens d’équipements et de marchandises. Nous intervenons comme un partenaire d'approvisionnement réactif pour les entreprises et les particuliers de la région.
                </p>
              </div>

              <ul className="space-y-2.5 pt-4">
                {["Approvisionnement B2B réactif", "Gamme de produits certifiés", "Flexibilité de commande"].map((text, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-xs text-neutral-600 font-sans font-light">
                    <CheckCircle2 size={14} className="text-brand-green shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-10 relative z-10">
              <a href="#contact" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-dark hover:text-brand-green transition-colors duration-300">
                Demander une cotation <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>

          {/* BLOC DROITE : IMPORT / EXPORT (6 Colonnes) */}
          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            id="import-export"
            className="lg:col-span-6 group relative bg-white border border-neutral-200/80 p-8 md:p-12 rounded-2xl flex flex-col justify-between overflow-hidden transition-colors duration-500 hover:border-brand-green/40"
          >
            <div className="absolute -inset-px bg-radial from-brand-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="p-4 bg-brand-dark border border-neutral-800 text-white rounded-xl inline-block transition-all duration-500 group-hover:bg-brand-green group-hover:border-brand-green-dark">
                <Ship size={24} />
              </div>
              
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-widest font-bold text-brand-green">Pôle International</span>
                <h3 className="text-2xl md:text-3xl font-serif font-medium text-brand-dark">Import / Export</h3>
                <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed pt-2">
                  Passerelle logistique sécurisée pour l'échange de marchandises à l'échelle internationale. Nous gérons la conformité réglementaire et l'acheminement de vos flux de fret avec une rigueur absolue.
                </p>
              </div>

              <ul className="space-y-2.5 pt-4">
                {["Gestion douanière & Conformité", "Suivi de cargaison en temps réel", "Réseau de transitaires fiables"].map((text, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-xs text-neutral-600 font-sans font-light">
                    <CheckCircle2 size={14} className="text-brand-green shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-10 relative z-10">
              <a href="#contact" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-dark hover:text-brand-green transition-colors duration-300">
                Étudier un flux logistique <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default CommercialHub;