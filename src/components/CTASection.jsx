import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext';

export default function CTASection() {
  const { t } = useLang();

  const scrollToBooking = () => {
    const el = document.querySelector('#booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 md:py-32 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #FF5C00 0%, #FF8A00 50%, #FFB800 100%)' }}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }} />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex flex-col items-center gap-6"
        >
          <h2 className="font-display text-[64px] sm:text-[80px] md:text-[96px] leading-none text-white uppercase">
            {t.cta.title1}
            <br />
            {t.cta.title2}
          </h2>
          <p className="font-body text-lg md:text-xl text-white/80 max-w-md">
            {t.cta.subtitle}
          </p>
          <motion.button
            onClick={scrollToBooking}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="font-condensed font-bold text-base uppercase tracking-widest bg-white hover:bg-textLight text-primary px-12 py-5 rounded-full transition-colors duration-200 shadow-2xl shadow-dark/30 mt-2"
          >
            {t.cta.btn}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
