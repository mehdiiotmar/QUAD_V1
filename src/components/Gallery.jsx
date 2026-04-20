import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { fetchGalleryImages } from '../lib/siteDataService';

const FALLBACK = [
  { id: 1, image_url: 'https://images.pexels.com/photos/1007410/pexels-photo-1007410.jpeg?auto=compress&w=600', alt_text: 'Quad Tetouan', tall: true },
  { id: 2, image_url: 'https://images.pexels.com/photos/163210/motorcycles-race-speed-helmet-163210.jpeg?auto=compress&w=600', alt_text: 'Quad helmet', tall: false },
  { id: 3, image_url: 'https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&w=600', alt_text: 'Quad sport', tall: false },
  { id: 4, image_url: 'https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg?auto=compress&w=600', alt_text: 'Buggy duo', tall: true },
  { id: 5, image_url: 'https://images.pexels.com/photos/2611686/pexels-photo-2611686.jpeg?auto=compress&w=600', alt_text: 'Quad adventure', tall: false },
  { id: 6, image_url: 'https://images.pexels.com/photos/35967/mini-cooper-auto-model-vehicle.jpg?auto=compress&w=600', alt_text: 'Off-road', tall: false },
  { id: 7, image_url: 'https://images.pexels.com/photos/1388030/pexels-photo-1388030.jpeg?auto=compress&w=600', alt_text: 'Desert quad', tall: true },
  { id: 8, image_url: 'https://images.pexels.com/photos/1616317/pexels-photo-1616317.jpeg?auto=compress&w=600', alt_text: 'Quad trail', tall: false },
  { id: 9, image_url: 'https://images.pexels.com/photos/3894874/pexels-photo-3894874.jpeg?auto=compress&w=600', alt_text: 'Family buggy', tall: false },
];

export default function Gallery() {
  const { t } = useLang();
  const [images, setImages] = useState(FALLBACK);

  useEffect(() => {
    fetchGalleryImages()
      .then((data) => { if (data && data.length > 0) setImages(data); })
      .catch(() => {});
  }, []);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-dark2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="font-condensed font-semibold text-sm uppercase tracking-[0.3em] text-primary">
            {t.gallery.sectionTag}
          </span>
          <h2 className="font-display text-5xl md:text-6xl text-textLight mt-2">
            {t.gallery.sectionTitle}
          </h2>
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((img, i) => (
            <motion.div
              key={img.id ?? i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="relative overflow-hidden rounded-xl group break-inside-avoid mb-4"
            >
              <img
                src={img.image_url}
                alt={img.alt_text || `GoQuad trail ${i + 1}`}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  img.tall ? 'h-72 sm:h-80' : 'h-48 sm:h-56'
                }`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-all duration-300 flex items-center justify-center">
                <span className="font-condensed font-bold text-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  @goquadtetouan
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center mt-12"
        >
          <a
            href="https://www.instagram.com/goquadtetouan"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 font-condensed font-bold text-sm uppercase tracking-widest border border-white/20 hover:border-primary text-textLight hover:text-primary px-8 py-4 rounded-full transition-all duration-200 hover:bg-primary/10"
          >
            <Instagram size={18} />
            {t.gallery.followBtn}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
