"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  FileCheck, 
  Fingerprint, 
  UserX, 
  Search, 
  ChevronRight, 
  ShieldCheck, 
  Scale, 
  Building2 
} from 'lucide-react';

const CharteConfiancePage = () => {
  
  // Les 3 niveaux d'audit approfondis (Propagation douce des couleurs)
  const auditSteps = [
    {
      icon: <Fingerprint size={24} />,
      num: "Niveau 01",
      title: "Authentification Civile & Traçabilité",
      description: "Validation physique des pièces d'identité officielles et des cartes d'électeur. Nous effectuons une cartographie terrain pour localiser et certifier le domicile réel du candidat ainsi que celui de ses garants moraux à Douala.",
      points: ["Contrôle du livret de famille et filiations", "Localisation GPS du domicile certifiée", "Entretien obligatoire avec deux garants"],
      color: "group-hover:text-emerald-600 group-hover:bg-emerald-50 group-hover:border-emerald-200"
    },
    {
      icon: <FileCheck size={24} />,
      num: "Niveau 02",
      title: "Investigation des Antécédents (Moralité)",
      description: "Examen rigoureux du passif professionnel et civil. Nous auditons systématiquement les anciens employeurs pour croiser les motifs de rupture et s'assurer d'une probité absolue dans la gestion des espaces privés.",
      points: ["Casier judiciaire (Bulletin N°3) vierge", "Contrôle des références sur les 3 derniers postes", "Enquête d'honorabilité de voisinage"],
      color: "group-hover:text-indigo-600 group-hover:bg-indigo-50 group-hover:border-indigo-200"
    },
    {
      icon: <ShieldAlert size={24} />,
      num: "Niveau 03",
      title: "Évaluation Clinique & Comportementale",
      description: "Validation de la santé globale et de la stabilité psychologique. Chaque profil intègre des analyses médicales complètes et une batterie de tests psychotechniques mesurant le contrôle de soi et la réactivité face aux urgences.",
      points: ["Bilan de santé global récent", "Tests d'aptitudes psychologiques standardisés", "Dépistages et hygiène sanitaire validés"],
      color: "group-hover:text-amber-600 group-hover:bg-amber-50 group-hover:border-amber-200"
    }
  ];

  return (
    <main className="w-full min-h-screen bg-[#FCFBFA] pt-36 pb-28 px-6 md:px-12 relative overflow-hidden">
      
      {/* LIGNES DE STRUCTURE GÉOMÉTRIQUES */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-neutral-300" />
        <div className="absolute top-0 left-1/2 w-[1px] h-full bg-neutral-300" />
        <div className="absolute top-0 left-3/4 w-[1px] h-full bg-neutral-300" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full space-y-24">
        
        {/* =========================================================================
            SECTION 1 : EN-TÊTE INSTITUTIONNEL
            ========================================================================= */}
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-brand-green font-mono text-[10px] uppercase tracking-[0.25em] font-bold">
            <span>Sûreté Institutionnelle</span>
            <span className="text-neutral-300">//</span>
            <span>Protocole de Confiance</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark tracking-tight leading-none">
            La Charte de Moralité <br />& d'Inviolabilité.
          </h1>
          <p className="text-neutral-500 font-sans text-sm md:text-base font-light leading-relaxed pt-2">
            Introduire un collaborateur au sein de son foyer ou de ses bureaux exige des garanties absolues. WORLD CHANGERS & Co SARL applique le protocole d'audit le plus strict de la zone CEMAC pour éliminer tout risque humain.
          </p>
        </div>

        {/* =========================================================================
            SECTION 2 : GRILLE DES 3 NIVEAUX D'AUDIT (PROPAGATION DOUCE)
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {auditSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white border border-neutral-200/80 p-8 rounded-xl flex flex-col justify-between space-y-8 group hover:border-neutral-300 transition-all duration-300"
            >
              <div className="space-y-6">
                {/* Icône à propagation douce contrôlée */}
                <div className={`w-12 h-12 rounded-lg bg-neutral-50 border border-neutral-200/60 flex items-center justify-center text-neutral-500 transition-all duration-500 shrink-0 ${step.color}`}>
                  {step.icon}
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-green bg-brand-green/5 px-2.5 py-1 rounded-full">
                    {step.num}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-brand-dark group-hover:text-brand-green transition-colors duration-300 pt-1">
                    {step.title}
                  </h3>
                  <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed pt-1">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Points d'ancrage techniques */}
              <div className="space-y-2.5 pt-4 border-t border-neutral-100">
                {step.points.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-center gap-2 text-[11px] text-neutral-600 font-sans font-light">
                    <ChevronRight size={12} className="text-brand-green" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* =========================================================================
            SECTION 3 : ENGAGEMENTS LÉGAUX & COUVERTURE DES RISQUES
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-green block">Zéro Litige</span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-dark tracking-tight">
                Une couverture juridique et administrative totale.
              </h2>
            </div>
            <p className="text-neutral-500 font-sans text-xs md:text-sm font-light leading-relaxed">
              En nous confiant votre intendance, vous vous déchargerez de toute complexité réglementaire. Nous agissons en tant qu'employeur ou facilitateur légal pour garantir la totale conformité de vos contrats vis-à-vis du code du travail camerounais.
            </p>
          </div>

          {/* Grille interne droite */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            <div className="bg-white border border-neutral-200/80 p-6 rounded-xl space-y-3">
              <Scale size={20} className="text-brand-green" />
              <h4 className="text-sm font-serif font-bold text-brand-dark">Conformité Sociale</h4>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                Prise en charge complète des déclarations, des contrats d'affectation et des cotisations légales obligatoires.
              </p>
            </div>

            <div className="bg-white border border-neutral-200/80 p-6 rounded-xl space-y-3">
              <UserX size={20} className="text-brand-green" />
              <h4 className="text-sm font-serif font-bold text-brand-dark">Zéro Risque de Rupture</h4>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                En cas de départ, de congé maladie ou de non-convenance, l'intérim ou le remplacement définitif est opéré sous 48h.
              </p>
            </div>

            <div className="bg-white border border-neutral-200/80 p-6 rounded-xl space-y-3">
              <Building2 size={20} className="text-brand-green" />
              <h4 className="text-sm font-serif font-bold text-brand-dark">Médiation Institutionnelle</h4>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                Nos inspecteurs de proximité interviennent mensuellement pour évaluer la qualité de service et réguler les relations.
              </p>
            </div>

            <div className="bg-white border border-neutral-200/80 p-6 rounded-xl space-y-3">
              <ShieldCheck size={20} className="text-brand-green" />
              <h4 className="text-sm font-serif font-bold text-brand-dark">Assurance Responsabilité</h4>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                Une charte assurantielle protège vos biens matériels de valeur contre les incidents domestiques rares mais imprévus.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION 4 : LE CALL TO ACTION DE CONFIANCE SÉCURISÉ
            ========================================================================= */}
        <div className="bg-brand-dark text-white rounded-xl p-8 md:p-16 text-center max-w-5xl mx-auto space-y-6 border border-neutral-900 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-radial from-brand-green/5 via-transparent to-transparent opacity-50 pointer-events-none" />
          
          <div className="space-y-2 relative z-10">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-brand-green">
              Exigence & Sûreté
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-tight max-w-xl mx-auto">
              Bénéficiez dès aujourd'hui d'une tranquillité d'esprit absolue
            </h2>
            <p className="text-neutral-400 font-sans text-xs font-light max-w-md mx-auto leading-relaxed">
              Nos consultants sont à votre disposition pour auditer vos besoins et vous soumettre des profils rigoureusement accrédités.
            </p>
          </div>

          <div className="pt-4 relative z-10 flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/demande-profil"
              className="h-11 px-8 bg-brand-green text-white font-sans text-xs font-bold uppercase tracking-wider rounded-md flex items-center justify-center gap-2 hover:bg-brand-green/90 transition-colors"
            >
              <Search size={14} />
              <span>Demander un profil audité</span>
            </a>
            <a 
              href="/contact"
              className="h-11 px-8 border border-neutral-700 hover:border-neutral-500 text-white font-sans text-xs font-bold uppercase tracking-wider rounded-md flex items-center justify-center transition-colors"
            >
              Prendre rendez-vous en agence
            </a>
          </div>
        </div>

      </div>
    </main>
  );
};

export default CharteConfiancePage;