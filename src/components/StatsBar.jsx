import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '../context/LanguageContext';

function CountUp({ target, suffix = '' }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          let start = 0;
          const duration = 1800;
          const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, started]);

  return <span ref={ref}>{value}{suffix}</span>;
}

export default function StatsBar() {
  const { t } = useLang();

  const stats = [
    { value: 30, suffix: '', label: t.stats.quads },
    { value: 200, suffix: '+', label: t.stats.riders },
    { value: 12, suffix: '', label: t.stats.trails },
    { value: 5, suffix: '+', label: t.stats.years },
  ];

  return (
    <section className="bg-dark border-y border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center gap-1 text-center group"
            >
              <div className="font-display text-5xl md:text-6xl text-primary group-hover:text-hot transition-colors duration-300">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-condensed font-semibold text-sm uppercase tracking-widest text-textLight/50">
                {stat.label}
              </div>
              <div className="w-6 h-0.5 bg-primary/30 group-hover:bg-primary group-hover:w-10 transition-all duration-300 mt-1" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
