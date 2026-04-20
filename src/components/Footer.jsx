import { Link } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import QuadLogo from './QuadLogo';

export default function Footer() {
  const { t } = useLang();

  const navLinks = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.offers, sectionId: '#offers' },
    { label: t.nav.gallery, sectionId: '#gallery' },
    { label: t.nav.bookNow, sectionId: '#booking' },
  ];

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark2 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <QuadLogo size={36} />
              <div className="flex items-center gap-0.5">
                <span className="font-display text-2xl text-textLight tracking-wider">GoQuad</span>
                <span className="w-1.5 h-1.5 rounded-full bg-primary mb-0.5 ml-0.5 inline-block" />
              </div>
            </div>
            <p className="font-body text-sm text-textLight/50 leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-condensed font-bold text-sm uppercase tracking-widest text-textLight/40 mb-4">{t.footer.navigation}</h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  {link.sectionId ? (
                    <button
                      onClick={() => scrollTo(link.sectionId)}
                      className="font-body text-sm text-textLight/60 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link to={link.href} className="font-body text-sm text-textLight/60 hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-condensed font-bold text-sm uppercase tracking-widest text-textLight/40 mb-4">{t.footer.followUs}</h4>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/goquadtetouan"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-card border border-white/5 flex items-center justify-center text-textLight/50 hover:text-primary hover:border-primary/30 transition-all duration-200"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://wa.me/212600000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-card border border-white/5 flex items-center justify-center text-textLight/50 hover:text-[#25D366] hover:border-[#25D366]/30 transition-all duration-200"
              >
                <svg viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                  <path d="M16 2C8.268 2 2 8.268 2 16c0 2.47.67 4.78 1.84 6.77L2 30l7.44-1.82A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm6.36 19.33c-.35-.17-2.07-1.02-2.39-1.13-.32-.12-.55-.17-.78.17-.23.35-.9 1.13-1.1 1.37-.2.23-.4.26-.74.09-.35-.17-1.47-.54-2.8-1.73-1.04-.93-1.74-2.07-1.94-2.42-.2-.35-.02-.54.15-.71.15-.15.35-.4.52-.6.17-.2.23-.35.35-.58.12-.23.06-.43-.03-.6-.09-.17-.78-1.88-1.07-2.58-.28-.68-.57-.59-.78-.6h-.66c-.23 0-.6.09-.92.43-.32.35-1.2 1.17-1.2 2.86 0 1.68 1.23 3.31 1.4 3.54.17.23 2.42 3.7 5.87 5.19.82.35 1.46.56 1.96.72.82.26 1.57.22 2.16.13.66-.1 2.03-.83 2.32-1.63.29-.8.29-1.49.2-1.63-.09-.14-.32-.23-.66-.4z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-card border border-white/5 flex items-center justify-center text-textLight/50 hover:text-blue-400 hover:border-blue-400/30 transition-all duration-200"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-textLight/30">
            {t.footer.copyright}
          </p>
          <p className="font-body text-xs text-textLight/30">
            {t.footer.madeWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
