"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  ShieldCheck, 
  GraduationCap, 
  ShoppingBag, 
  Truck, 
  ArrowUpRight, 
  Layers, 
  CheckCircle2,
  Mail
} from 'lucide-react';

const PolesPage = () => {
  // Statistiques d'ancrage institutionnel
  const stats = [
    { value: "98%", label: "Taux de rétention sur le pôle placement" },
    { value: "1,200+", label: "Professionnels formés et certifiés" },
    { value: "15+", label: "Partenaires logistiques internationaux" },
    { value: "B2B / B2C", label: "Flexibilité d'intervention globale" },
  ];

  // Les 3 pôles secondaires avec iconographie à propagation douce
  const secondaryPoles = [
    {
      icon: <GraduationCap size={22} />,
      num: "02",
      title: "Pôle Formation Professionnelle & Certifications",
      description: "Centre d'incubation technique pour les métiers de services et de la gestion domestique. Nous dispensons des modules intensifs en art de la table, thématiques de sécurité, gestion des risques et premiers secours de proximité.",
      tag: "Ingénierie de Formation",
      link: "/recrutement",
      color: "group-hover:text-emerald-600 group-hover:bg-emerald-50 group-hover:border-emerald-200"
    },
    {
      icon: <ShoppingBag size={22} />,
      num: "03",
      title: "Pôle Négoce International & Commerce Général",
      description: "Importation, distribution et fourniture stratégique d'équipements professionnels, de consommables et de matières premières. Nous facilitons les échanges en connectant les structures locales aux chaînes de valeur globales.",
      tag: "Solutions B2B & Supply",
      link: "/negoce",
      color: "group-hover:text-indigo-600 group-hover:bg-indigo-50 group-hover:border-indigo-200"
    },
    {
      icon: <Truck size={22} />,
      num: "04",
      title: "Pôle Logistique, Transit & Import/Export",
      description: "Maîtrise complète de la chaîne logistique, du fret maritime/aérien et des formalités de transit douanier. Une expertise pointue pour sécuriser et accélérer l'acheminement de vos marchandises jusqu'à Douala.",
      tag: "Fret & Transit Douanier",
      link: "/logistique",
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
            SECTION 1 : EN-TÊTE DE LA PAGE
            ========================================================================= */}
        <div className="max-w-4xl space-y-4">
          <div className="flex items-center gap-2 text-brand-green font-mono text-[10px] uppercase tracking-[0.25em] font-bold">
            <span>Espace Institutionnel</span>
            <span className="text-neutral-300">//</span>
            <span>Architecture des Métiers</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-brand-dark tracking-tight leading-none">
            Nos Pôles d'Activité.
          </h1>
          <p className="text-neutral-500 font-sans text-sm md:text-base font-light leading-relaxed pt-2 max-w-3xl">
            WORLD CHANGERS & Co SARL structure son champ d'action autour de directions autonomes et interconnectées. Cette approche multi-pôles nous permet de répondre avec la même rigueur rigide aux exigences de l'écosystème corporatif et domestique camerounais.
          </p>
        </div>

        {/* =========================================================================
            SECTION 2 : ARCHITECTURE DES PÔLES (ASYMÉTRIQUE)
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* CÔTÉ GAUCHE : LE PÔLE MAJEUR (Placement Domestique Premium) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-white border border-neutral-200/80 p-8 md:p-12 rounded-xl flex flex-col justify-between min-h-[680px] relative group overflow-hidden"
            style={{ boxShadow: 'none' }}
          >
            <div className="absolute -inset-px bg-radial from-brand-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className="space-y-8 relative z-10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-brand-green tracking-widest bg-brand-green/5 px-3 py-1 rounded-full">
                  Pôle Majeur // 01
                </span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">
                  Activité Reine
                </span>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark group-hover:text-brand-green transition-colors duration-300">
                  Placement Domestique Premium
                </h2>
                <p className="text-neutral-600 font-sans text-xs md:text-sm font-light leading-relaxed">
                  Le cœur historique de notre savoir-faire. Nous sélectionnons, encadrons et mettons à disposition un personnel de maison hautement qualifié (nounous professionnelles, cuisiniers spécialisés, gouvernantes, personnels de maison) pour les résidences exigeantes de Douala et ses environs.
                </p>
              </div>

              {/* Garanties Intégrées */}
              <div className="space-y-3 pt-6 border-t border-neutral-100">
                <span className="text-[10px] uppercase tracking-widest font-bold text-brand-dark block">Garanties de Confiance :</span>
                {[
                  "Enquêtes de moralité approfondies de proximité",
                  "Évaluation psychotechnique et bilans de santé complets",
                  "Processus de remplacement fluide et couverture juridique",
                  "Suivi de performance mensuel et gestion contractuelle stricte"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs text-neutral-500 font-sans font-light">
                    <ShieldCheck size={16} className="text-brand-green shrink-0 transition-transform duration-300 group-hover:scale-110" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-12 relative z-10">
              <a 
                href="/placement" 
                className="inline-flex items-center justify-between w-full p-4 bg-brand-dark text-white rounded-lg hover:bg-brand-green transition-all duration-400 ease-out group/btn"
              >
                <span className="text-xs font-bold uppercase tracking-widest pl-2">Accéder à l'Espace Placement</span>
                <div className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center text-white group-hover/btn:translate-x-1 transition-transform duration-300">
                  <ArrowRight size={14} />
                </div>
              </a>
            </div>
          </motion.div>

          {/* CÔTÉ DROIT : LES PÔLES SECONDAIRES */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {secondaryPoles.map((pole, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                className="bg-white border border-neutral-200/80 p-6 md:p-8 rounded-xl flex flex-col sm:flex-row justify-between gap-6 relative group transition-all duration-300 hover:border-neutral-300"
                style={{ boxShadow: 'none' }}
              >
                <div className="space-y-4 flex-1">
                  <div className="flex items-center gap-3">
                    {/* Icône à propagation douce contrôlée */}
                    <div className={`w-12 h-12 rounded-lg bg-neutral-50 border border-neutral-200/60 flex items-center justify-center text-neutral-500 transition-all duration-500 shrink-0 ${pole.color}`}>
                      {pole.icon}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-mono font-bold text-brand-green tracking-tight uppercase">{pole.tag}</span>
                      <h3 className="text-base font-serif font-bold text-brand-dark group-hover:text-brand-green transition-colors duration-300">
                        {pole.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed pr-2">
                    {pole.description}
                  </p>
                </div>

                <div className="flex sm:flex-col justify-between items-end shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-100">
                  <span className="text-2xl font-serif font-light tracking-tight text-neutral-200 select-none group-hover:text-brand-green/20 transition-colors duration-500">
                    {pole.num}
                  </span>
                  
                  <a 
                    href={pole.link}
                    className="w-8 h-8 rounded-md bg-neutral-50 border border-neutral-200 flex items-center justify-center text-neutral-400 group-hover:text-brand-green group-hover:border-brand-green/30 transition-all duration-300"
                    aria-label={`Accéder au ${pole.title}`}
                  >
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* =========================================================================
            SECTION 3 : CHIFFRES CLÉS & ANCRAGE INSTITUTIONNEL
            ========================================================================= */}
        <div className="bg-brand-dark text-white rounded-xl p-8 md:p-12 grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y-0 divide-x-0 sm:divide-x divide-neutral-800 border border-neutral-900">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-1 pl-0 sm:pl-6 first:pl-0">
              <span className="block text-2xl md:text-4xl font-serif font-bold text-brand-green tracking-tight">
                {stat.value}
              </span>
              <span className="block text-neutral-400 font-sans text-[11px] font-light uppercase tracking-wider leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* =========================================================================
            SECTION 4 : SYNERGIE & VISION OPÉRATIONNELLE
            ========================================================================= */}
        <div className="border border-neutral-200/80 rounded-xl bg-white p-8 md:p-12 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-neutral-100">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-brand-green font-mono text-[9px] uppercase tracking-widest font-bold">
                <Layers size={12} />
                <span>Interconnexion Métier</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-brand-dark">
                Pourquoi un modèle multi-pôles ?
              </h3>
            </div>
            <p className="text-neutral-500 font-sans text-xs font-light max-w-md leading-relaxed">
              Nos activités ne s'exécutent pas en silos. Elles forment un écosystème unique où chaque pôle sécurise et enrichit la chaîne opérationnelle globale au bénéfice de nos clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center text-brand-green border border-neutral-200">
                <CheckCircle2 size={14} />
              </div>
              <h4 className="text-sm font-serif font-bold text-brand-dark">La formation comme socle</h4>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                Le Pôle Formation qualifie de façon impartiale et rigoureuse le personnel avant qu'il ne rejoigne notre catalogue de Placement Domestique Premium.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center text-brand-green border border-neutral-200">
                <CheckCircle2 size={14} />
              </div>
              <h4 className="text-sm font-serif font-bold text-brand-dark">Le commerce structuré</h4>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                Notre présence dans le Négoce International nous permet de sourcer directement des équipements et matériels de premier choix requis par nos clients corporatifs.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center text-brand-green border border-neutral-200">
                <CheckCircle2 size={14} />
              </div>
              <h4 className="text-sm font-serif font-bold text-brand-dark">La maîtrise logistique</h4>
              <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed">
                Grâce à notre pôle Logistique et Transit, nous contrôlons l'intégralité des flux matériels de bout en bout, éliminant les intermédiaires et les retards douaniers.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION 5 : DEUXIÈME CALL TO ACTION (CTA) MAJEUR INSTITUTIONNEL
            ========================================================================= */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border border-neutral-200/90 rounded-xl bg-white p-8 md:p-16 text-center max-w-5xl mx-auto space-y-8 relative overflow-hidden"
          style={{ boxShadow: 'none' }}
        >
          {/* Subtile lueur douce de marque en arrière-plan */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-brand-green/5 blur-3xl rounded-full pointer-events-none" />

          <div className="space-y-3 relative z-10">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-brand-green">
              Collaborons Ensemble
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark tracking-tight max-w-2xl mx-auto leading-tight">
              Prêt à structurer votre projet ou votre besoin en personnel ?
            </h2>
            <p className="text-neutral-500 font-sans text-xs md:text-sm font-light max-w-lg mx-auto leading-relaxed">
              Que vous cherchiez un profil domestique de confiance à Douala ou un accompagnement d'import/export, nos experts sectoriels traitent vos requêtes sous 24h.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-10 pt-4">
            {/* CTA Principal */}
            <a 
              href="/demande-profil"
              className="group relative h-12 px-8 bg-brand-dark border border-brand-dark text-white rounded-md flex items-center gap-3 font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:bg-brand-green hover:border-brand-green"
            >
              <span>Initier une demande</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            {/* CTA Secondaire */}
            <a 
              href="/contact"
              className="h-12 px-8 border border-neutral-200 hover:border-neutral-400 text-brand-dark rounded-md flex items-center gap-2.5 font-sans text-xs font-bold uppercase tracking-wider bg-transparent transition-all duration-300"
            >
              <Mail size={14} className="text-neutral-400" />
              <span>Contacter l'agence</span>
            </a>
          </div>
        </motion.div>

      </div>
    </main>
  );
};

export default PolesPage;