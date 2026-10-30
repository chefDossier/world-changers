"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Building2, ArrowRight, ArrowUpRight, Clock, ShieldCheck, FileText } from 'lucide-react';
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';

const ContactAndFooter = () => {
  return (
    // Ajout d'une classe d'isolation matérielle pour forcer le GPU à rendre le texte net sans interférence des filtres parents
    <div className="w-full bg-[#FCFBFA] flex flex-col transform-gpu isolation-isolate">
      
      {/* =========================================================================
          SECTION 1 : ZONE DE CONTACT & ACCÈS RAPIDE (Fond Clair Minimaliste)
          ========================================================================= */}
      <section id="contact" className="w-full pt-24 pb-20 px-6 md:px-12 relative overflow-hidden">
        
        {/* Lignes de structure géométriques */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <div className="absolute top-0 left-1/4 w-[1px] h-full bg-neutral-200/60" />
          <div className="absolute top-0 left-2/3 w-[1px] h-full bg-neutral-200/60" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* BLOC GAUCHE : COORDONNÉES DE L'AGENCE & HORAIRES */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 bg-white border border-neutral-200/80 p-8 md:p-10 rounded-xl flex flex-col justify-between relative overflow-hidden"
              style={{ boxShadow: 'none' }}
            >
              <div className="space-y-8">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-neutral-900 text-white rounded-lg flex items-center justify-center transition-all duration-500 hover:bg-brand-green">
                    <MapPin size={22} />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-green">Siège Social</span>
                    <h3 className="text-2xl font-serif font-bold text-brand-dark">Agence de Douala</h3>
                  </div>
                </div>

                {/* Métadonnées de l'agence */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-2 text-xs text-neutral-600 font-sans">
                  <div className="flex items-center gap-3">
                    <Building2 size={15} className="text-brand-green shrink-0" />
                    <span className="font-medium">Bepanda, Douala - Cameroun</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={15} className="text-brand-green shrink-0" />
                    <span>contact@worldchangers.cm</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={15} className="text-brand-green shrink-0" />
                    <span className="font-semibold">+237 6 00 00 00 00</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={15} className="text-brand-green shrink-0" />
                    <span>Lun - Ven : 8h00 - 17h30</span>
                  </div>
                </div>

                {/* Mini Carte Stylisée sans ombres */}
                <div className="w-full h-44 bg-neutral-50 rounded-lg border border-neutral-200/80 flex items-center justify-center p-4 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-60" />
                  <div className="text-center space-y-2 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center mx-auto">
                      <MapPin size={20} className="text-brand-green animate-bounce" />
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-dark block">Bepanda Omnisports</span>
                  </div>
                </div>
              </div>

              <div className="pt-8 text-left">
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-brand-dark hover:text-brand-green transition-colors duration-300 group"
                >
                  Ouvrir l'itinéraire de confiance 
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>

            {/* BLOC DROITE : LIENS D'ORIENTATION DES PÔLES */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="lg:col-span-6 bg-white border border-neutral-200/80 p-8 md:p-10 rounded-xl flex flex-col justify-between relative"
              style={{ boxShadow: 'none' }}
            >
              <div className="space-y-6">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-brand-green">Orientation Orientée</span>
                  <h3 className="text-2xl font-serif font-bold text-brand-dark">Comment pouvons-nous vous aider ?</h3>
                  <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed pt-1">
                    Sélectionnez le pôle d'activité correspondant à vos attentes pour accéder directement à nos équipes métiers et processus d'encadrement.
                  </p>
                </div>

                {/* Grille des formulaires et pôles */}
                <div className="space-y-3 pt-2">
                  {[
                    { title: "Prestation : Demander un Profil Domestique", link: "#demande-profil", label: "Recrutement sur-mesure" },
                    { title: "Formation : S'inscrire comme Candidat", link: "#recrutement", label: "Académie & Certification" },
                    { title: "Négoce : Département Commerce Général", link: "#commerce", label: "Échanges B2B" },
                    { title: "Logistique : Import / Export International", link: "#import-export", label: "Transit & Fret" },
                  ].map((item, i) => (
                    <a 
                      href={item.link} 
                      key={i} 
                      className="group/item flex items-center justify-between p-4 bg-neutral-50 border border-neutral-200/60 rounded-lg hover:bg-neutral-100/70 hover:border-brand-green/40 transition-all duration-300"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold text-brand-dark uppercase tracking-wide transition-colors duration-300 group-hover/item:text-brand-green">
                          {item.title}
                        </span>
                        <span className="text-[10px] text-neutral-400 font-sans font-light">
                          {item.label}
                        </span>
                      </div>
                      <div className="w-6 h-6 rounded-md bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-400 group-hover/item:text-brand-green group-hover/item:border-brand-green/30 transition-all duration-300">
                        <ArrowUpRight size={13} />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2 : LE VÉRITABLE FOOTER BLOC (Désactivation forcée du flou pour le fond noir)
          ========================================================================= */}
      <footer className="w-full bg-brand-dark text-white border-t border-neutral-800 pt-16 pb-8 px-6 md:px-12 relative [backdrop-filter:none!important] bg-opacity-100">
        <div className="max-w-7xl mx-auto w-full">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-neutral-800">
            
            {/* Colonne 1 : Vision de la marque */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2">
                <img 
                  src="/worldchangerslogo.jpg" 
                  alt="Logo" 
                  className="h-10 w-auto object-contain brightness-0 invert" 
                />
              </div>
              <p className="text-neutral-400 text-xs font-light font-sans leading-relaxed pr-4">
                Une entreprise citoyenne structurée pour apporter de l'ordre, de la moralité et de l'excellence professionnelle à Douala et sur l'ensemble du territoire national.
              </p>
            </div>

            {/* Colonne 2 : Liens Corporate */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-[11px] uppercase tracking-widest font-bold text-brand-green">L'Agence</h4>
              <ul className="space-y-2 text-xs text-neutral-400 font-sans">
                <li><a href="#services" className="hover:text-white transition-colors duration-300">Nos Pôles</a></li>
                <li><a href="#domestique" className="hover:text-white transition-colors duration-300">Le Personnel</a></li>
                <li><a href="#charte-confiance" className="hover:text-white transition-colors duration-300">Sécurité & Chartes</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors duration-300">Prendre RDV</a></li>
              </ul>
            </div>

            {/* Colonne 3 : Garanties & Éthique */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-[11px] uppercase tracking-widest font-bold text-brand-green">Sécurité & Confiance</h4>
              <ul className="space-y-2.5 text-xs text-neutral-400 font-sans">
                <li className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-brand-green shrink-0" />
                  <span>Enquêtes de moralité strictes</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-brand-green shrink-0" />
                  <span>Suivi psychologique permanent</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-brand-green shrink-0" />
                  <span>Contrats de travail sécurisés</span>
                </li>
              </ul>
            </div>

            {/* Colonne 4 : Legal & Documentations */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-[11px] uppercase tracking-widest font-bold text-brand-green">Documents Légaux</h4>
              <ul className="space-y-2 text-xs text-neutral-400 font-sans">
                <li className="flex items-center gap-2">
                  <FileText size={13} className="text-neutral-500" />
                  <a href="#" className="hover:text-white transition-colors duration-300">Conditions Générales de Prestation</a>
                </li>
                <li className="flex items-center gap-2">
                  <FileText size={13} className="text-neutral-500" />
                  <a href="#" className="hover:text-white transition-colors duration-300">Règlement Intérieur de l'Académie</a>
                </li>
                <li className="flex items-center gap-2">
                  <FileText size={13} className="text-neutral-500" />
                  <a href="#" className="hover:text-white transition-colors duration-300">Mentions Légales & RCCM</a>
                </li>
              </ul>
            </div>

          </div>

          {/* BARRE DE COPYRIGHT & RÉSEAUX SOCIAUX */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-[9px] uppercase tracking-[0.22em] font-medium text-neutral-500 text-center sm:text-left select-none">
              © 2026 WORLD CHANGERS & Co SARL. TOUS DROITS RÉSERVÉS. DESIGNED WITH PURITY. <span className="text-neutral-600">|</span> <span className="text-brand-green tracking-widest font-bold">POWERED BY MANKIS</span>
            </p>
            
            <div className="flex items-center gap-4">
              <span className="text-[9px] uppercase tracking-widest text-neutral-500 font-medium hidden sm:inline">Suivre la marque :</span>
              
              {[
                { icon: <FaFacebookF size={13} />, label: "Facebook", href: "#" },
                { icon: <FaLinkedinIn size={13} />, label: "LinkedIn", href: "#" },
                { icon: <FaWhatsapp size={14} />, label: "WhatsApp Chat", href: "#" }
              ].map((social, idx) => (
                <a 
                  key={idx}
                  href={social.href} 
                  className="w-8 h-8 rounded-md bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-brand-green hover:border-brand-green/30 transition-all duration-400 ease-out"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default ContactAndFooter;