import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { HiOutlineClock, HiOutlineLocationMarker, HiOutlineSearch, HiStar, HiCheck, HiX } from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';
import { useAppContext } from '../context/AppContext';


import { useDebounce } from '../hooks/useDebounce';

const smooth = { type: 'spring', stiffness: 90, damping: 20 };

export default function PackagesPage() {
  const navigate = useNavigate();
  const {
    packages,
    packageLoading,
    packagePagination,
    destinations,
    resolveImage,
    fetchPackages,
    fetchDestinations
  } = useAppContext();

  // Read destination filter from URL query param (e.g. /packages?destination=3)
  const [searchParams, setSearchParams] = useSearchParams();

  // Search & Filter States
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const [selectedDest, setSelectedDest] = useState(() => {
    const destFromUrl = searchParams.get('destination');
    return destFromUrl ? destFromUrl : 'All';
  });
  const [sortBy, setSortBy] = useState('featured');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const packagesPerPage = 10;
  const packagesSectionRef = useRef(null);

  // Searchable Destination Dropdown States
  const [isDestDropdownOpen, setIsDestDropdownOpen] = useState(false);
  const [destSearchQuery, setDestSearchQuery] = useState('');
  const destDropdownRef = useRef(null);

  // Custom Sort Dropdown States
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
  const sortDropdownRef = useRef(null);

  useEffect(() => {
    fetchDestinations({ page: 1, limit: 50 });
  }, []);

  useEffect(() => {
    fetchPackages({
      page: currentPage,
      limit: packagesPerPage,
      search: debouncedSearch,
      destinationId: selectedDest === 'All' ? '' : selectedDest,
    });
  }, [currentPage, debouncedSearch, selectedDest]);

  // Dynamic unique list of destinations comes from backend destinations API.
  const uniqueDestinations = useMemo(() => {
    return [
      { id: 'All', name: 'All' },
      ...destinations.map((dest) => ({ id: String(dest.id), name: dest.name })),
    ];
  }, [destinations]);

  // Filtered unique destinations based on search inside the combobox
  const filteredUniqueDests = useMemo(() => {
    return uniqueDestinations.filter((dest) =>
      dest.name.toLowerCase().includes(destSearchQuery.toLowerCase())
    );
  }, [uniqueDestinations, destSearchQuery]);
  const selectedDestinationName = uniqueDestinations.find((dest) => dest.id === selectedDest)?.name || 'All Destinations';

  // Click outside detection for dropdowns
  useEffect(() => {
    function handleClickOutside(event) {
      if (destDropdownRef.current && !destDropdownRef.current.contains(event.target)) {
        setIsDestDropdownOpen(false);
      }
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target)) {
        setIsSortDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
   
  ];

  const currentSortLabel = sortOptions.find(opt => opt.value === sortBy)?.label || 'Featured';
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Reset pagination to first page whenever search, destination filter, or sort order changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, selectedDest, sortBy]);

  // Keep URL query param in sync with selected destination
  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (selectedDest && selectedDest !== 'All') {
      params.set('destination', selectedDest);
    } else {
      params.delete('destination');
    }
    setSearchParams(params, { replace: true });
  }, [selectedDest]);

  const processedPackages = packages;
  const paginatedPackages = packages;
  const totalPages = packagePagination.totalPages || 1;

  // Page switcher with seamless smooth scroll
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    setTimeout(() => {
      packagesSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const handleResetFilters = () => {
    setSearch('');
    setSelectedDest('All');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="bg-cream min-h-screen pt-28 md:pt-32 pb-16 relative">
      <div className="noise-overlay" />

      {/* --- COMPACT MINIMALISTIC HEADER --- */}
      <section className="max-w-7xl mx-auto px-6 mb-4 text-center sm:text-left">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center sm:justify-start gap-2 mb-1"
        >
          <GiLotus className="text-accent text-2xl animate-breathe" />
          <span className="text-accent font-alt font-bold tracking-[0.25em] text-[10px] uppercase">
            Transformative Escapes
          </span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-charcoal tracking-tight"
        >
          Explore Wellness <span className="text-accent italic font-light font-heading">Packages</span>
        </motion.h1>
      </section>

      {/* --- ULTRA-COMPACT SEARCH & SCALABLE FILTER WIDGET (LUXURY CARD / PILL WIDGET) --- */}
      <section className="max-w-7xl mx-auto px-6 mb-6 relative z-30">
        <div className={`w-full bg-white rounded-3xl border shadow-sm transition-all duration-300 p-5 flex flex-col gap-4 md:flex-row md:items-center md:gap-1.5 md:bg-white md:rounded-full md:border md:shadow-[0_4px_24px_rgba(0,0,0,0.02)] md:p-1.5 ${
          isSearchFocused 
            ? 'border-accent ring-1 ring-accent bg-accent/0.5 md:border-accent md:ring-1 md:ring-accent md:bg-accent/1' 
            : 'border-charcoal/10 md:border-charcoal/10'
        }`}>
          
          {/* Custom Polished Search Container */}
          <div className="flex-1 flex flex-col md:flex-row md:items-center gap-1.5 md:gap-2.5 px-1 md:px-4 w-full">
            <span className="text-[9px] text-accent font-bold tracking-[0.15em] block md:hidden font-alt">
              FIND AN ESCAPE
            </span>
            <div className="flex items-center gap-2.5 w-full">
              <HiOutlineSearch className="text-charcoal/40 text-lg shrink-0" />
              <input
                type="text"
                placeholder="Search by keywords, activities or stays..."
                value={search}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent text-charcoal text-sm w-full outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 border-none p-0"
                style={{ outline: 'none', border: 'none', boxShadow: 'none' }}
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="text-charcoal/40 hover:text-charcoal p-1 rounded-full hover:bg-charcoal/5 transition-colors shrink-0"
                >
                  <HiX />
                </button>
              )}
            </div>
          </div>

          <div className="w-full h-px bg-charcoal/8 md:hidden block" />
          <div className="hidden md:block w-px h-6 bg-charcoal/10 shrink-0" />

          {/* Destination Selector Dropdown */}
          <div ref={destDropdownRef} className="w-full md:w-auto relative shrink-0 flex flex-col gap-1 md:gap-0">
            <span className="text-[9px] text-accent font-bold tracking-[0.15em] block md:hidden px-1 font-alt">
              DESTINATION
            </span>
            <button
              onClick={() => {
                setIsDestDropdownOpen(!isDestDropdownOpen);
                setDestSearchQuery('');
              }}
              className="w-full md:w-60 bg-transparent rounded-full px-1 md:pl-5 md:pr-10 py-1.5 md:py-2.5 text-xs text-charcoal font-bold uppercase tracking-wider focus:outline-none cursor-pointer flex items-center justify-between transition-all hover:bg-cream/40 md:hover:bg-cream/40"
            >
              <span className="truncate flex items-center gap-1.5 text-sm md:text-xs">
                {selectedDest === 'All' ? (
                  <span className="text-charcoal-light/60 md:text-charcoal font-normal md:font-bold">All Destinations</span>
                ) : (
                  <span className="flex items-center gap-1.5 text-charcoal font-bold">
                    <HiOutlineLocationMarker className="text-primary shrink-0 text-sm" /> 
                    {selectedDestinationName}
                  </span>
                )}
              </span>
              <span className="text-charcoal/30 text-[9px] pointer-events-none">▼</span>
            </button>
            
            <AnimatePresence>
              {isDestDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.12 }}
                  className="absolute left-0 right-0 md:right-0 md:left-auto md:w-72 mt-2 bg-white rounded-xl border border-charcoal/10 shadow-xl z-50 p-2.5 flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-charcoal/10 bg-cream/35">
                    <HiOutlineSearch className="text-charcoal/30 text-xs shrink-0" />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={destSearchQuery}
                      onChange={(e) => setDestSearchQuery(e.target.value)}
                      className="bg-transparent text-charcoal text-[11px] font-bold w-full outline-none focus:outline-none border-none p-0"
                      style={{ outline: 'none', border: 'none', boxShadow: 'none' }}
                    />
                    {destSearchQuery && (
                      <button
                        onClick={() => setDestSearchQuery('')}
                        className="text-charcoal/30 hover:text-charcoal text-xs shrink-0"
                      >
                        <HiX />
                      </button>
                    )}
                  </div>
                  
                  <div className="max-h-48 overflow-y-auto pr-1 flex flex-col gap-0.5 scrollbar-thin">
                    {filteredUniqueDests.length === 0 ? (
                      <span className="text-[10px] text-charcoal/40 font-bold uppercase py-2.5 text-center">
                        No matches found
                      </span>
                    ) : (
                      filteredUniqueDests.map((dest) => (
                        <button
                          key={dest.id}
                          onClick={() => {
                            setSelectedDest(dest.id);
                            setIsDestDropdownOpen(false);
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-between ${
                            selectedDest === dest.id
                              ? 'bg-primary text-white'
                              : 'text-charcoal hover:bg-cream/70'
                          }`}
                        >
                          <span className="truncate flex items-center gap-1">
                            {dest.id === 'All' ? 'All Destinations' : <><HiOutlineLocationMarker className="shrink-0" /> {dest.name}</>}
                          </span>
                          {selectedDest === dest.id && <HiCheck className="text-sm shrink-0" />}
                        </button>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* --- RESULTS SUMMARY STRIP --- */}
      <section ref={packagesSectionRef} className="max-w-7xl mx-auto px-6 mb-4 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-charcoal/40 scroll-mt-24">
        <span>{packagePagination.total} wellness packages available</span>
        {(search || selectedDest !== 'All') && (
          <button
            onClick={handleResetFilters}
            className="text-accent hover:underline flex items-center gap-1.5 cursor-pointer"
          >
            <HiX className="text-sm" /> Clear All Filters
          </button>
        )}
      </section>

      {/* --- FULL WIDTH RETREATS GRID (3-COLUMNS LUXURY GRID) --- */}
      <main className="max-w-7xl mx-auto px-6">
        <AnimatePresence>
          {packageLoading ? (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-9">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className="bg-white rounded-[2.5rem] overflow-hidden border border-charcoal/4 shadow-sm animate-pulse">
                  <div className="aspect-16/10 bg-slate-100" />
                  <div className="p-6 space-y-4">
                    <div className="h-3 bg-slate-100 rounded w-1/3" />
                    <div className="h-5 bg-slate-100 rounded w-2/3" />
                    <div className="h-3 bg-slate-100 rounded" />
                    <div className="h-20 bg-slate-100 rounded-2xl" />
                  </div>
                </div>
              ))}
            </motion.div>
          ) : processedPackages.length === 0 ? (
            // Centered empty state
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={smooth}
              className="bg-white rounded-[2.5rem] border border-charcoal/5 p-12 md:p-20 text-center shadow-sm max-w-lg mx-auto"
            >
              <div className="text-accent text-5xl flex justify-center mb-5">
                <GiLotus className="animate-breathe" />
              </div>
              <h3 className="font-heading text-xl md:text-2xl font-bold text-charcoal mb-3">No Stays Found</h3>
              <p className="text-charcoal-light text-sm mb-6 leading-relaxed">
                We couldn't find any packages matching your query. Choose another destination or clear the search filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-primary hover:bg-primary-light text-white font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-full shadow-lg transition-all"
              >
                Clear Search
              </button>
            </motion.div>
          ) : (
            <>
              {/* Cards Grid using paginatedPackages */}
              <motion.div 
                layout 
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-9"
              >
                {paginatedPackages.map((pkg) => (
                  <motion.article
                    layout
                    key={pkg.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={smooth}
                    whileHover={{ y: -8 }}
                    className="bg-white rounded-[2.5rem] overflow-hidden border border-charcoal/4 shadow-sm hover:shadow-[0_24px_50px_rgba(15,76,92,0.09)] transition-all duration-500 flex flex-col h-full group cursor-pointer"
                    onClick={() => navigate(`/package/${pkg.id}`)}
                  >
                    {/* Visual Cover + Badge overlays */}
                    <div className="relative overflow-hidden aspect-16/10 shrink-0">
                      <img
                        src={resolveImage(pkg.img)}
                        alt={pkg.title}
                        className="w-full h-full object-cover transition-transform duration-1200 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-charcoal/40 via-transparent to-transparent" />
                      
                      {/* Elegant Location Overlay */}
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-charcoal text-[9px] font-bold tracking-widest px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1">
                        <HiOutlineLocationMarker className="text-primary text-[10px] shrink-0" />
                        <span>{pkg.destination.toUpperCase()}</span>
                      </div>


                    
                    </div>

                    {/* Card Content body */}
                    <div className="p-6 pb-4 flex-1 flex flex-col justify-between">
                      {/* Top Text Info */}
                      <div>
                        {/* Meta Tags Row */}
                        <div className="flex items-center gap-2 mb-2.5 text-[9px] font-bold uppercase tracking-widest text-charcoal/30 font-alt">
                          <span>{pkg.duration} DAYS</span>
                          <span>•</span>
                          <span>{pkg.difficulty}</span>
                        </div>

                        <h3 className="font-heading text-lg sm:text-xl font-bold text-charcoal leading-tight mb-2.5 group-hover:text-primary transition-colors duration-500">
                          {pkg.title}
                        </h3>

                        <p className="text-charcoal-light/95 text-xs leading-relaxed mb-5 line-clamp-2">
                          {pkg.desc}
                        </p>
                      </div>

                      {/* Experience Highlights / "Kya kya kara rahe hain" (Sleek Grid) */}
                      <div className="bg-cream/50 rounded-2xl p-3.5 border border-charcoal/3 space-y-2">
                        <span className="text-[9px] font-bold text-charcoal/40 uppercase tracking-widest mb-1.5 font-alt flex items-center gap-1">
                          <GiLotus className="text-accent/60 text-[10px]" /> Experience Highlights
                        </span>
                        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                          {pkg.highlights.slice(0, 4).map((hl, i) => (
                            <div key={i} className="flex items-center gap-1.5 text-xs text-charcoal-light/90 min-w-0">
                              <GiLotus className="text-accent/70 text-[9px] shrink-0 group-hover:rotate-12 transition-transform duration-500" />
                              <span className="font-medium truncate text-[11px] leading-tight" title={hl}>{hl}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Pricing and Action Footer */}
                    <div className="p-6 pt-4 border-t border-charcoal/4 bg-cream/35 flex items-center justify-between gap-4 shrink-0">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-charcoal/40 font-bold uppercase tracking-widest leading-none mb-1 font-alt">
                          ALL-INCLUSIVE FARE
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-accent font-alt font-bold text-lg leading-none">
                            ₹{pkg.price.toLocaleString()}
                          </span>
                          <span className="text-[9px] text-charcoal/40 font-bold">/ person</span>
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/package/${pkg.id}`);
                        }}
                        className="bg-primary hover:bg-primary-light text-white font-bold text-xs uppercase tracking-widest px-4.5 py-3.5 rounded-xl shadow-md hover:shadow-[0_4px_14px_rgba(15,76,92,0.22)] transition-all duration-300 flex items-center gap-1 cursor-pointer"
                      >
                        <span>Book Now</span>
                        <span className="text-[10px] transition-transform group-hover:translate-x-0.5">→</span>
                      </button>
                    </div>
                  </motion.article>
                ))}
              </motion.div>

              {/* --- BEAUTIFUL & MINIMALIST PAGINATION CONTROLS --- */}
              {totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  {/* Previous Page Button */}
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1 ${
                      currentPage === 1
                        ? 'text-charcoal/20 cursor-not-allowed border border-transparent'
                        : 'text-charcoal hover:bg-white border border-charcoal/5 shadow-sm hover:shadow-md cursor-pointer'
                    }`}
                  >
                    <span>←</span>
                    <span className="hidden sm:inline">Prev</span>
                  </button>

                  {/* Page Numbers */}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                    <button
                      key={pageNumber}
                      onClick={() => handlePageChange(pageNumber)}
                      className={`w-9 h-9 rounded-xl text-xs font-bold font-alt transition-all flex items-center justify-center cursor-pointer ${
                        currentPage === pageNumber
                          ? 'bg-accent text-white shadow-md'
                          : 'text-charcoal hover:bg-white border border-charcoal/5 hover:shadow-sm'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  ))}

                  {/* Next Page Button */}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1 ${
                      currentPage === totalPages
                        ? 'text-charcoal/20 cursor-not-allowed border border-transparent'
                        : 'text-charcoal hover:bg-white border border-charcoal/5 shadow-sm hover:shadow-md cursor-pointer'
                    }`}
                  >
                    <span className="hidden sm:inline">Next</span>
                    <span>→</span>
                  </button>
                </div>
              )}
            </>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
