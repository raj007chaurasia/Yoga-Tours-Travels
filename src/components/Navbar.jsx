import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import logoImg from '../assets/logo.jpeg';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Packages', path: '/packages' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Blog', path: '/blog' },
];

export default function Navbar() {
  const { settings, resolveImage } = useAppContext();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const location = useLocation();

  const activeLogo = settings.logo ? resolveImage(settings.logo) : logoImg;
  const brandName = settings.brandName || "YOGA TOURS";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const isHomePage = location.pathname === '/';

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 70, damping: 22 }}
      className="fixed top-0 left-0 w-full z-50 pointer-events-none"
    >
      <div className="w-full  px-4 pt-4 md:pt-6">
        <motion.div
          className={`relative overflow-hidden pointer-events-auto flex items-center justify-between gap-4 w-full max-w-4xl mx-auto transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] px-6 py-3 rounded-full border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] ${
            scrolled || !isHomePage
              ? 'bg-charcoal/60 backdrop-blur-2xl'
              : 'bg-charcoal/40 backdrop-blur-xl'
          }`}
        >
          {/* Top/Bottom Shine Borders */}
          <div className="absolute top-0 left-10 right-10 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />
          <div className="absolute bottom-0 left-10 right-10 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border border-white/20 shadow-md group-hover:scale-105 group-hover:border-accent/40 transition-all duration-500 bg-white/5 flex items-center justify-center shrink-0">
                <img 
                  src={activeLogo} 
                  alt={`${brandName} Logo`} 
                  className="w-full h-full object-cover"
                />
              </div>
              
            </Link>

            {/* Desktop Links */}
            <ul className="hidden lg:flex items-center gap-1">
              {navLinks.map((link, index) => {
                const isActive = location.pathname === link.path;
                return (
                  <li
                    key={link.name}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className="relative"
                  >
                    <Link
                      to={link.path}
                      className={`font-bold text-[13px] uppercase tracking-[0.12em] transition-all duration-500 relative px-5 py-2.5 z-10 whitespace-nowrap rounded-full block ${
                        isActive 
                          ? 'text-accent' 
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {link.name}
                    </Link>
                    
                    {/* Active Background Pill (Gliding Effect) */}
                    {isActive && (
                      <motion.div
                        layoutId="activePill"
                        className="absolute inset-0 bg-black/30 backdrop-blur shadow-inner border border-white/5 rounded-full z-0"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}

                    {/* Hover Pill */}
                    {hoveredIndex === index && !isActive && (
                      <motion.div
                        layoutId="navHover"
                        className="absolute inset-0 bg-white/5 rounded-full z-0"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* CTA & Mobile Trigger Wrapper */}
          <div className="flex items-center gap-4">
            {/* CTA Button */}
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold text-[12px] uppercase tracking-widest px-7 py-3.5 rounded-full transition-all duration-500 shadow-lg shadow-accent/20 hover:shadow-accent/40 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 group"
            >
              <span>Contact US</span>
            </Link>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white text-2xl p-2.5 transition-all duration-300 rounded-full bg-white/5 hover:bg-white/10"
              aria-label="Toggle menu"
            >
              <motion.div
                animate={{ rotate: mobileOpen ? 90 : 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              >
                {mobileOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
              </motion.div>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="lg:hidden absolute top-[calc(100%+16px)] left-1/2 -translate-x-1/2 w-[94%] bg-charcoal/90 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden pointer-events-auto border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
          >
            <div className="noise-overlay" />
            <ul className="flex flex-col items-center gap-6 py-10">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, type: 'spring' }}
                >
                  <Link
                    to={link.path}
                    className={`font-bold text-lg uppercase tracking-[0.2em] transition-colors duration-300 ${
                        location.pathname === link.path ? 'text-accent' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="w-full px-10 mt-2"
              >
                <Link
                  to="/contact"
                  className="bg-accent text-white font-bold text-center w-full py-4 rounded-full transition-all duration-300 block shadow-xl shadow-accent/20 uppercase tracking-widest text-sm"
                >
                  contact us
                </Link>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
