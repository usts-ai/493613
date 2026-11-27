import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../data/mock';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050508]/90 backdrop-blur-md border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#top" className="group flex items-center gap-3">
          <span className="relative flex h-9 w-9 items-center justify-center">
            <span className="absolute inset-0 rotate-45 border border-[#C62828] group-hover:border-[#C9A84C] transition-colors" />
            <span className="font-[Cinzel] text-sm font-bold text-[#C9A84C]">D</span>
          </span>
          <span className="font-[Cinzel] text-lg sm:text-xl tracking-[0.2em] text-white uppercase">
            Dominium
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-xs tracking-[0.18em] uppercase text-[#B0B0B0] hover:text-white transition-colors group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#C62828] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#multijoueur"
            className="text-xs tracking-[0.15em] uppercase text-[#B0B0B0] hover:text-white transition-colors px-3 py-2"
          >
            Connexion
          </a>
          <a
            href="#multijoueur"
            className="relative overflow-hidden text-xs tracking-[0.15em] uppercase text-white px-5 py-2.5 border border-[#C62828] bg-[#C62828]/20 hover:bg-[#C62828] transition-all duration-300"
          >
            Jouer
          </a>
        </div>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
        >
          <span
            className={`block h-0.5 w-6 bg-white transition-transform ${
              open ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span className={`block h-0.5 w-6 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span
            className={`block h-0.5 w-6 bg-white transition-transform ${
              open ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-[#050508]/95 border-b border-white/10"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-[Cinzel] text-sm tracking-[0.2em] uppercase text-[#B0B0B0] hover:text-[#C9A84C] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#multijoueur"
                onClick={() => setOpen(false)}
                className="mt-2 text-center text-xs tracking-[0.15em] uppercase text-white px-5 py-3 bg-[#C62828]"
              >
                Jouer maintenant
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
