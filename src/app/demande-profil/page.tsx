"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  UserCheck, 
  Clock, 
  FileText, 
  ShieldCheck, 
  Users, 
  GraduationCap, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

const DemandeProfilPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    profileType: '',
    urgency: '',
    contractType: 'full-time',
    fullName: '',
    email: '',
    phone: '',
    location: 'Douala',
    specifications: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSelectProfile = (type: string) => {
    setFormData({ ...formData, profileType: type });
  };

  const handleSelectUrgency = (level: string) => {
    setFormData({ ...formData, urgency: level });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Liste des profils avec propagation douce de couleur
  const profileOptions = [
    { id: 'nounou', label: 'Nounou / Nursing pédiatrique', desc: 'Garde d\'enfants, éveil préscolaire et rythmes biologiques.', color: 'group-hover:text-emerald-600 group-hover:bg-emerald-50 group-hover:border-emerald-200', activeColor: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    { id: 'cuisinier', label: 'Chef de Cuisine Domestique', desc: 'Gastronomie locale et internationale, gestion saine des stocks.', color: 'group-hover:text-amber-600 group-hover:bg-amber-50 group-hover:border-amber-200', activeColor: 'text-amber-600 bg-amber-50 border-amber-200' },
    { id: 'gouvernante', label: 'Gouvernante / Majordome', desc: 'Gestion complète de propriété, entretien du linge de luxe et intendance.', color: 'group-hover:text-indigo-600 group-hover:bg-indigo-50 group-hover:border-indigo-200', activeColor: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    { id: 'corporatif', label: 'Personnel Corporatif B2B', desc: 'Agents d\'accueil, chauffeurs professionnels et assistants administratifs.', color: 'group-hover:text-blue-600 group-hover:bg-blue-50 group-hover:border-blue-200', activeColor: 'text-blue-600 bg-blue-50 border-blue-200' }
  ];

  return (
    <main className="w-full min-h-screen bg-[#FCFBFA] pt-36 pb-28 px-6 md:px-12 relative overflow-hidden">
      
      {/* LIGNES DE STRUCTURE GÉOMÉTRIQUES */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/3 w-[1px] h-full bg-neutral-300" />
        <div className="absolute top-0 left-2/3 w-[1px] h-full bg-neutral-300" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 w-full space-y-12">
        
        {/* =========================================================================
            EN-TÊTE DE LA PAGE
            ========================================================================= */}
        <div className="space-y-3 text-center md:text-left">
          <div className="inline-flex items-center gap-2 text-brand-green font-mono text-[10px] uppercase tracking-[0.25em] font-bold">
            <span>Formulaire Mandat d'Acquisition</span>
            <span className="text-neutral-300">//</span>
            <span>Régulation de Profils</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark tracking-tight leading-none">
            Initier un Recrutement.
          </h1>
          <p className="text-neutral-500 font-sans text-xs md:text-sm font-light max-w-2xl leading-relaxed">
            Prenez 2 minutes pour spécifier vos critères d'exigence. Nos inspecteurs de proximité analysent votre demande sous 24h ouvrées pour vous soumettre une pré-sélection de profils accrédités.
          </p>
        </div>

        {/* =========================================================================
            CORPS DU FORMULAIRE INTÉGRIALISÉ
            ========================================================================= */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="bg-white border border-neutral-200/80 rounded-xl p-8 md:p-12 space-y-10">
            
            {/* ÉTAPE 1 : CHOIX DU PROFIL (GRILLE SÉLECTIVE) */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-serif text-sm font-bold text-brand-dark border-b border-neutral-100 pb-2">
                <span className="w-5 h-5 rounded-full bg-brand-dark text-white font-mono text-[10px] flex items-center justify-center">1</span>
                <h2>Nature du profil haut de gamme recherché</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profileOptions.map((opt) => {
                  const isActive = formData.profileType === opt.id;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => handleSelectProfile(opt.id)}
                      className={`p-5 border rounded-lg cursor-pointer transition-all duration-300 group flex flex-col justify-between space-y-2 ${
                        isActive 
                          ? opt.activeColor 
                          : 'border-neutral-200/80 bg-[#FCFBFA] hover:border-neutral-300'
                      }`}
                    >
                      <div className="flex items-start justify-between w-full">
                        <h3 className="text-xs font-serif font-bold text-brand-dark group-hover:text-brand-dark transition-colors">
                          {opt.label}
                        </h3>
                        <div className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 flex items-center justify-center ${
                          isActive ? 'bg-brand-green border-brand-green' : 'border-neutral-300 bg-white'
                        }`} />
                      </div>
                      <p className="text-neutral-500 font-sans text-[11px] font-light leading-normal">
                        {opt.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ÉTAPE 2 : PARAMÈTRES DU CONTRAT & URGENCE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Type de déploiement */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-serif text-sm font-bold text-brand-dark border-b border-neutral-100 pb-2">
                  <span className="w-5 h-5 rounded-full bg-brand-dark text-white font-mono text-[10px] flex items-center justify-center">2</span>
                  <h2>Régime de travail</h2>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, contractType: 'full-time' })}
                    className={`h-11 rounded-md text-xs font-sans transition-all duration-300 border ${
                      formData.contractType === 'full-time'
                        ? 'bg-brand-dark text-white border-brand-dark font-medium'
                        : 'bg-neutral-50 text-neutral-500 border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    Plein Temps (Permanent)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, contractType: 'part-time' })}
                    className={`h-11 rounded-md text-xs font-sans transition-all duration-300 border ${
                      formData.contractType === 'part-time'
                        ? 'bg-brand-dark text-white border-brand-dark font-medium'
                        : 'bg-neutral-50 text-neutral-500 border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    Temps Partiel / Intérim
                  </button>
                </div>
              </div>

              {/* Urgences de traitement */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-serif text-sm font-bold text-brand-dark border-b border-neutral-100 pb-2">
                  <span className="w-5 h-5 rounded-full bg-brand-dark text-white font-mono text-[10px] flex items-center justify-center">3</span>
                  <h2>Niveau d'urgence du besoin</h2>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleSelectUrgency('immediat')}
                    className={`h-11 rounded-md text-xs font-sans transition-all duration-300 border ${
                      formData.urgency === 'immediat'
                        ? 'bg-brand-green text-white border-brand-green font-medium'
                        : 'bg-neutral-50 text-neutral-500 border-neutral-200 hover:border-neutral-300'
                      }`}
                  >
                    Immédiat (Moins de 48h)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectUrgency('standard')}
                    className={`h-11 rounded-md text-xs font-sans transition-all duration-300 border ${
                      formData.urgency === 'standard'
                        ? 'bg-brand-dark text-white border-brand-dark font-medium'
                        : 'bg-neutral-50 text-neutral-500 border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    Sous 7 à 14 jours
                  </button>
                </div>
              </div>

            </div>

            {/* ÉTAPE 3 : IDENTIFICATION DU DEMANDEUR */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-serif text-sm font-bold text-brand-dark border-b border-neutral-100 pb-2">
                <span className="w-5 h-5 rounded-full bg-brand-dark text-white font-mono text-[10px] flex items-center justify-center">4</span>
                <h2>Coordonnées de facturation & civilité</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono font-bold text-brand-dark uppercase tracking-wider">Nom & Prénom / Structure</label>
                  <input 
                    type="text" 
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Ex. Famille / Entreprise" 
                    className="w-full h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-md font-sans text-xs font-light focus:outline-none focus:border-brand-green focus:bg-white transition-all"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono font-bold text-brand-dark uppercase tracking-wider">Téléphone d'urgence</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Ex. +237 6xx xx xx xx" 
                    className="w-full h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-md font-sans text-xs font-light focus:outline-none focus:border-brand-green focus:bg-white transition-all font-mono"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono font-bold text-brand-dark uppercase tracking-wider">Ville de déploiement</label>
                  <input 
                    type="text" 
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-md font-sans text-xs font-light focus:outline-none focus:border-brand-green focus:bg-white transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5 pt-2">
                <label className="block text-[10px] font-mono font-bold text-brand-dark uppercase tracking-wider">Exigences spécifiques ou consignes morales particulières</label>
                <textarea 
                  rows={4}
                  value={formData.specifications}
                  onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                  placeholder="Ex: Aptitudes culinaires diététiques exigées, garde de jumeaux en bas âge, non-fumeur impératif..." 
                  className="w-full p-4 bg-neutral-50 border border-neutral-200 rounded-md font-sans text-xs font-light focus:outline-none focus:border-brand-green focus:bg-white transition-all resize-none"
                />
              </div>
            </div>

            {/* BOUTON DE TRANSMISSION SÉCURISÉE */}
            <div className="pt-4 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-neutral-400 font-sans text-[11px] font-light">
                <ShieldCheck size={16} className="text-brand-green" />
                <span>Données chiffrées & Traitement conforme RGPD / MINPOSTEL</span>
              </div>
              <button
                type="submit"
                disabled={!formData.profileType || !formData.fullName || !formData.phone}
                className="h-12 px-8 bg-brand-dark text-white rounded-md flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:bg-brand-green disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-brand-dark w-full sm:w-auto justify-center"
              >
                <span>Transmettre le cahier des charges</span>
                <ArrowRight size={14} />
              </button>
            </div>

          </form>
        ) : (
          /* =========================================================================
              RETOUR DE SUCCÈS COMPORTEMENTALÉ
              ========================================================================= */
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-neutral-200/90 rounded-xl p-12 text-center space-y-6 max-w-2xl mx-auto"
          >
            <div className="w-14 h-14 rounded-full bg-brand-green/5 border border-brand-green/20 flex items-center justify-center text-brand-green mx-auto">
              <CheckCircle2 size={28} />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-serif font-bold text-brand-dark">Mandat d'Acquisition Enregistré.</h2>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed max-w-md mx-auto">
                Merci pour votre confiance, <span className="font-medium text-brand-dark">{formData.fullName}</span>. Notre cellule d'affectation de Douala a pris en compte votre requête urgente. Un inspecteur vous contactera par téléphone d'ici quelques heures.
              </p>
            </div>

            <div className="pt-4">
              <a 
                href="/poles" 
                className="h-11 px-6 border border-neutral-200 hover:border-neutral-400 text-brand-dark rounded-md inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-all"
              >
                Retourner à l'exploration des pôles
              </a>
            </div>
          </motion.div>
        )}

      </div>
    </main>
  );
};

export default DemandeProfilPage;