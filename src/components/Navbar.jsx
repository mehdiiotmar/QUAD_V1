import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import QuadLogo from './QuadLogo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  const location = useLocation();
  const { lang, setLang, t, translations } = useLang();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    setLangOpen(false);
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.offers, href: '/#offers' },
    { label: t.nav.quads, href: '/#quads' },
    { label: t.nav.gallery, href: '/#gallery' },
  ];

  const langOptions = Object.entries(translations).map(([key, val]) => ({
    code: key,
    flag: val.flag,
    label: val.label,
  }));

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark/95 backdrop-blur-md shadow-lg shadow-black/40' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2">
            <QuadLogo size={36} />
            <span className="font-display text-2xl md:text-3xl text-textLight tracking-wider">GoQuad</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary mb-0.5 inline-block" />
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              link.href.startsWith('/#') ? (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href.replace('/', ''))}
                  className="font-condensed text-sm font-semibold uppercase tracking-widest text-textLight/70 hover:text-primary transition-colors duration-200"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className="font-condensed text-sm font-semibold uppercase tracking-widest text-textLight/70 hover:text-primary transition-colors duration-200"
                >
                  {link.label}
                </Link>
              )
            ))}

            <div ref={langRef} className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 font-condensed text-sm font-semibold uppercase tracking-widest text-textLight/70 hover:text-primary transition-colors duration-200 border border-white/10 hover:border-primary/40 px-3 py-1.5 rounded-full"
              >
                <span>{translations[lang].flag}</span>
                <span>{translations[lang].label}</span>
                <ChevronDown size={12} className={`transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full mt-2 right-0 bg-card border border-white/10 rounded-xl overflow-hidden shadow-xl shadow-black/40 min-w-[110px]"
                  >
                    {langOptions.map((opt) => (
                      <button
                        key={opt.code}
                        onClick={() => { setLang(opt.code); setLangOpen(false); }}
                        className={`w-full flex items-center gap-2 px-4 py-2.5 font-condensed text-sm font-semibold uppercase tracking-wider transition-colors duration-150 ${
                          lang === opt.code
                            ? 'bg-primary/20 text-primary'
                            : 'text-textLight/70 hover:bg-white/5 hover:text-textLight'
                        }`}
                      >
                        <span>{opt.flag}</span>
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => scrollToSection('#booking')}
              className="font-condensed text-sm font-bold uppercase tracking-widest bg-primary hover:bg-hot text-white px-6 py-2.5 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-primary/30"
            >
              {t.nav.bookNow}
            </button>
          </div>

          <div className="flex md:hidden items-center gap-3">
            <div ref={undefined} className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 font-condensed text-xs font-semibold uppercase text-textLight/70 hover:text-primary border border-white/10 px-2.5 py-1.5 rounded-full transition-colors"
              >
                <span>{translations[lang].flag}</span>
                <span>{translations[lang].label}</span>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full mt-1 right-0 bg-card border border-white/10 rounded-xl overflow-hidden shadow-xl min-w-[100px] z-10"
                  >
                    {langOptions.map((opt) => (
                      <button
                        key={opt.code}
                        onClick={() => { setLang(opt.code); setLangOpen(false); }}
                        className={`w-full flex items-center gap-2 px-3 py-2 font-condensed text-sm font-semibold uppercase tracking-wider transition-colors ${
                          lang === opt.code ? 'bg-primary/20 text-primary' : 'text-textLight/70 hover:bg-white/5'
                        }`}
                      >
                        <span>{opt.flag}</span>
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 text-textLight hover:text-primary transition-colors"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-dark2/98 backdrop-blur-md border-t border-white/5"
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                link.href.startsWith('/#') ? (
                  <button
                    key={link.label}
                    onClick={() => scrollToSection(link.href.replace('/', ''))}
                    className="font-condensed text-base font-semibold uppercase tracking-widest text-textLight/80 hover:text-primary py-3 text-left border-b border-white/5 transition-colors"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="font-condensed text-base font-semibold uppercase tracking-widest text-textLight/80 hover:text-primary py-3 border-b border-white/5 transition-colors"
                  >
                    {link.label}
                  </Link>
                )
              ))}
              <button
                onClick={() => scrollToSection('#booking')}
                className="mt-2 font-condensed text-sm font-bold uppercase tracking-widest bg-primary hover:bg-hot text-white px-6 py-3 rounded-full transition-all duration-200 text-center"
              >
                {t.nav.bookNow}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
