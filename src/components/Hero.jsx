import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Star, Zap, Shield, MapPin } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { fetchHeroSlides } from '../lib/siteDataService';

const FALLBACK_SLIDES = [
  { id: 1, image_url: 'https://images.pexels.com/photos/1007410/pexels-photo-1007410.jpeg?auto=compress&w=1600', position: 'center 40%' },
  { id: 2, image_url: 'https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&w=1600', position: 'center 50%' },
  { id: 3, image_url: 'https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg?auto=compress&w=1600', position: 'center 35%' },
];

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut', delay: i * 0.12 },
  }),
};

export default function Hero() {
  const { t } = useLang();
  const [slides, setSlides] = useState(FALLBACK_SLIDES);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    fetchHeroSlides()
      .then((data) => { if (data && data.length > 0) setSlides(data); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const scrollToBooking = () => {
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToQuads = () => {
    document.querySelector('#quads')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-end pb-20 md:pb-0 md:items-center justify-center overflow-hidden">
      <AnimatePresence mode="sync">
        {slides.map((slide, i) =>
          i === slideIndex ? (
            <motion.div
              key={slide.id ?? i}
              className="absolute inset-0 z-0"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
              style={{
                backgroundImage: `url(${slide.image_url})`,
                backgroundSize: 'cover',
                backgroundPosition: slide.position || 'center 40%',
              }}
            />
          ) : null
        )}
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-dark/30 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/70 via-transparent to-transparent z-[1]" />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-dark/80 to-transparent z-[2]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-0">
        <div className="max-w-3xl">
          <motion.div
            custom={0}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-3 mb-6"
          >
            <span className="flex items-center gap-1.5 font-condensed font-semibold text-xs uppercase tracking-[0.25em] text-primary border border-primary/30 bg-primary/10 px-3 py-1.5 rounded-full">
              <MapPin size={11} />
              Tetouan, Maroc
            </span>
            <div className="flex items-center gap-1.5 bg-dark2/80 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-full">
              <Star size={11} className="text-gold fill-gold" />
              <span className="font-condensed font-bold text-xs text-textLight">4.9</span>
              <span className="font-body text-xs text-textLight/50">· 200+ riders</span>
            </div>
          </motion.div>

          <motion.h1
            custom={1}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="font-display uppercase leading-none text-textLight mb-6"
            style={{ fontSize: 'clamp(52px, 9vw, 110px)' }}
          >
            {t.hero.title1}
            <br />
            <span style={{ WebkitTextStroke: '2px #FF5C00', color: 'transparent' }}>
              {t.hero.titleAccent}
            </span>
            <br />
            <span className="text-primary">{t.hero.title2}</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="font-body text-lg md:text-xl text-textLight/70 max-w-lg leading-relaxed mb-8"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            custom={3}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-3 mb-10"
          >
            <button
              onClick={scrollToBooking}
              className="font-condensed font-bold text-base uppercase tracking-widest bg-primary hover:bg-hot text-white px-10 py-4 rounded-full transition-all duration-200 hover:shadow-2xl hover:shadow-primary/40 hover:scale-105 active:scale-95"
            >
              {t.hero.cta1} →
            </button>
            <button
              onClick={scrollToQuads}
              className="font-condensed font-bold text-base uppercase tracking-widest border border-white/20 hover:border-primary/60 text-textLight hover:text-primary px-10 py-4 rounded-full transition-all duration-200 backdrop-blur-sm bg-white/5 hover:bg-primary/10"
            >
              {t.hero.cta2}
            </button>
          </motion.div>

          <motion.div
            custom={4}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-5"
          >
            {[
              { icon: Zap, label: t.hero.stat1 ?? '30 Quads' },
              { icon: Shield, label: t.hero.stat2 ?? 'Équipement Complet' },
              { icon: MapPin, label: t.hero.stat3 ?? 'Tetouan & Environs' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <Icon size={12} className="text-primary" />
                </div>
                <span className="font-condensed text-sm font-semibold text-textLight/70 uppercase tracking-wide">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="absolute right-6 bottom-24 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-10 flex flex-col gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setSlideIndex(i)}
            className={`transition-all duration-300 rounded-full mx-auto ${
              i === slideIndex
                ? 'w-1.5 h-8 bg-primary'
                : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={22} className="text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
