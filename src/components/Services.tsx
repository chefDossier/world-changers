"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Users, ShoppingBag, Ship, ArrowUpRight } from 'lucide-react';

const poles = [
  {
    id: 1,
    icon: Users,
    tag: "Produit Phare",
    title: "Prestation de Service",
    subtitle: "Personnel Domestique d'Élite",
    description: "Recrutement, formation rigoureuse et placement de gouvernantes, nounous et chauffeurs de confiance à Douala.",
    link: "#domestique",
    highlight: true
  },
  {
    id: 2,
    icon: ShoppingBag,
    tag: "Pôle Commercial",
    title: "Commerce Général",
    subtitle: "Distribution & Négoce",
    description: "Fourniture de biens et de services à destination des entreprises et des particuliers avec une réactivité absolue.",
    link: "#commerce",
    highlight: false
  },
  {
    id: 3,
    icon: Ship,
    tag: "Pôle International",
    title: "Import / Export",
    subtitle: "Flux & Logistique",
    description: "Passerelle d'échange de marchandises à l'international, garantissant un suivi réglementaire et sécurisé de vos flux.",
    link: "#import-export",
    highlight: false
  }
];

const Services = () => {
  return (
    <section id="services" className="w-full bg-[#FCFBFA] py-24 px-6 md:px-12 relative overflow-hidden">
      
      {/* --- LIGNES DE STRUCTURE GÉOMÉTRIQUES --- */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-neutral-200/60" />
        <div className="absolute top-0 left-2/3 w-[1px] h-full bg-neutral-200/60" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        
        {/* --- ENTÊTE DE LA SECTION --- */}
        <div className="max-w-2xl mb-20 space-y-4">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-brand-green">
            Pôles d'Activités
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-brand-dark leading-tight">
            Une structure multisectorielle <br />
            dédiée à l'excellence.
          </h2>
          <p className="text-neutral-500 font-sans text-xs md:text-sm font-light max-w-lg leading-relaxed">
            World Changers & Co Sarl combine la rigueur opérationnelle du placement de personnel domestique avec la puissance logistique du commerce et des échanges internationaux.
          </p>
        </div>

        {/* --- GRILLE DES CARTES (Aucun Shadow - Bordures fines uniquement) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {poles.map((pole, index) => {
            const Icon = pole.icon;
            return (
              <motion.div
                key={pole.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`lg:col-span-4 group relative bg-white border border-neutral-200/70 p-8 flex flex-col justify-between rounded-2xl overflow-hidden transition-colors duration-500 hover:border-brand-green/40`}
              >
                {/* Diffusion douce de la couleur en arrière-plan au survol */}
                <div className="absolute -inset-px bg-radial from-brand-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <div>
                  {/* Ligne du haut : Tag & Bouton volant */}
                  <div className="flex items-center justify-between mb-8 relative z-10">
                    <span className={`text-[9px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-md ${
                      pole.highlight 
                        ? 'bg-brand-green/10 text-brand-green' 
                        : 'bg-neutral-100 text-neutral-500'
                    }`}>
                      {pole.tag}
                    </span>
                    <div className="text-neutral-400 group-hover:text-brand-green group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
                      <ArrowUpRight size={16} />
                    </div>
                  </div>

                  {/* Conteneur d'icône : Très visible, propagation douce au survol */}
                  <div className="mb-6 inline-block relative z-10">
                    <div className="p-3.5 rounded-xl bg-brand-dark border border-neutral-800 text-white transition-all duration-500 group-hover:bg-brand-green group-hover:border-brand-green-dark relative overflow-hidden">
                      {/* Gradient SVG interne pour l'icône */}
                      <svg width="0" height="0" className="absolute">
                        <linearGradient id={`icon-grad-${pole.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#ffffff" />
                          <stop offset="100%" stopColor="#ffffff" />
                        </linearGradient>
                      </svg>
                      
                      <Icon 
                        size={22} 
                        className="transition-transform duration-500 group-hover:scale-110" 
                        style={{ stroke: `url(#icon-grad-${pole.id})` }}
                      />
                    </div>
                  </div>

                  {/* Titres et descriptions */}
                  <div className="space-y-2 relative z-10">
                    <h3 className="text-xl font-serif font-medium text-brand-dark">
                      {pole.title}
                    </h3>
                    <p className="text-[11px] uppercase tracking-widest font-semibold text-neutral-400">
                      {pole.subtitle}
                    </p>
                    <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed pt-2">
                      {pole.description}
                    </p>
                  </div>
                </div>

                {/* Lien d'action en bas de carte */}
                <div className="pt-8 relative z-10">
                  <a 
                    href={pole.link}
                    className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold text-brand-dark group-hover:text-brand-green transition-colors duration-300"
                  >
                    Découvrir ce pôle
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;