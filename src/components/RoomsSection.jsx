import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  HiOutlineLocationMarker, 
  HiOutlineArrowRight, 
  HiOutlineChevronLeft, 
  HiOutlineChevronRight 
} from 'react-icons/hi';
import { useAppContext } from '../context/AppContext';

const smooth = { type: 'spring', stiffness: 60, damping: 18 };

export default function RoomsSection() {
  const navigate = useNavigate();
  const { destinations, destinationLoading, fetchDestinations, resolveImage } = useAppContext();
  const scrollRef = useRef(null);

  // Scroll Indicators & AutoPlay States
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [indicatorWidth, setIndicatorWidth] = useState(25);
  const [indicatorLeft, setIndicatorLeft] = useState(0);

  useEffect(() => {
    // Fetch all or a high limit of destinations
    fetchDestinations({ page: 1, limit: 100 });
  }, []);

  // Update button visibility & progress based on scroll position
  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);

      const progress = scrollWidth > clientWidth ? (scrollLeft / (scrollWidth - clientWidth)) : 0;
      const pctVisible = scrollWidth > 0 ? (clientWidth / scrollWidth) : 0.25;

      setIndicatorWidth(pctVisible * 100);
      setIndicatorLeft(progress * (1 - pctVisible) * 100);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll);
      // Run initial checks once loaded
      setTimeout(handleScroll, 100);
      window.addEventListener('resize', handleScroll);
    }
    return () => {
      if (el) el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [destinations, destinationLoading]);

  // Autoplay loop
  useEffect(() => {
    if (destinationLoading || destinations.length === 0 || isHovered) return;

    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        // If we reached the end, scroll back to the start
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          const card = scrollRef.current.querySelector('.destination-card');
          const cardWidth = card ? card.offsetWidth : clientWidth;
          scrollRef.current.scrollBy({ left: cardWidth + 24, behavior: 'smooth' }); // card width + gap
        }
      }
    }, 4500); // Shift every 4.5 seconds

    return () => clearInterval(interval);
  }, [destinations, destinationLoading, isHovered]);

  const scrollSlider = (direction) => {
    if (scrollRef.current) {
      const card = scrollRef.current.querySelector('.destination-card');
      const cardWidth = card ? card.offsetWidth : 350;
      const scrollAmount = direction === 'left' ? -(cardWidth + 24) : (cardWidth + 24);
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const skeletonCards = Array.from({ length: 4 }, (_, index) => index);

  return (
    <section 
      id="destinations" 
      className="py-16 sm:py-20 lg:py-24 bg-ivory relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <div className="absolute top-1/2 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-sage/4 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Block with navigation arrows integrated elegantly */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ ...smooth }}
            className="text-center sm:text-left flex-1"
          >
            <span className="text-accent font-alt font-medium uppercase tracking-[0.25em] text-xs sm:text-sm">
              Where We Go
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-charcoal font-bold mt-2.5">
              Popular <span className="text-primary">Destinations</span>
            </h2>
            <div className="section-divider mt-4 mx-auto sm:mx-0" />
          </motion.div>

          {/* Navigation Arrows for Desktop (Integrated next to header for slick clean look) */}
          {!destinationLoading && destinations.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="hidden md:flex items-center gap-3 shrink-0"
            >
              <button
                onClick={() => scrollSlider('left')}
                disabled={!canScrollLeft}
                className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 shadow-xs cursor-pointer ${
                  canScrollLeft 
                    ? 'border-charcoal/10 hover:border-accent bg-white text-charcoal hover:text-accent hover:scale-105' 
                    : 'border-charcoal/5 bg-white/40 text-charcoal-light/30 cursor-not-allowed'
                }`}
                aria-label="Scroll left"
              >
                <HiOutlineChevronLeft className="text-xl" />
              </button>

              <button
                onClick={() => scrollSlider('right')}
                disabled={!canScrollRight}
                className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 shadow-xs cursor-pointer ${
                  canScrollRight 
                    ? 'border-charcoal/10 hover:border-accent bg-white text-charcoal hover:text-accent hover:scale-105' 
                    : 'border-charcoal/5 bg-white/40 text-charcoal-light/30 cursor-not-allowed'
                }`}
                aria-label="Scroll right"
              >
                <HiOutlineChevronRight className="text-xl" />
              </button>
            </motion.div>
          )}
        </div>

        {/* Carousel Container */}
        <div className="relative group/slider select-none">
          
          {/* Scrollable track */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory py-4 px-0.5 scroll-smooth"
          >
            {destinationLoading ? (
              skeletonCards.map((item) => (
                <div
                  key={item}
                  className="w-full md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] shrink-0 bg-white rounded-3xl overflow-hidden border border-charcoal/3 animate-pulse"
                >
                  <div className="h-56 sm:h-64 bg-slate-100 animate-shimmer" />
                  <div className="p-6 lg:p-7 space-y-4">
                    <div className="h-3 bg-slate-100 rounded w-1/3" />
                    <div className="h-6 bg-slate-100 rounded w-2/3" />
                    <div className="space-y-2">
                      <div className="h-3 bg-slate-100 rounded" />
                      <div className="h-3 bg-slate-100 rounded w-4/5" />
                    </div>
                  </div>
                </div>
              ))
            ) : destinations.length === 0 ? (
              <div className="w-full text-center py-10 bg-white rounded-3xl border border-charcoal/5 p-8">
                <p className="text-charcoal-light/50 italic text-sm">No destinations available at the moment.</p>
              </div>
            ) : (
              destinations.map((dest, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ ...smooth, delay: Math.min(i * 0.05, 0.3) }}
                  whileHover={{ y: -6 }}
                  onClick={() => navigate(`/packages?destination=${dest.id}`)}
                  className="destination-card w-full md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] shrink-0 snap-start bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_45px_rgba(15,76,92,0.06)] transition-all duration-500 group border border-charcoal/3 cursor-pointer"
                >
                  {/* Image Section */}
                  <div className="relative h-52 sm:h-60 overflow-hidden bg-cream">
                    <img
                      src={resolveImage(dest.img)}
                      alt={dest.name}
                      className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.4,1)] group-hover:scale-108"
                      loading="lazy"
                    />
                  </div>

                  {/* Info Section */}
                  <div className="p-6 lg:p-7 relative">
                    
                    {/* Location */}
                    <div className="flex items-center gap-1.5 text-accent/90 text-xs font-alt font-semibold uppercase tracking-[0.15em] mb-2">
                      <HiOutlineLocationMarker className="text-sm shrink-0" />
                      <span className="truncate">{dest.location}</span>
                    </div>

                    {/* Title */}
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-charcoal group-hover:text-primary transition-colors duration-300 mb-2 truncate">
                      {dest.name}
                    </h3>

                    {/* Description */}
                    <p className="text-charcoal-light/80 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-2 min-h-[36px] sm:min-h-[40px]">
                      {dest.desc}
                    </p>

                    {/* Footer divider and action */}
                    <div className="flex items-center justify-end pt-4 border-t border-charcoal/5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/packages?destination=${dest.id}`);
                        }}
                        className="flex items-center gap-1 text-primary hover:text-primary-light font-bold text-xs sm:text-sm cursor-pointer transition-colors group/btn"
                      >
                        Explore Journey
                        <HiOutlineArrowRight className="text-base transition-transform group-hover/btn:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Floating Left/Right buttons on hover for high-end Desktop experience */}
          {!destinationLoading && destinations.length > 0 && (
            <>
              <button
                onClick={() => scrollSlider('left')}
                className={`absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full items-center justify-center backdrop-blur-md bg-white/70 hover:bg-white border border-charcoal/10 hover:border-accent text-charcoal hover:text-accent shadow-md transition-all duration-300 cursor-pointer hover:scale-105 pointer-events-auto hidden md:group-hover/slider:flex ${
                  canScrollLeft ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                aria-label="Scroll left"
              >
                <HiOutlineChevronLeft className="text-lg" />
              </button>

              <button
                onClick={() => scrollSlider('right')}
                className={`absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full items-center justify-center backdrop-blur-md bg-white/70 hover:bg-white border border-charcoal/10 hover:border-accent text-charcoal hover:text-accent shadow-md transition-all duration-300 cursor-pointer hover:scale-105 pointer-events-auto hidden md:group-hover/slider:flex ${
                  canScrollRight ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                aria-label="Scroll right"
              >
                <HiOutlineChevronRight className="text-lg" />
              </button>
            </>
          )}

        </div>

        {/* Sleek Minimalist Luxury Progress Bar Indicator */}
        {!destinationLoading && destinations.length > 0 && (
          <div className="mt-8 max-w-[200px] mx-auto bg-charcoal/8 h-[3px] rounded-full overflow-hidden relative pointer-events-none">
            <motion.div 
              className="absolute top-0 bottom-0 bg-accent rounded-full"
              style={{ 
                width: `${indicatorWidth}%`
              }}
              animate={{
                left: `${indicatorLeft}%`
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            />
          </div>
        )}

      </div>
    </section>
  );
}
