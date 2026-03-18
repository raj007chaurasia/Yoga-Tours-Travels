import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX } from 'react-icons/hi';

import galleryPool from '../assets/gallery-pool.png';
import galleryLobby from '../assets/gallery-lobby.png';
import galleryRestaurant from '../assets/gallery-restaurant.png';
import gallerySpa from '../assets/gallery-spa.png';
import galleryBeach from '../assets/gallery-beach.png';
import galleryInterior from '../assets/gallery-interior.png';

const images = [
  { src: galleryPool, alt: 'Infinity Pool Retreat', span: 'col-span-2 row-span-2', category: 'destinations' },
  { src: galleryLobby, alt: 'Retreat Lobby', span: '', category: 'wellness' },
  { src: galleryRestaurant, alt: 'Organic Dining', span: '', category: 'wellness' },
  { src: gallerySpa, alt: 'Spa & Ayurveda', span: 'col-span-2', category: 'yoga' },
  { src: galleryBeach, alt: 'Beach Meditation', span: '', category: 'yoga' },
  { src: galleryInterior, alt: 'Retreat Suite', span: '', category: 'destinations' },
];

const categories = ['All', 'Destinations', 'Yoga', 'Wellness'];
const smooth = { type: 'spring', stiffness: 60, damping: 18 };

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All'
    ? images
    : images.filter((img) => img.category === filter.toLowerCase());

  return (
    <section id="gallery" className="py-16 sm:py-20 lg:py-24 bg-ivory relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-56 sm:w-72 h-56 sm:h-72 bg-primary/[0.03] rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ ...smooth }}
          className="text-center mb-10 sm:mb-12"
        >
          <span className="text-accent font-alt font-medium uppercase tracking-[0.25em] text-xs sm:text-sm">
            Explore
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-charcoal font-bold mt-2.5">
            Travel <span className="text-primary">Gallery</span>
          </h2>
          <div className="section-divider mx-auto mt-4" />
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...smooth, delay: 0.1 }}
          className="flex justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 flex-wrap"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-500 ${
                filter === cat
                  ? 'bg-primary text-white shadow-md shadow-primary/15'
                  : 'bg-white/70 text-charcoal-light hover:bg-primary/8 hover:text-primary'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 lg:gap-4 auto-rows-[160px] sm:auto-rows-[200px] md:auto-rows-[240px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((img, i) => (
              <motion.div
                key={`${filter}-${img.alt}`}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer group relative ${img.span}`}
                onClick={() => setLightbox(img)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-3 sm:p-4">
                  <span className="text-white font-heading text-sm sm:text-base drop-shadow-lg">
                    {img.alt}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-charcoal/95 z-50 flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightbox(null)}
          >
            <motion.button
              onClick={() => setLightbox(null)}
              whileHover={{ scale: 1.1, rotate: 90 }}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/70 hover:text-white text-2xl sm:text-3xl z-10 transition-colors"
              aria-label="Close lightbox"
            >
              <HiX />
            </motion.button>
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full max-h-[80vh] object-contain rounded-xl sm:rounded-2xl"
              />
              <p className="text-center text-white/50 font-alt text-sm sm:text-base mt-3 sm:mt-4">{lightbox.alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
