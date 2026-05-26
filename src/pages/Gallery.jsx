import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiOutlineChevronLeft, 
  HiOutlineChevronRight, 
  HiOutlineX,
  HiOutlineZoomIn,
  HiOutlinePlay
} from 'react-icons/hi';
import CTASection from '../components/CTASection';
import { useAppContext } from '../context/AppContext';


// Local Image Imports
import beachImg from '../assets/gallery-beach.png';
import poolImg from '../assets/gallery-pool.png';
import interiorImg from '../assets/gallery-interior.png';
import spaImg from '../assets/gallery-spa.png';
import restaurantImg from '../assets/gallery-restaurant.png';
import lobbyImg from '../assets/gallery-lobby.png';
import roomOceanImg from '../assets/room-ocean.png';
import keralaImg from '../assets/dest-kerala.png';
import himalayasImg from '../assets/dest-himalayas.png';
import honeymoonImg from '../assets/offer-honeymoon.png';
import roomDeluxeImg from '../assets/room-deluxe.png';
import offerFamilyImg from '../assets/offer-family.png';

// Static mediaItems array removed in favor of AppContext dynamic gallery data


const categories = [
  { id: 'all', name: 'All' },
  { id: 'yoga', name: 'Yoga & Zen' },
  { id: 'spaces', name: 'Retreat Spaces' },
  { id: 'wellness', name: 'Wellness & Spa' },
  { id: 'dining', name: 'Gastronomy' },
  { id: 'destinations', name: 'Destinations' }
];

