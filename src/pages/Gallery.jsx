import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { 
  HiOutlineChevronLeft, 
  HiOutlineChevronRight, 
  HiOutlineX,
  HiOutlineZoomIn,
  HiOutlinePlay
} from 'react-icons/hi';
import CTASection from '../components/CTASection';
import { useAppContext } from '../context/AppContext';
import { fetchGalleryItems, fetchGalleryCategories } from '../store/slices/gallerySlice';

function PhotoCard({ item, onClick }) {
  const { resolveImage } = useAppContext();
  return (
    <div 
      onClick={onClick}
      className="group relative overflow-hidden w-full h-full rounded-3xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(212,118,78,0.08)] border border-charcoal/5 cursor-pointer transition-all duration-600 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-1.5"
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
      
      {/* Caption at the bottom on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-5 bg-linear-to-t from-black/80 via-black/40 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-10">
        <p className="text-white text-xs font-bold uppercase tracking-wider">{item.title}</p>
        <p className="text-white/60 text-[9px] uppercase tracking-widest mt-1 font-alt">{item.categoryName}</p>
      </div>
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
      className="group relative overflow-hidden w-full h-full rounded-3xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(212,118,78,0.08)] border border-charcoal/5 cursor-pointer transition-all duration-600 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-1.5"
    >
      <video
        ref={videoRef}
        src={resolveImage(item.src)}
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
      
      {/* Caption at the bottom on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-5 bg-linear-to-t from-black/80 via-black/40 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-10">
        <p className="text-white text-xs font-bold uppercase tracking-wider">{item.title}</p>
        <p className="text-white/60 text-[9px] uppercase tracking-widest mt-1 font-alt">{item.categoryName} • Video</p>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const dispatch = useDispatch();
  const { items = [], categories = [], isLoading = false, pagination = { page: 1, limit: 12, total: 0, totalPages: 1 } } = useSelector((state) => state.gallery || {});
  const { resolveImage } = useAppContext();
  
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Categories slider scroll states & refs
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const tabsContainerRef = useRef(null);

  useEffect(() => {
    dispatch(fetchGalleryCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchGalleryItems({ 
      page: currentPage, 
      limit: 12, 
      categoryId: activeCategory === 'all' ? '' : activeCategory 
    }));
  }, [dispatch, currentPage, activeCategory]);

  const categoryTabs = useMemo(() => {
    return [{ id: 'all', name: 'All' }, ...categories];
  }, [categories]);

  const checkScroll = () => {
    const el = tabsContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  };

  useEffect(() => {
    checkScroll();
    // Delay check to allow DOM layout computation
    const timer = setTimeout(checkScroll, 150);
    window.addEventListener('resize', checkScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkScroll);
    };
  }, [categoryTabs]);

  const handleScroll = (direction) => {
    const el = tabsContainerRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.6;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e) => {
    const el = tabsContainerRef.current;
    if (!el) return;
    isDragging.current = true;
    startX.current = e.pageX - el.offsetLeft;
    scrollLeft.current = el.scrollLeft;

    const handleMouseMove = (moveEvent) => {
      if (!isDragging.current) return;
      moveEvent.preventDefault();
      const x = moveEvent.pageX - el.offsetLeft;
      const walk = (x - startX.current) * 1.5;
      el.scrollLeft = scrollLeft.current - walk;
      checkScroll();
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Lightbox Navigation
  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex(prev => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex(prev => (prev === items.length - 1 ? 0 : prev + 1));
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
  }, [lightboxIndex, items]);

  const activeMedia = lightboxIndex !== null ? items[lightboxIndex] : null;

  // Premium Alternating Bento Grid Generator
  const getBentoSpan = (index) => {
    const val = index % 8;
    if (val === 0) return 'col-span-2 row-span-2';
    if (val === 3) return 'col-span-2';
    if (val === 6) return 'col-span-2';
    return '';
  };

  const skeletonRows = Array.from({ length: 8 }, (_, index) => index);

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
      <div className="w-full max-w-4xl px-4 flex items-center justify-center mb-12 sm:mb-16 relative">
        {/* Left Scroll Arrow */}
        <button
          type="button"
          onClick={() => handleScroll('left')}
          className="absolute -left-2 sm:-left-6 z-20 w-9 h-9 rounded-full bg-white border border-charcoal/10 flex items-center justify-center text-charcoal hover:bg-primary hover:text-white transition-all shadow-md cursor-pointer disabled:opacity-0 disabled:pointer-events-none"
          style={{ opacity: canScrollLeft ? 1 : 0, transition: 'opacity 0.3s' }}
          disabled={!canScrollLeft}
        >
          <HiOutlineChevronLeft className="text-lg" />
        </button>

        {/* Fade Left */}
        {canScrollLeft && (
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-linear-to-r from-[#FAF9F6] to-transparent pointer-events-none z-10" />
        )}

        {/* Categories scroll container wrapper */}
        <div 
          ref={tabsContainerRef}
          onScroll={checkScroll}
          onMouseDown={handleMouseDown}
          className="w-full overflow-x-auto scrollbar-none flex gap-2 p-1.5 rounded-full bg-white/50 backdrop-blur-md border border-white/70 shadow-xs flex-nowrap whitespace-nowrap scroll-smooth select-none cursor-grab active:cursor-grabbing"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {categoryTabs.map((cat) => {
            const isActive = activeCategory === String(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(String(cat.id));
                  setCurrentPage(1);
                  setLightboxIndex(null); 
                }}
                className={`relative px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer shrink-0 ${
                  isActive ? 'text-white' : 'text-charcoal-light hover:text-primary'
                }`}
              >
                <span className="relative z-10">{cat.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryGlider"
                    className="absolute inset-0 bg-primary rounded-full shadow-md shadow-primary/10"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Fade Right */}
        {canScrollRight && (
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-linear-to-l from-[#FAF9F6] to-transparent pointer-events-none z-10" />
        )}

        {/* Right Scroll Arrow */}
        <button
          type="button"
          onClick={() => handleScroll('right')}
          className="absolute -right-2 sm:-right-6 z-20 w-9 h-9 rounded-full bg-white border border-charcoal/10 flex items-center justify-center text-charcoal hover:bg-primary hover:text-white transition-all shadow-md cursor-pointer disabled:opacity-0 disabled:pointer-events-none"
          style={{ opacity: canScrollRight ? 1 : 0, transition: 'opacity 0.3s' }}
          disabled={!canScrollRight}
        >
          <HiOutlineChevronRight className="text-lg" />
        </button>
      </div>

      {/* Grid displaying loaders or items */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 auto-rows-[160px] sm:auto-rows-[200px] md:auto-rows-[240px] grid-flow-row-dense w-full">
            {skeletonRows.map((idx) => (
              <div 
                key={idx} 
                className={`w-full h-full rounded-3xl bg-white border border-charcoal/5 p-3 flex flex-col justify-between animate-pulse shadow-xs ${getBentoSpan(idx)}`}
              >
                <div className="flex-1 bg-slate-105/70 rounded-2xl" />
                <div className="h-3.5 bg-slate-105/70 rounded w-1/2 mt-3" />
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white border border-charcoal/5 rounded-3xl p-16 text-center shadow-xs max-w-2xl mx-auto">
            <p className="text-charcoal-light/50 text-sm italic font-medium">No sanctuary moments uploaded in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 auto-rows-[160px] sm:auto-rows-[200px] md:auto-rows-[240px] grid-flow-row-dense w-full">
            <AnimatePresence mode="popLayout">
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  className={`w-full h-full overflow-hidden rounded-3xl ${getBentoSpan(index)}`}
                >
                  {item.type === 'video' ? (
                    <VideoCard 
                      item={item} 
                      onClick={() => setLightboxIndex(index)} 
                    />
                  ) : (
                    <PhotoCard 
                      item={item} 
                      onClick={() => setLightboxIndex(index)} 
                    />
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Dynamic Pagination Controls */}
        {!isLoading && pagination.totalPages > 1 && (
          <div className="flex items-center justify-between gap-4 bg-white border border-charcoal/5 rounded-2xl px-6 py-4 mt-12 shadow-sm max-w-lg mx-auto">
            <p className="text-[10px] font-bold uppercase tracking-widest text-charcoal-light/65">
              Page {pagination.page} of {pagination.totalPages} • {pagination.total} items
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
                className="px-4 py-2 rounded-xl border border-charcoal/10 text-xs font-bold uppercase tracking-wider disabled:opacity-40 hover:bg-slate-50 transition-all cursor-pointer select-none"
              >
                Prev
              </button>
              <button
                type="button"
                disabled={currentPage >= pagination.totalPages}
                onClick={() => setCurrentPage((page) => page + 1)}
                className="px-4 py-2 rounded-xl border border-charcoal/10 text-xs font-bold uppercase tracking-wider disabled:opacity-40 hover:bg-slate-50 transition-all cursor-pointer select-none"
              >
                Next
              </button>
            </div>
          </div>
        )}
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
                {activeMedia.type === 'video' ? (
                  <video
                    src={resolveImage(activeMedia.src)}
                    controls
                    autoPlay
                    className="max-w-full max-h-[65vh] object-contain rounded-[20px]"
                  />
                ) : (
                  <img 
                    src={resolveImage(activeMedia.src)} 
                    alt={activeMedia.title}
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

            {/* Title / Description Overlay inside Lightbox */}
            <div 
              className="text-center max-w-2xl px-6 py-2 shrink-0 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-white text-lg font-bold tracking-wide">{activeMedia.title}</h3>
              <p className="text-white/60 text-xs font-alt uppercase tracking-widest mt-1.5">{activeMedia.categoryName}</p>
            </div>

            {/* Interactive Thumbnail Carousel Strip at the bottom */}
            <div 
              className="w-full flex justify-center py-6 shrink-0 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex gap-3 overflow-x-auto max-w-2xl px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent items-center">
                {items.map((item, idx) => {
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
                      {item.type === 'video' ? (
                        <div className="w-full h-full relative bg-slate-900 flex items-center justify-center">
                          <video src={resolveImage(item.src)} className="w-full h-full object-cover" muted />
                          <HiOutlinePlay className="absolute text-white text-[10px] drop-shadow-sm" />
                        </div>
                      ) : (
                        <img src={resolveImage(item.src)} className="w-full h-full object-cover" alt="" />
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
