import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HexCanvas from '../components/HexCanvas';
import PowerChart from '../components/PowerChart';
import { FEATURES, SYSTEMS, NATIONS, FLOW_STEPS } from '../data/mock';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scaleBg = useSpring(useTransform(scrollYProgress, [0, 1], [1, 1.15]), {
    stiffness: 80,
    damping: 30,
  });

  return (
    <div id="top" className="min-h-screen bg-[#050508] text-white overflow-x-hidden">
      <Header />

      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex items-end sm:items-center pb-16 sm:pb-0 pt-24 overflow-hidden"
      >
        <motion.div style={{ scale: scaleBg }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?auto=format&fit=crop&w=1920&q=80"
            alt="Théâtre stratégique"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050508]/70 via-[#050508]/55 to-[#050508]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050508]/90 via-[#050508]/40 to-transparent" />
          <div className="absolute inset-0 hex-overlay opacity-40" />
        </motion.div>

        <motion.div
          style={{ y: yParallax, opacity: opacityHero }}
          className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-[Cinzel] text-[10px] sm:text-xs tracking-[0.45em] uppercase text-[#C9A84C] mb-4 sm:mb-6"
          >
            Wargame historique · Multijoueur · Navigateur
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-[Cinzel] text-[clamp(2.6rem,10vw,6.5rem)] leading-[0.92] tracking-tight text-white max-w-4xl"
          >
            Dominium
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="mt-5 sm:mt-7 max-w-xl text-sm sm:text-lg text-[#B0B0B0] leading-relaxed"
          >
            Conquérez une carte hexagonale géante. Diplomatie, économie réaliste et combats assistés par IA dans un théâtre historique en ligne.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <a
              href="#multijoueur"
              className="inline-flex items-center justify-center px-7 py-3.5 bg-[#C62828] text-white text-xs sm:text-sm tracking-[0.2em] uppercase hover:bg-[#a01f1f] transition-colors"
            >
              Entrer en campagne
            </a>
            <a
              href="#carte"
              className="inline-flex items-center justify-center px-7 py-3.5 border border-white/25 text-white text-xs sm:text-sm tracking-[0.2em] uppercase hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors"
            >
              Explorer la carte
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#B0B0B0]">Défiler</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="block w-px h-8 bg-gradient-to-b from-[#C9A84C] to-transparent"
          />
        </motion.div>
      </section>

      <section id="univers" className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end"
          >
            <motion.div custom={0} variants={fadeUp} className="lg:col-span-5">
              <p className="font-[Cinzel] text-[10px] sm:text-xs tracking-[0.4em] uppercase text-[#C62828] mb-3">
                Univers
              </p>
              <h2 className="font-[Cinzel] text-3xl sm:text-5xl leading-tight text-white">
                Un monde à révéler hexagone après hexagone
              </h2>
            </motion.div>
            <motion.p
              custom={1}
              variants={fadeUp}
              className="lg:col-span-7 text-[#B0B0B0] text-sm sm:text-base leading-relaxed"
            >
              Dominium plonge les joueurs dans un wargame historique multijoueur jouable dans le navigateur. Relief terrestre et maritime, brouillard de guerre, exploration progressive, économie exigeante et diplomatie de haute intensité — le tout orchestré par un serveur autoritaire et une IA de théâtre.
            </motion.p>
          </motion.div>

          <div className="mt-14 sm:mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {FEATURES.map((f, i) => (
              <motion.article
                key={f.id}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden border border-white/10 bg-[#0b0b10]"
              >
                <div className="relative h-44 sm:h-52 overflow-hidden">
                  <img
                    src={f.image}
                    alt={f.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-[#0b0b10]/40 to-transparent" />
                  <span
                    className="absolute top-3 left-3 h-1 w-10"
                    style={{ backgroundColor: f.accent }}
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-[Cinzel] text-lg sm:text-xl text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-[#B0B0B0] leading-relaxed">{f.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="systeme" className="relative py-20 sm:py-28 border-y border-white/5">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#050508]/90" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <p className="font-[Cinzel] text-[10px] sm:text-xs tracking-[0.4em] uppercase text-[#40E0D0] mb-3">
                Systèmes
              </p>
              <h2 className="font-[Cinzel] text-3xl sm:text-5xl text-white max-w-xl">
                Quatre piliers pour dominer le théâtre
              </h2>
            </div>
            <p className="text-sm text-[#B0B0B0] max-w-md leading-relaxed">
              Complexité intermédiaire à élevée, paramètres affinables, moteur de règles vivant à chaque tour.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SYSTEMS.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
                className="border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 sm:p-7 hover:border-[#C62828]/50 transition-colors"
              >
                <p className="font-[Cinzel] text-4xl sm:text-5xl text-[#C9A84C] mb-1">{s.stat}</p>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#B0B0B0] mb-5">{s.unit}</p>
                <h3 className="font-[Cinzel] text-xl text-white mb-2">{s.title}</h3>
                <p className="text-sm text-[#B0B0B0] leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="carte" className="relative py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="font-[Cinzel] text-[10px] sm:text-xs tracking-[0.4em] uppercase text-[#C9A84C] mb-3">
                Carte interactive
              </p>
              <h2 className="font-[Cinzel] text-3xl sm:text-5xl text-white mb-5">
                Levez le brouillard. Revendiquez le relief.
              </h2>
              <p className="text-sm sm:text-base text-[#B0B0B0] leading-relaxed mb-6">
                Grille hexagonale avec chargement par zones, relief terrestre et maritime, et calcul de visibilité pour empêcher toute triche. Explorez, construisez, déployez.
              </p>
              <ul className="space-y-3 text-sm text-[#B0B0B0]">
                {[
                  'Zoom et déplacement fluides',
                  'Chunks de carte à grande échelle',
                  'Visibilité liée aux unités et bâtiments',
                  'PNJ IA sur les frontières inexplorées',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rotate-45 bg-[#C62828] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative border border-white/10 bg-[#0a0a0f] p-2 sm:p-3 shadow-[0_0_80px_-20px_rgba(198,40,40,0.35)]"
            >
              <div className="absolute -inset-px pointer-events-none border border-[#C9A84C]/20" />
              <HexCanvas className="aspect-[4/3] sm:aspect-[16/11]" />
            </motion.div>
          </div>
        </div>
      </section>

      <section id="nations" className="relative py-20 sm:py-28 bg-[#08080c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-[Cinzel] text-[10px] sm:text-xs tracking-[0.4em] uppercase text-[#C62828] mb-3">
                Nations
              </p>
              <h2 className="font-[Cinzel] text-3xl sm:text-5xl text-white mb-5">
                Puissances en équilibre fragile
              </h2>
              <p className="text-sm text-[#B0B0B0] leading-relaxed mb-8">
                Choisissez votre camp. Chaque nation possède unités, économie et ambitions d’époque. Les relations évoluent à chaque tour.
              </p>
              <PowerChart />
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
              {NATIONS.map((n, i) => (
                <motion.div
                  key={n.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="relative overflow-hidden group aspect-[4/5] sm:aspect-[5/4]"
                >
                  <img
                    src={n.image}
                    alt={n.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                    <span
                      className="inline-block h-0.5 w-8 mb-2"
                      style={{ backgroundColor: n.color }}
                    />
                    <h3 className="font-[Cinzel] text-sm sm:text-xl text-white leading-tight">
                      {n.name}
                    </h3>
                    <p className="text-[10px] sm:text-xs tracking-[0.15em] uppercase text-[#B0B0B0] mt-1">
                      {n.motto}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="multijoueur" className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1920&q=80"
            alt="Flotte en campagne"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#050508]/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#C62828]/25 via-transparent to-[#0D47A1]/25" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <p className="font-[Cinzel] text-[10px] sm:text-xs tracking-[0.4em] uppercase text-[#C9A84C] mb-3">
              Multijoueur en ligne
            </p>
            <h2 className="font-[Cinzel] text-3xl sm:text-5xl text-white mb-4">
              De la création de compte à la victoire
            </h2>
            <p className="text-sm sm:text-base text-[#B0B0B0]">
              Parties sauvegardées, tours synchronisés, notifications temps réel et reprise à tout moment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {FLOW_STEPS.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -5, borderColor: 'rgba(198,40,40,0.6)' }}
                className="border border-white/15 bg-[#050508]/60 backdrop-blur-md p-5 sm:p-6"
              >
                <span className="font-[Cinzel] text-2xl text-[#C62828]">{step.n}</span>
                <h3 className="font-[Cinzel] text-lg text-white mt-3 mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-[#B0B0B0] leading-relaxed">{step.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 sm:mt-16 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#top"
              className="w-full sm:w-auto text-center px-8 py-4 bg-[#C62828] text-white text-xs sm:text-sm tracking-[0.25em] uppercase hover:bg-[#a01f1f] transition-colors"
            >
              Lancer une partie
            </a>
            <a
              href="#systeme"
              className="w-full sm:w-auto text-center px-8 py-4 border border-[#C9A84C]/50 text-[#C9A84C] text-xs sm:text-sm tracking-[0.25em] uppercase hover:bg-[#C9A84C]/10 transition-colors"
            >
              Voir les systèmes
            </a>
          </motion.div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: 'Interface joueur',
                items: ['Carte interactive', 'Panneaux économie & diplomatie', 'Journal d’événements', 'Chat de campagne'],
              },
              {
                title: 'Administration',
                items: ['Gestion des parties', 'Équilibrage des unités', 'Modération', 'Supervision des PNJ'],
              },
              {
                title: 'Architecture',
                items: ['Serveur autoritaire', 'WebSockets temps réel', 'IA asynchrone', 'Anti-triche côté serveur'],
              },
            ].map((block, i) => (
              <motion.div
                key={block.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="border-l border-[#C62828]/60 pl-5 sm:pl-6"
              >
                <h3 className="font-[Cinzel] text-xl text-white mb-4">{block.title}</h3>
                <ul className="space-y-2">
                  {block.items.map((item) => (
                    <li key={item} className="text-sm text-[#B0B0B0]">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
