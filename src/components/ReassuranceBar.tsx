"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, GraduationCap, MapPin, Building2 } from 'lucide-react';

const coreGarantees = [
  {
    id: 1,
    icon: ShieldCheck,
    title: "Moralité & Sécurité",
    description: "Enquêtes de voisinage et casiers judiciaires vérifiés avec rigueur."
  },
  {
    id: 2,
    icon: GraduationCap,
    title: "Formation d'Élite",
    description: "Personnel domestique qualifié, testé et certifié en interne."
  },
  {
    id: 3,
    icon: MapPin,
    title: "Ancrage Territorial",
    description: "Siège social et agence locale basés à Douala, quartier Bepanda."
  },
  {
    id: 4,
    icon: Building2,
    title: "Cadre Légal SARL",
    description: "Établissement officiel structuré pour garantir vos droits depuis 2023."
  }
];

const ReassuranceBar = () => {
  return (
    <div className="w-full bg-[#FCFBFA] border-y border-neutral-200/60 py-12 px-6 md:px-12 overflow-hidden relative">
      
      {/* Arrière-plan : Reprise géométrique des lignes de structure pour une continuité parfaite */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-neutral-200/60" />
        <div className="absolute top-0 left-2/3 w-[1px] h-full bg-neutral-200/60" />
      </div>

      {/* Alignement strict sur les proportions maximales (max-w-7xl) */}
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        
        {/* Grille de distribution fluide à 12 colonnes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-10 gap-x-6 justify-center items-center">
          {coreGarantees.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-3 group flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 px-2 relative"
              >
                {/* Conteneur d'icône premium avec propagation douce de la couleur de marque (Vert Émeraude) */}
                <div className="relative p-3.5 rounded-xl bg-brand-dark border border-neutral-800 text-white shrink-0 transition-all duration-500 group-hover:border-brand-green/30 group-hover:bg-neutral-950 shadow-xl">
                  
                  {/* Halo de lumière vert réactif en arrière-plan */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-lg bg-brand-green/15 -z-10" />
                  
                  {/* Masque SVG pour appliquer le dégradé Blanc vers Vert au survol uniquement sur l'icône */}
                  <svg width="0" height="0" className="absolute">
                    <linearGradient id={`grad-brand-${item.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#00A859" />
                    </linearGradient>
                  </svg>

                  <div className="relative w-5 h-5 flex items-center justify-center">
                    <IconComponent 
                      size={20} 
                      className="transition-all duration-500 text-white"
                      style={{
                        stroke: `url(#grad-brand-${item.id})`
                      }}
                    />
                  </div>
                </div>

                {/* Textes explicatifs */}
                <div className="space-y-1 select-none">
                  <h4 className="text-[12px] font-semibold tracking-wider text-brand-dark font-sans group-hover:text-brand-green transition-colors duration-300 uppercase">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-neutral-500 font-light leading-snug">
                    {item.description}
                  </p>
                </div>

                {/* Séparateurs verticaux élégants (uniquement pour les grands écrans de bureau) */}
                {index < coreGarantees.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-[1px] h-8 bg-neutral-200/60" />
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default ReassuranceBar;