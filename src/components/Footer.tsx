import React from 'react';
import { motion } from 'framer-motion';
import { FOOTER_LINKS } from '../data/mock';

const SOCIALS = [
  { name: 'Discord', href: '#' },
  { name: 'X', href: '#' },
  { name: 'YouTube', href: '#' },
  { name: 'Twitch', href: '#' },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#050508] border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute -top-24 left-1/4 w-72 h-72 rounded-full bg-[#C62828]/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[#0D47A1]/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div>
            <a href="#top" className="inline-flex items-center gap-3 mb-5 group">
              <span className="relative flex h-9 w-9 items-center justify-center">
                <span className="absolute inset-0 rotate-45 border border-[#C62828] group-hover:border-[#C9A84C] transition-colors" />
                <span className="font-[Cinzel] text-sm font-bold text-[#C9A84C]">D</span>
              </span>
              <span className="font-[Cinzel] text-xl tracking-[0.2em] text-white uppercase">
                Dominium
              </span>
            </a>
            <p className="text-sm text-[#B0B0B0] leading-relaxed max-w-xs">
              Wargame historique en ligne. Carte hexagonale, diplomatie, économie et combats assistés par IA.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              {SOCIALS.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  whileHover={{ y: -3, color: '#C9A84C' }}
                  className="text-xs tracking-[0.15em] uppercase text-[#B0B0B0] border border-white/10 px-3 py-2 hover:border-[#C9A84C]/50 transition-colors"
                >
                  {s.name}
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-[Cinzel] text-xs tracking-[0.25em] uppercase text-[#C9A84C] mb-4">
              Le jeu
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.jeu.map((item) => (
                <li key={item}>
                  <a
                    href="#univers"
                    className="text-sm text-[#B0B0B0] hover:text-white transition-colors relative inline-block after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-[#C62828] hover:after:w-full after:transition-all"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[Cinzel] text-xs tracking-[0.25em] uppercase text-[#C9A84C] mb-4">
              Joueurs
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.joueurs.map((item) => (
                <li key={item}>
                  <a
                    href="#multijoueur"
                    className="text-sm text-[#B0B0B0] hover:text-white transition-colors relative inline-block after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-[#C62828] hover:after:w-full after:transition-all"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[Cinzel] text-xs tracking-[0.25em] uppercase text-[#C9A84C] mb-4">
              Légal
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.legal.map((item) => (
                <li key={item}>
                  <a
                    href="#top"
                    className="text-sm text-[#B0B0B0] hover:text-white transition-colors relative inline-block after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-[#C62828] hover:after:w-full after:transition-all"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#666] tracking-wide">
            © 2026 Dominium — Démo visuelle. Tous droits réservés.
          </p>
          <p className="text-xs text-[#666] tracking-[0.2em] uppercase">
            Tour · 148 · Horizon brouillé
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
