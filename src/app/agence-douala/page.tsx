"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Building2, 
  Compass, 
  ArrowRight,
  Briefcase
} from 'lucide-react';

const AgenceDoualaPage = () => {
  
  // Services spécifiques délivrés au sein de l'antenne de Douala
  const localServices = [
    {
      icon: <Building2 size={22} />,
      title: "Bureau d'Audience Privé",
      description: "Un espace confidentiel dédié à la réception des familles et des dirigeants d'entreprises pour définir le cahier des charges des recrutements ou des opérations de supply chain.",
      tag: "Confidentialité",
      color: "group-hover:text-emerald-600 group-hover:bg-emerald-50 group-hover:border-emerald-200"
    },
    {
      icon: <ShieldCheck size={22} />,
      title: "Centre d'Accréditation & d'Enquêtes",
      description: "C'est ici que nos inspecteurs de proximité centralisent les audits civils, reçoivent les garants moraux et valident les dossiers de moralité du personnel de maison.",
      tag: "Sûreté Locale",
      color: "group-hover:text-indigo-600 group-hover:bg-indigo-50 group-hover:border-indigo-200"
    },
    {
      icon: <Compass size={22} />,
      title: "Cellule Logistique & Transit Douala",
      description: "Une équipe d'experts dédiée au suivi des opérations portuaires (PAD) et aéroportuaires, accélérant les formalités douanières et l'acheminement du fret.",
      tag: "Opérations",
      color: "group-hover:text-amber-600 group-hover:bg-amber-50 group-hover:border-amber-200"
    }
  ];

  return (
    <main className="w-full min-h-screen bg-[#FCFBFA] pt-36 pb-28 px-6 md:px-12 relative overflow-hidden">
      
      {/* --- LIGNES DE STRUCTURE GÉOMÉTRIQUES --- */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-neutral-300" />
        <div className="absolute top-0 left-1/2 w-[1px] h-full bg-neutral-300" />
        <div className="absolute top-0 left-3/4 w-[1px] h-full bg-neutral-300" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full space-y-24">
        
        {/* =========================================================================
            SECTION 1 : EN-TÊTE & ANCRAGE GÉOGRAPHIQUE
            ========================================================================= */}
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-brand-green font-mono text-[10px] uppercase tracking-[0.25em] font-bold">
            <span>Siège Opérationnel</span>
            <span className="text-neutral-300">//</span>
            <span>Littoral, Cameroun</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark tracking-tight leading-none">
            Notre Agence <br />Principale à Douala.
          </h1>
          <p className="text-neutral-500 font-sans text-sm md:text-base font-light leading-relaxed pt-2">
            Située au carrefour stratégique des affaires et des résidences de standing, l'antenne de Douala centralise l'ingénierie de nos services. C'est le point d'ancrage exclusif où rigueur administrative et proximité humaine se rencontrent.
          </p>
        </div>

        {/* =========================================================================
            SECTION 2 : INFORMATIONS PRATIQUES & BLOC CONTACT (ASYMÉTRIQUE)
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* CÔTÉ GAUCHE : CARTE D'IDENTITÉ DE L'AGENCE (Isolée du flou pour garder l'opacité parfaite du noir) */}
          <div className="lg:col-span-5 bg-brand-dark text-white p-8 md:p-12 rounded-xl flex flex-col justify-between space-y-12 border border-neutral-900 relative overflow-hidden isolation-auto [backdrop-filter:none!important]">
            <div className="absolute -inset-px bg-radial from-brand-green/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            
            <div className="space-y-8 relative z-10">
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-brand-green font-bold uppercase tracking-widest block">Coordonnées Officielles</span>
                <h2 className="text-2xl font-serif font-bold tracking-tight">Antenne Littoral</h2>
              </div>

              {/* Liste des détails pratiques */}
              <div className="space-y-6 font-sans text-xs font-light">
                <div className="flex items-start gap-4">
                  <MapPin size={18} className="text-brand-green shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="block font-medium text-white">Adresse Physique</strong>
                    <span className="text-neutral-400">Quartier Akwa / Bonapriso (Zone résidentielle et d'affaires), Douala, Cameroun</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock size={18} className="text-brand-green shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="block font-medium text-white">Horaires d'Ouverture</strong>
                    <span className="text-neutral-400">Lundi – Vendredi : 08h00 – 17h35</span>
                    <span className="block text-[10px] text-brand-green font-mono font-bold uppercase">Samedi : Sur rendez-vous uniquement</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone size={18} className="text-brand-green shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="block font-medium text-white">Ligne Directe Secrétariat</strong>
                    <span className="text-neutral-400 font-mono font-medium text-sm">+237 2xx xx xx xx / +237 6xx xx xx xx</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail size={18} className="text-brand-green shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="block font-medium text-white">Correspondance Électronique</strong>
                    <span className="text-neutral-400 font-mono">douala@worldchangers.com</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-800 relative z-10">
              <p className="text-[10px] font-sans text-neutral-500 font-light leading-relaxed">
                * Pour toute enquête de moralité ou entretien de garant à l'agence, veuillez vous munir d'une pièce d'identité valide et de votre convocation administrative d'entretien.
              </p>
            </div>
          </div>

          {/* CÔTÉ DROIT : INFRASTRUCTURE & ROLES LOCAUX */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            {localServices.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-neutral-200/80 p-6 md:p-8 rounded-xl flex flex-col sm:flex-row gap-6 group hover:border-neutral-300 transition-all duration-300"
              >
                {/* Icône à propagation douce */}
                <div className={`w-12 h-12 rounded-lg bg-neutral-50 border border-neutral-200/60 flex items-center justify-center text-neutral-500 transition-all duration-500 shrink-0 ${service.color}`}>
                  {service.icon}
                </div>

                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[8px] font-mono font-bold text-brand-green tracking-wider uppercase bg-brand-green/5 px-2 py-0.5 rounded-sm">
                      {service.tag}
                    </span>
                    <h3 className="text-base font-serif font-bold text-brand-dark group-hover:text-brand-green transition-colors duration-300">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* =========================================================================
            SECTION 3 : PLANIFIER UNE RENCONTRE (FORMULAIRE INTÉGRÉ RAPIDE)
            ========================================================================= */}
        <div className="bg-white border border-neutral-200/80 rounded-xl p-8 md:p-12 space-y-8">
          <div className="max-w-xl space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-green block">Prendre Rendez-vous</span>
            <h2 className="text-2xl font-serif font-bold text-brand-dark tracking-tight">Planifiez votre visite à l'agence</h2>
            <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
              Afin de vous accorder une attention exclusive, nos conseillers vous reçoivent de préférence sur rendez-vous planifié. Indiquez vos disponibilités ci-dessous.
            </p>
          </div>

          {/* Formulaire à inputs épurés */}
          <form className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono font-bold text-brand-dark uppercase tracking-wider">Votre nom complet</label>
              <input 
                type="text" 
                placeholder="Ex. Mounir Industry" 
                className="w-full h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-md font-sans text-xs font-light focus:outline-none focus:border-brand-green focus:bg-white transition-all"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono font-bold text-brand-dark uppercase tracking-wider">Pôle d'intérêt principal</label>
              <select 
                className="w-full h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-md font-sans text-xs font-light focus:outline-none focus:border-brand-green focus:bg-white transition-all appearance-none"
                required
              >
                <option value="placement">Placement Domestique Premium</option>
                <option value="formation">Formation Professionnelle</option>
                <option value="negoce">Négoce & Commerce Général</option>
                <option value="logistique">Logistique & Fret</option>
              </select>
            </div>

            <div className="space-y-1.5 flex flex-col justify-end">
              <button 
                type="submit"
                className="h-11 w-full bg-brand-dark text-white font-sans text-xs font-bold uppercase tracking-wider rounded-md flex items-center justify-center gap-2 hover:bg-brand-green transition-all duration-300"
              >
                <span>Demander un créneau</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </form>
        </div>

      </div>
    </main>
  );
};

export default AgenceDoualaPage;