function PhotoCard({ item, onClick }) {
  const { resolveImage } = useAppContext();
  return (
    <div 
      onClick={onClick}
      className="group relative overflow-hidden w-full h-full rounded-3xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(212,118,78,0.08)] border-0 cursor-pointer transition-all duration-600 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-1.5"
    >
      <img 
        src={resolveImage(item.src)} 
        alt={item.title} 
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-800 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
      />
      
      {/* Top-Right Glassmorphic Indicator */}
      <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/35 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white text-base shadow-sm transition-transform duration-300 group-hover:scale-110">
        <HiOutlineZoomIn />
      </div>

      {/* Premium Glassmorphic Hover Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-charcoal/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
}

function VideoCard({ item, onClick }) {
  const { resolveImage } = useAppContext();
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        console.log("Autoplay blocked: ", err);
      });
    }
  }, []);

  return (
    <div 
      onClick={onClick}
      className="group relative overflow-hidden w-full h-full rounded-3xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(212,118,78,0.08)] border-0 cursor-pointer transition-all duration-600 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-1.5"
    >
      <video
        ref={videoRef}
        src={resolveImage(item.src)}
        poster={resolveImage(item.poster)}
        muted
        loop
        playsInline
        autoPlay
        className="w-full h-full object-cover transition-transform duration-800 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
      />
      
      {/* Top-Right Glassmorphic Play Indicator */}
      <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/35 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white text-base shadow-sm transition-transform duration-300 group-hover:scale-110">
        <HiOutlinePlay className="translate-x-[0.5px]" />
      </div>

      {/* Premium Glassmorphic Hover Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-charcoal/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
}

export default function GalleryPage() {
  const { gallery, resolveImage } = useAppContext();
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Filtered Media List
  const filteredMedia = activeCategory === 'all'
    ? gallery
    : gallery.filter(item => item.category === activeCategory);

  // Lightbox Navigation
  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex(prev => (prev === 0 ? filteredMedia.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex(prev => (prev === filteredMedia.length - 1 ? 0 : prev + 1));
  };

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev(e);
      if (e.key === 'ArrowRight') handleNext(e);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredMedia]);

  const activeMedia = lightboxIndex !== null ? filteredMedia[lightboxIndex] : null;

  return (
    <div className="pt-32 sm:pt-36 md:pt-40 pb-24 bg-[#FAF9F6] min-h-screen text-charcoal relative overflow-hidden flex flex-col items-center">
      
      {/* Background Elegant Ambient Orbs */}
      <div className="absolute top-0 right-0 w-150 h-150 bg-accent/3 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/4 -left-10 w-100 h-100 bg-primary/2 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Brand Header */}
      <div className="text-center max-w-3xl px-4 mb-10 sm:mb-12">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-accent font-alt font-medium uppercase tracking-[0.25em] text-xs sm:text-sm"
        >
          Visual Sanctuary
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading text-4xl sm:text-5xl lg:text-6xl text-charcoal font-bold mt-2"
        >
          Retreat <span className="text-primary">Gallery</span>
        </motion.h1>
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="section-divider mx-auto mt-4" 
        />
      </div>

      {/* Interactive Glassmorphic Category Filter Tabs */}
      <div className="w-full max-w-5xl px-4 flex justify-center mb-12 sm:mb-16">
        <div className="relative flex p-1.5 rounded-full bg-white/50 backdrop-blur-md border border-white/70 shadow-sm gap-1 sm:gap-2 flex-wrap justify-center max-w-full">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null); // Reset lightbox to prevent index errors
                }}
                className={`relative px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  isActive ? 'text-white' : 'text-charcoal-light hover:text-primary'
                }`}
              >
                <span className="relative z-10">{cat.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryGlider"
                    className="absolute inset-0 bg-primary rounded-full shadow-lg shadow-primary/10"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* --- PREMIUM BENTO GRID CONTAINER --- */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 auto-rows-[160px] sm:auto-rows-[200px] md:auto-rows-[240px] grid-flow-row-dense w-full">
          <AnimatePresence mode="popLayout">
            {filteredMedia.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                className={`w-full h-full overflow-hidden rounded-3xl ${item.span || ''}`}
              >
                {item.type === 'photo' ? (
                  <PhotoCard 
                    item={item} 
                    onClick={() => setLightboxIndex(index)} 
                  />
                ) : (
                  <VideoCard 
                    item={item} 
                    onClick={() => setLightboxIndex(index)} 
                  />
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* --- IMMERSIVE PURE MULTIMEDIA THEATER POP-UP LIGHTBOX --- */}
      <AnimatePresence>
        {activeMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-black/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6 md:py-8"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close Button Top Right */}
            <button 
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 z-120 w-12 h-12 rounded-full bg-white/10 hover:bg-accent text-white flex items-center justify-center text-2xl transition-all duration-300 cursor-pointer shadow-lg hover:scale-105"
              aria-label="Close pop-up"
            >
              <HiOutlineX />
            </button>

            {/* Spacer to push item down slightly */}
            <div className="h-10 shrink-0" />

            {/* Media Pop-up Center Area */}
            <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center">
              
              {/* Navigation Left */}
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:left-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-accent text-white flex items-center justify-center text-xl hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg"
                aria-label="Previous item"
              >
                <HiOutlineChevronLeft />
              </button>

              {/* High-definition Media Container */}
              <motion.div 
                key={activeMedia.id}
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                className="max-w-full max-h-[65vh] rounded-[20px] overflow-hidden flex items-center justify-center shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                {activeMedia.type === 'photo' ? (
                  <img 
                    src={resolveImage(activeMedia.src)} 
                    alt={activeMedia.title}
                    className="max-w-full max-h-[65vh] object-contain rounded-[20px]"
                  />
                ) : (
                  <video
                    src={resolveImage(activeMedia.src)}
                    poster={resolveImage(activeMedia.poster)}
                    controls
                    autoPlay
                    className="max-w-full max-h-[65vh] object-contain rounded-[20px]"
                  />
                )}
              </motion.div>

              {/* Navigation Right */}
              <button
                onClick={handleNext}
                className="absolute right-2 sm:right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-accent text-white flex items-center justify-center text-xl hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg"
                aria-label="Next item"
              >
                <HiOutlineChevronRight />
              </button>
            </div>

            {/* Interactive Thumbnail Carousel Strip at the bottom */}
            <div 
              className="w-full flex justify-center py-6 shrink-0 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex gap-3 overflow-x-auto max-w-2xl px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent items-center">
                {filteredMedia.map((item, idx) => {
                  const isActive = idx === lightboxIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setLightboxIndex(idx)}
                      className={`relative w-12 h-12 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 shrink-0 border-2 ${
                        isActive 
                          ? 'border-accent shadow-[0_0_15px_rgba(212,118,78,0.4)] scale-110' 
                          : 'border-white/10 hover:border-white/50 hover:scale-105'
                      }`}
                    >
                      {item.type === 'photo' ? (
                        <img src={resolveImage(item.src)} className="w-full h-full object-cover" alt="" />
                      ) : (
                        <img src={resolveImage(item.poster)} className="w-full h-full object-cover" alt="" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

     
    </div>
  );
}
