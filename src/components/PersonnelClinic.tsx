"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ClipboardCheck, Award, GraduationCap, UserPlus, FileText } from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: ClipboardCheck,
    title: "1. Audit & Identification",
    desc: "Sélection stricte sur dossier, vérification des antécédents et des références professionnelles."
  },
  {
    id: 2,
    icon: ShieldAlert,
    title: "2. Enquête de Moralité",
    desc: "Vérification physique des domiciles à Bepanda et ses environs, contrôles de moralité approfondis."
  },
  {
    id: 3,
    icon: GraduationCap,
    title: "3. Formation Intensive",
    desc: "Mise à niveau aux standards hôteliers et de maison de luxe : savoir-être, hygiène et sécurité."
  },
  {
    id: 4,
    icon: Award,
    title: "4. Certification & Suivi",
    desc: "Évaluation finale, accréditation de confiance et suivi régulier des performances chez le client."
  }
];

const PersonnelClinic = () => {
  return (
    <section id="domestique" className="w-full bg-[#FCFBFA] py-24 px-6 md:px-12 relative overflow-hidden">
      
      {/* --- LIGNES DE STRUCTURE GÉOMÉTRIQUES --- */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-neutral-200/60" />
        <div className="absolute top-0 left-2/3 w-[1px] h-full bg-neutral-200/60" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        
        {/* --- EN-TÊTE DE SECTION --- */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-brand-green">
            La Clinique du Personnel Domestique
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-brand-dark leading-tight">
            Notre protocole exclusif de <br />
            qualification et de placement
          </h2>
          <p className="text-neutral-500 font-sans text-xs md:text-sm font-light max-w-xl mx-auto leading-relaxed">
            Parce que laisser un inconnu intégrer votre intimité requiert des certitudes absolues, nous traitons chaque profil selon une rigueur clinique et un cadre légal strict.
          </p>
        </div>

        {/* --- LE PROCESSUS EN 4 ÉTAPES --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-start space-y-4 p-4 border-l border-neutral-200/80 relative"
              >
                <div className="text-brand-green p-1 bg-brand-green/5 rounded-lg">
                  <StepIcon size={20} />
                </div>
                <h3 className="text-sm font-semibold text-brand-dark tracking-wide uppercase font-sans">
                  {step.title}
                </h3>
                <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* --- MODULES DE COMMANDE ET DE RECRUTEMENT (Aucun Shadow) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Module A : Pour les Familles / Entreprises */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            id="demande-profil"
            className="group relative bg-white border border-neutral-200/80 p-8 md:p-12 rounded-2xl flex flex-col justify-between overflow-hidden transition-colors duration-500 hover:border-brand-green/40"
          >
            <div className="absolute -inset-px bg-radial from-brand-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <div className="p-4 bg-brand-dark border border-neutral-800 text-white rounded-xl inline-block transition-all duration-500 group-hover:bg-brand-green group-hover:border-brand-green-dark">
                <UserPlus size={24} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-serif font-medium text-brand-dark">Vous cherchez un profil de confiance ?</h3>
                <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                  Gouvernantes, nounous, cuisiniers, chauffeurs privés. Exprimez vos besoins spécifiques et accédez à nos profils certifiés et moralement irréprochables.
                </p>
              </div>
            </div>

            <div className="pt-10 relative z-10">
              <button className="w-full sm:w-auto px-6 py-3.5 bg-brand-dark text-brand-light text-xs font-bold uppercase tracking-wider rounded-full hover:bg-brand-green transition-colors duration-300">
                Initier une demande de profil
              </button>
            </div>
          </motion.div>

          {/* Module B : Pour les Candidats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            id="recrutement"
            className="group relative bg-white border border-neutral-200/80 p-8 md:p-12 rounded-2xl flex flex-col justify-between overflow-hidden transition-colors duration-500 hover:border-brand-green/40"
          >
            <div className="absolute -inset-px bg-radial from-brand-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <div className="p-4 bg-brand-dark border border-neutral-800 text-white rounded-xl inline-block transition-all duration-500 group-hover:bg-brand-green group-hover:border-brand-green-dark">
                <FileText size={24} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-serif font-medium text-brand-dark">Rejoindre la Clinique de formation ?</h3>
                <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                  Vous souhaitez valoriser vos compétences professionnelles et accéder à des contrats de placement stables au sein de cadres d'exception à Douala ?
                </p>
              </div>
            </div>

            <div className="pt-10 relative z-10">
              <button className="w-full sm:w-auto px-6 py-3.5 border border-brand-dark text-brand-dark text-xs font-bold uppercase tracking-wider rounded-full hover:bg-neutral-50 transition-colors duration-300">
                Déposer une candidature
              </button>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default PersonnelClinic;