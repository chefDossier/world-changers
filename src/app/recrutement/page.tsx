"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  UserPlus, 
  ShieldAlert, 
  UploadCloud, 
  CheckCircle2, 
  ArrowRight, 
  FileText, 
  Award,
  BookOpen
} from 'lucide-react';

const RecrutementTalentsPage = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    experienceYears: '1-3',
    neighborhood: '',
    hasGuarantor: 'yes',
    cvFile: null
  });

  // Profils de postes ouverts aux candidatures (Propagation douce des couleurs)
  const jobRoles = [
    { id: 'nounou', title: 'Nounou / Auxiliaire Petite Enfance', area: 'Domestique Premium', color: 'group-hover:text-emerald-600 group-hover:bg-emerald-50 group-hover:border-emerald-200', activeColor: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    { id: 'cuisinier', title: 'Chef de Cuisine / Cuisinier Privé', area: 'Domestique Premium', color: 'group-hover:text-amber-600 group-hover:bg-amber-50 group-hover:border-amber-200', activeColor: 'text-amber-600 bg-amber-50 border-amber-200' },
    { id: 'gouvernante', title: 'Gouvernante de Maison / Majordome', area: 'Domestique Premium', color: 'group-hover:text-indigo-600 group-hover:bg-indigo-50 group-hover:border-indigo-200', activeColor: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    { id: 'logistique', title: 'Agent de Transit / Chauffeur Corp', area: 'Négoce & Supply Chain', color: 'group-hover:text-blue-600 group-hover:bg-blue-50 group-hover:border-blue-200', activeColor: 'text-blue-600 bg-blue-50 border-blue-200' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="w-full min-h-screen bg-[#FCFBFA] pt-36 pb-28 px-6 md:px-12 relative overflow-hidden">
      
      {/* LIGNES DE STRUCTURE GÉOMÉTRIQUES */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-neutral-300" />
        <div className="absolute top-0 left-3/4 w-[1px] h-full bg-neutral-300" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10 w-full space-y-16">
        
        {/* =========================================================================
            SECTION 1 : EN-TÊTE TALENTS & RECRUTEMENT
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-2 text-brand-green font-mono text-[10px] uppercase tracking-[0.25em] font-bold">
              <span>Portail Carrières</span>
              <span className="text-neutral-300">//</span>
              <span>Rejoindre l'Élite</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark tracking-tight leading-none">
              Devenez un Professionnel <br />Accrédité WCC.
            </h1>
            <p className="text-neutral-500 font-sans text-xs md:text-sm font-light max-w-2xl leading-relaxed pt-2">
              Nous recherchons des personnes rigoureuses, intègres et passionnées par leur métier à Douala. Intégrer notre réseau vous garantit un cadre de travail respectueux, des contrats légaux et une rémunération à la hauteur de votre expertise.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right text-[11px] font-mono text-neutral-400">
            <span>Processus d'audit obligatoire après dépôt</span>
          </div>
        </div>

        {/* =========================================================================
            SECTION 2 : LE FORMULAIRE DE CANDIDATURE EN TOUTE CLARTÉ
            ========================================================================= */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="bg-white border border-neutral-200/80 rounded-xl p-8 md:p-12 space-y-10">
            
            {/* ÉTAPE A : SÉLECTION DU POSTE VISÉ */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-serif text-sm font-bold text-brand-dark border-b border-neutral-100 pb-2">
                <Briefcase size={16} className="text-brand-green" />
                <h2>1. Sélectionnez le métier pour lequel vous postulez</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {jobRoles.map((role) => {
                  const isActive = selectedRole === role.id;
                  return (
                    <div
                      key={role.id}
                      onClick={() => setSelectedRole(role.id)}
                      className={`p-4 border rounded-lg cursor-pointer transition-all duration-300 group flex items-center justify-between ${
                        isActive 
                          ? role.activeColor 
                          : 'border-neutral-200/80 bg-[#FCFBFA] hover:border-neutral-300'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <span className="block text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-wider">{role.area}</span>
                        <h3 className="text-xs font-serif font-bold text-brand-dark transition-colors">
                          {role.title}
                        </h3>
                      </div>
                      <div className={`w-3 h-3 rounded-full border transition-all duration-300 flex items-center justify-center shrink-0 ml-4 ${
                        isActive ? 'bg-brand-green border-brand-green' : 'border-neutral-300 bg-white'
                      }`} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ÉTAPE B : INFORMATIONS DU CANDIDAT */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 font-serif text-sm font-bold text-brand-dark border-b border-neutral-100 pb-2">
                <UserPlus size={16} className="text-brand-green" />
                <h2>2. Vos informations professionnelles</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono font-bold text-brand-dark uppercase tracking-wider">Nom complet du candidat</label>
                  <input 
                    type="text" 
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Ex. Samuel Eto'o" 
                    className="w-full h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-md font-sans text-xs font-light focus:outline-none focus:border-brand-green focus:bg-white transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono font-bold text-brand-dark uppercase tracking-wider">Numéro WhatsApp ou Téléphone</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Ex. +237 6xx xx xx xx" 
                    className="w-full h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-md font-sans text-xs font-light focus:outline-none focus:border-brand-green focus:bg-white transition-all font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono font-bold text-brand-dark uppercase tracking-wider">Quartier de résidence (Douala)</label>
                  <input 
                    type="text" 
                    required
                    value={formData.neighborhood}
                    onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                    placeholder="Ex. Bonabéri, Kotto, Akwa" 
                    className="w-full h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-md font-sans text-xs font-light focus:outline-none focus:border-brand-green focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Expérience */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono font-bold text-brand-dark uppercase tracking-wider">Années d'expérience dans ce métier</label>
                  <select 
                    value={formData.experienceYears}
                    onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                    className="w-full h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-md font-sans text-xs font-light focus:outline-none focus:border-brand-green focus:bg-white transition-all appearance-none"
                  >
                    <option value="moins-1">Moins d'un an</option>
                    <option value="1-3">Entre 1 et 3 ans</option>
                    <option value="3-5">Entre 3 et 5 ans</option>
                    <option value="plus-5">Plus de 5 ans d'expérience</option>
                  </select>
                </div>

                {/* Garant moral exigé */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono font-bold text-brand-dark uppercase tracking-wider">Avez-vous au moins 2 garants moraux physiques à Douala ?</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, hasGuarantor: 'yes' })}
                      className={`h-11 rounded-md text-xs font-sans border transition-all ${
                        formData.hasGuarantor === 'yes'
                          ? 'bg-brand-dark text-white border-brand-dark font-medium'
                          : 'bg-neutral-50 text-neutral-500 border-neutral-200'
                      }`}
                    >
                      Oui, absolument
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, hasGuarantor: 'no' })}
                      className={`h-11 rounded-md text-xs font-sans border transition-all ${
                        formData.hasGuarantor === 'no'
                          ? 'bg-brand-dark text-white border-brand-dark font-medium'
                          : 'bg-neutral-50 text-neutral-500 border-neutral-200'
                      }`}
                    >
                      Non / Pas encore
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* ÉTAPE C : CHARGEMENT SIMULÉ DU DOSSIER / CV */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-serif text-sm font-bold text-brand-dark border-b border-neutral-100 pb-2">
                <UploadCloud size={16} className="text-brand-green" />
                <h2>3. Curriculum Vitae ou Références</h2>
              </div>

              <div className="border border-dashed border-neutral-300 rounded-lg p-8 bg-neutral-50/50 text-center space-y-2 hover:bg-neutral-50 transition-colors cursor-pointer relative">
                <UploadCloud size={24} className="text-neutral-400 mx-auto" />
                <div className="text-xs font-sans text-neutral-600">
                  <span className="font-bold text-brand-green">Cliquez pour charger votre CV</span> ou déposez-le ici
                </div>
                <p className="text-[10px] text-neutral-400 font-mono">Format PDF ou Image accepté (Max. 5 Mo)</p>
                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" disabled />
              </div>
            </div>

            {/* AVERTISSEMENT DE RIGUEUR ET VALIDATION */}
            <div className="bg-amber-50/60 border border-amber-200/60 rounded-lg p-5 flex gap-4 items-start">
              <ShieldAlert size={18} className="text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xs font-serif font-bold text-amber-900">Charte de Transparence & d'Inviolabilité</h4>
                <p className="text-amber-800 font-sans text-[11px] font-light leading-relaxed">
                  En soumettant votre candidature, vous acceptez expressément que WORLD CHANGERS & Co SARL procède à une enquête d'honorabilité (vérification de casier judiciaire, appel aux anciens employeurs et contrôle physique de votre adresse géographique). Toute fausse déclaration invalidera définitivement votre dossier.
                </p>
              </div>
            </div>

            {/* ACTION FINALE */}
            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={!selectedRole || !formData.fullName || !formData.phone}
                className="h-12 px-8 bg-brand-dark text-white rounded-md flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:bg-brand-green disabled:opacity-40 disabled:cursor-not-allowed w-full sm:w-auto justify-center"
              >
                <span>Soumettre mon dossier de candidature</span>
                <ArrowRight size={14} />
              </button>
            </div>

          </form>
        ) : (
          /* =========================================================================
              RETOUR DE REUSSITE COMPORTEMENTALE CANDIDAT
              ========================================================================= */
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-neutral-200/90 rounded-xl p-12 text-center space-y-6 max-w-2xl mx-auto"
          >
            <div className="w-14 h-14 rounded-full bg-brand-green/5 border border-brand-green/20 flex items-center justify-center text-brand-green mx-auto">
              <Award size={26} />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-serif font-bold text-brand-dark">Candidature Reçue.</h2>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed max-w-md mx-auto">
                Félicitations <span className="font-medium text-brand-dark">{formData.fullName}</span>, votre pré-inscription est validée pour le poste sélectionné. Notre cellule RH va étudier votre profil. Si votre CV correspond à nos standards, vous recevrez une convocation par SMS/WhatsApp pour un entretien d'évaluation physique à notre agence de Douala.
              </p>
            </div>

            <div className="pt-4">
              <a 
                href="/" 
                className="h-11 px-6 border border-neutral-200 hover:border-neutral-400 text-brand-dark rounded-md inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-all"
              >
                Retourner à l'accueil
              </a>
            </div>
          </motion.div>
        )}

      </div>
    </main>
  );
};

export default RecrutementTalentsPage;