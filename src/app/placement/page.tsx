"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Users, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Clock, 
  Heart, 
  FileText 
} from 'lucide-react';

const PlacementPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Catégories de profils disponibles
  const categories = [
    { id: 'all', label: 'Tous les profils' },
    { id: 'nounou', label: 'Nounous & Nursing' },
    { id: 'cuisine', label: 'Chefs & Cuisiniers' },
    { id: 'gouvernance', label: 'Gouvernantes & Intendance' }
  ];

  // Simulations de profils types certifiés (Anonymisés pour la confidentialité)
  const sampleProfiles = [
    {
      id: "WCC-206",
      category: "nounou",
      role: "Nounou Éveilleuse & Maternelle",
      experience: "5 ans d'expérience (Ancienne crèche)",
      specialty: "Petite enfance (0-3 ans), Secourisme pédiatrique",
      moralScore: "Vérifié A+",
      status: "Disponible immédiatement",
      tags: ["Certifiée WCC", "Secours", "Non-fumeuse"],
      color: "group-hover:text-emerald-600 group-hover:bg-emerald-50 group-hover:border-emerald-200"
    },
    {
      id: "WCC-142",
      category: "cuisine",
      role: "Chef de Cuisine Domestique",
      experience: "8 ans d'expérience (Hôtellerie & Privé)",
      specialty: "Cuisine locale raffinée, Diététique, Gestion des stocks",
      moralScore: "Vérifié A+",
      status: "Disponible sous 7 jours",
      tags: ["Gastronomie", "Hygiène Strict"],
      color: "group-hover:text-amber-600 group-hover:bg-amber-50 group-hover:border-amber-200"
    },
    {
      id: "WCC-309",
      category: "gouvernance",
      role: "Gouvernante de Maison / Majordome",
      experience: "6 ans d'expérience (Résidences de standing)",
      specialty: "Gestion d'équipe, Entretien des textiles de luxe, Protocoles",
      moralScore: "Vérifié A+",
      status: "Disponible immédiatement",
      tags: ["Intendance", "Management"],
      color: "group-hover:text-indigo-600 group-hover:bg-indigo-50 group-hover:border-indigo-200"
    }
  ];

  const filteredProfiles = selectedCategory === 'all' 
    ? sampleProfiles 
    : sampleProfiles.filter(p => p.category === selectedCategory);

  return (
    <main className="w-full min-h-screen bg-[#FCFBFA] pt-36 pb-28 px-6 md:px-12 relative overflow-hidden">
      
      {/* LIGNES DE STRUCTURE */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/3 w-[1px] h-full bg-neutral-300" />
        <div className="absolute top-0 left-2/3 w-[1px] h-full bg-neutral-300" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full space-y-24">
        
        {/* =========================================================================
            SECTION 1 : EN-TÊTE & POSITIONNEMENT HAUT DE GAMME
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-2 text-brand-green font-mono text-[10px] uppercase tracking-[0.25em] font-bold">
              <span>Pôle Majeur 01</span>
              <span className="text-neutral-300">//</span>
              <span>Solutions Résidentielles</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-brand-dark tracking-tight leading-none">
              Placement de Maison <br />de Classe Supérieure.
            </h1>
            <p className="text-neutral-500 font-sans text-sm md:text-base font-light max-w-2xl leading-relaxed pt-2">
              Nous ne faisons pas de la simple mise en relation. Nous sélectionnons l'élite du personnel de maison à Douala à travers un protocole d'enquête exclusif pour sécuriser votre foyer et libérer votre esprit.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
  <a 
    href="/demande-profil"
    className="group relative h-12 px-6 rounded-md flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-wider overflow-hidden border border-brand-green/20 hover:border-brand-green/50 shadow-sm transition-all duration-500 w-full sm:w-auto"
  >
    {/* Dégradé noir-vert linéaire visible par défaut */}
    <div className="absolute inset-0 bg-gradient-to-r from-black via-neutral-950 to-brand-green/30 transition-all duration-500 group-hover:to-brand-green/50 pointer-events-none" />

    {/* Icône Search : Émeraude éclatante par défaut, transitionne doucement vers le blanc */}
    <Search 
      size={14} 
      className="text-brand-green group-hover:text-white transition-colors duration-500 transform group-hover:scale-110 group-hover:-translate-y-0.5 ease-out shrink-0 relative z-10" 
    />
    
    {/* Texte parfaitement contrasté dès le départ */}
    <span className="relative z-10 text-white/90 group-hover:text-white transition-colors duration-500 tracking-widest">
      Lancer un recrutement
    </span>
  </a>
</div>
        </div>

        {/* =========================================================================
            SECTION 2 : LE PROTOCOLE DE SÉCURITÉ DE NIVEAU 3 (3 Piliers)
            ========================================================================= */}
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-green block">Zéro Compromis</span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-dark">Notre Charte de Remplacement & Validation</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-neutral-200/80 p-8 rounded-xl space-y-4 group transition-colors duration-300 hover:border-neutral-300">
              <div className="w-10 h-10 rounded-lg bg-neutral-50 border border-neutral-200/60 flex items-center justify-center text-neutral-500 group-hover:text-emerald-600 group-hover:bg-emerald-50 group-hover:border-emerald-200 transition-all duration-500">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-base font-serif font-bold text-brand-dark">1. Enquête Civile Complète</h3>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                Vérification d'identité systématique, validation du domicile réel par cartographie de proximité et contrôle strict des antécédents de moralité auprès des autorités locales.
              </p>
            </div>

            <div className="bg-white border border-neutral-200/80 p-8 rounded-xl space-y-4 group transition-colors duration-300 hover:border-neutral-300">
              <div className="w-10 h-10 rounded-lg bg-neutral-50 border border-neutral-200/60 flex items-center justify-center text-neutral-500 group-hover:text-indigo-600 group-hover:bg-indigo-50 group-hover:border-indigo-200 transition-all duration-500">
                <Heart size={20} />
              </div>
              <h3 className="text-base font-serif font-bold text-brand-dark">2. Santé & Aptitude Mentale</h3>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                Chaque candidat passe un bilan médical complet (tests cliniques validés) combiné à une évaluation psychotechnique pour valider la gestion du stress et la bienveillance.
              </p>
            </div>

            <div className="bg-white border border-neutral-200/80 p-8 rounded-xl space-y-4 group transition-colors duration-300 hover:border-neutral-300">
              <div className="w-10 h-10 rounded-lg bg-neutral-50 border border-neutral-200/60 flex items-center justify-center text-neutral-500 group-hover:text-amber-600 group-hover:bg-amber-50 group-hover:border-amber-200 transition-all duration-500">
                <Clock size={20} />
              </div>
              <h3 className="text-base font-serif font-bold text-brand-dark">3. Garantie de Remplacement</h3>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                Un défaut d'adaptation ou une absence imprévue ? Notre contrat couvre un remplacement immédiat et sans frais supplémentaires pour assurer la continuité de votre intendance.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION 3 : LES COMPÉTENCES DISPONIBLES (Fiches Spécimens)
            ========================================================================= */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-green block">Vivier de Talents</span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-dark">Aperçu de nos profils en cours d'affectation</h2>
            </div>
            
            {/* Filtre Épuré */}
            <div className="flex flex-wrap gap-2 border-b border-neutral-200/60 pb-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full text-xs transition-all duration-300 ${
                    selectedCategory === cat.id 
                      ? 'bg-brand-dark text-white font-medium' 
                      : 'text-neutral-500 hover:text-brand-dark bg-transparent'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grille des Profils */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProfiles.map((profile, idx) => (
              <div 
                key={idx}
                className="bg-white border border-neutral-200/80 p-6 rounded-xl flex flex-col justify-between space-y-6 relative group hover:border-neutral-300 transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] bg-neutral-100 text-neutral-600 px-2.5 py-0.5 rounded-md font-bold">
                      ID: {profile.id}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-brand-green font-mono font-bold">
                      <Star size={12} fill="currentColor" /> {profile.moralScore}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-serif font-bold text-brand-dark group-hover:text-brand-green transition-colors duration-300">
                      {profile.role}
                    </h3>
                    <p className="text-[11px] text-neutral-400 font-sans font-medium">{profile.experience}</p>
                  </div>

                  <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed pt-2 border-t border-neutral-100">
                    <strong className="text-brand-dark font-medium">Expertise :</strong> {profile.specialty}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <span className="text-[10px] font-sans text-neutral-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                    {profile.status}
                  </span>
                  <a 
                    href="/demande-profil" 
                    className="w-7 h-7 rounded-md bg-neutral-50 border border-neutral-200 text-neutral-400 group-hover:text-brand-green group-hover:border-brand-green/30 flex items-center justify-center transition-all duration-300"
                  >
                    <ArrowRight size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            SECTION 4 : LE PARCOURS DE PLACEMENT (ÉTAPES)
            ========================================================================= */}
        <div className="bg-brand-dark text-white rounded-xl p-8 md:p-12 space-y-10 border border-neutral-900">
          <div className="max-w-2xl space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-green">Accompagnement</span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold">Votre recrutement en 4 étapes clés</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", t: "Expression du besoin", d: "Formulation en ligne ou en agence de vos critères de vie (horaires, garde, type de cuisine, attentes morales)." },
              { step: "02", t: "Sélection & Présentation", d: "Soumission de 2 à 3 dossiers anonymisés correspondants précisément à vos exigences de rigueur." },
              { step: "03", t: "Entretien d'Adéquation", d: "Rencontre organisée au sein de notre agence à Douala pour valider le feeling et les aspects humains." },
              { step: "04", t: "Période d'Essai & Suivi", d: "Signature du contrat d'affectation et suivi psychologique continu du personnel par nos inspecteurs." }
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <span className="block text-xl font-mono font-bold text-brand-green/40 border-b border-neutral-800 pb-2">{item.step}</span>
                <h4 className="text-sm font-serif font-bold text-white pt-1">{item.t}</h4>
                <p className="text-neutral-400 font-sans text-xs font-light leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            SECTION 5 : ACCÈS AUX AUTRES DOCUMENTS DE CONFIANCE (CTA ENCADRÉ)
            ========================================================================= */}
          <div className="border border-neutral-200/80 bg-white rounded-xl p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-brand-green font-mono text-[9px] uppercase tracking-widest font-bold">
                <FileText size={12} />
                <span>Cadre Légal & Sûreté</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-brand-dark">Consultez notre charte de moralité</h3>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                Découvrez comment nous structurons nos audits civils de proximité et nos engagements légaux pour garantir l'inviolabilité de vos espaces de vie privés.
              </p>
            </div>
            <div className="shrink-0 w-full lg:w-auto flex flex-col sm:flex-row gap-4">
              <a 
                href="/charte-confiance" 
                className="h-11 px-6 border border-neutral-200 hover:border-brand-green/60 text-brand-dark rounded-md flex items-center justify-center gap-2.5 font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 group"
              >
                <span>Lire la charte</span>
                <ArrowRight size={13} className="text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a 
                href="/demande-profil" 
                className="h-11 px-6 bg-brand-dark text-white rounded-md flex items-center justify-center gap-2.5 font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:bg-brand-green"
              >
                <span>Soumettre un profil</span>
              </a>
            </div>
          </div>

      </div>
    </main>
  );
};

export default PlacementPage;