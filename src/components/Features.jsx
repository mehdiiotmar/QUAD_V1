import { motion } from 'framer-motion';
import { useLang } from '../context/LanguageContext';

const icons = ['🏍️', '🧭', '🛡️', '📍'];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Features() {
  const { t } = useLang();

  return (
    <section className="py-20 md:py-28 bg-dark2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="font-condensed font-semibold text-sm uppercase tracking-[0.3em] text-primary">
            {t.features.sectionTag}
          </span>
          <h2 className="font-display text-5xl md:text-6xl text-textLight mt-2">
            {t.features.sectionTitle}
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {t.features.items.map((f, i) => (
            <motion.div
              key={f.title}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-card border border-white/5 rounded-2xl p-8 flex flex-col gap-4 hover:border-primary/30 transition-colors duration-300 group cursor-default relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              <div className="relative">
                <div className="text-4xl">{icons[i]}</div>
                <div className="w-8 h-0.5 bg-primary mt-3 group-hover:w-14 transition-all duration-300" />
              </div>
              <div className="relative">
                <h3 className="font-condensed font-bold text-xl text-textLight group-hover:text-primary transition-colors">
                  {f.title}
                </h3>
                <p className="font-body text-sm text-textLight/55 leading-relaxed mt-2">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
