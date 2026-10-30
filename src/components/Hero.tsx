"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen bg-brand-light pt-32 pb-20 md:pb-0 px-6 md:px-12 overflow-hidden flex items-center">
      
      {/* --- LIGNES DE STRUCTURE GÉOMÉTRIQUES (Arrière-plan Luxe) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-neutral-200/60" />
        <div className="absolute top-0 left-2/3 w-[1px] h-full bg-neutral-200/60" />
        <div className="absolute top-1/3 left-0 w-full h-[1px] bg-neutral-200/40" />
      </div>

      {/* --- CONTENEUR PRINCIPAL (Max-w-7xl aligné sur le Header) --- */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* --- BLOC GAUCHE : TEXTES & ACTIONS (7 Colonnes) --- */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 md:space-y-8">
          
          {/* Badge Produit Phare */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-neutral-100 border border-neutral-200/60 rounded-full"
          >
            <Sparkles size={12} className="text-brand-green" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-600 select-none">
              Notre Produit Phare
            </span>
          </motion.div>

          {/* Titre Principal Éditorial (Font Serif) */}
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-brand-dark leading-[1.12] tracking-tight"
          >
            Formation et placement <br />
            de personnel domestique <br />
            <span className="text-brand-green font-serif italic">de confiance.</span>
          </motion.h1>

          {/* Paragraphe Institutionnel Contextuel */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3 max-w-xl text-neutral-600 font-sans text-sm md:text-base font-light leading-relaxed"
          >
            <p>
              <strong className="font-medium text-brand-dark">SARL établie à Douala, quartier Bepanda (2023).</strong> World Changers & Co. façonne des professionnels domestiques hautement qualifiés pour des intérieurs d'exception.
            </p>
          </motion.div>

          {/* Boutons d'Action Ciblés */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#demande-profil"
              className="px-8 py-4 border border-brand-dark hover:border-brand-green text-brand-dark font-sans text-xs font-bold uppercase tracking-[0.15em] rounded-full transition-all duration-300 text-center shadow-sm hover:bg-neutral-50"
            >
              Trouver un profil
            </a>
            
            <a
              href="#recrutement"
              className="group px-8 py-4 bg-brand-dark hover:bg-brand-green text-brand-light font-sans text-xs font-bold uppercase tracking-[0.15em] rounded-full transition-all duration-300 text-center flex items-center justify-center gap-2 shadow-md"
            >
              Rejoindre la formation
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </motion.div>

        </div>

        {/* --- BLOC DROITE : VISUEL GOUVERNANTE PREMIUM (5 Colonnes) --- */}
        <motion.div 
          className="lg:col-span-5 relative flex justify-center items-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.98, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        >
          {/* Halo d'ambiance vert doux arrière-plan */}
          <div className="absolute -inset-4 z-0 pointer-events-none filter blur-3xl opacity-15 bg-radial from-brand-green to-transparent rounded-full" />

          {/* Encadrement et Image */}
          <div className="relative w-full max-w-[380px] md:max-w-[420px] aspect-[4/5] bg-neutral-100 rounded-2xl overflow-hidden border border-neutral-200/40 shadow-xl z-10 group">
            <img 
              src="/images/young-woman-holding-tablet-work.jpg" 
              alt="Gouvernante professionnelle World Changers & Co" 
              className="w-full h-full object-cover object-center transform scale-100 group-hover:scale-102 transition-transform duration-1000 ease-out"
              loading="eager"
            />
            
            {/* Dégradé subtil de finition sur le bas de l'image */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/10 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Badge Volant : Engagement Sécurité */}
          <motion.div 
            className="absolute -bottom-6 -left-4 md:-left-8 bg-white/90 backdrop-blur-md border border-neutral-200 py-3.5 px-5 rounded-xl shadow-xl max-w-[200px] z-20 flex items-start gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 10 }}
            transition={{ delay: 0.8 }}
          >
            <div className="p-2 bg-brand-green/10 rounded-lg text-brand-green shrink-0">
              <ShieldCheck size={18} />
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold mb-0.5">
                Rigueur SARL
              </p>
              <p className="text-[11px] font-sans font-medium text-brand-dark leading-tight">
                Profils vérifiés & Enquêtes de moralité
              </p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;