import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'Destinations', href: '#destinations' },
  { name: 'Activities', href: '#activities' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Packages', href: '#packages' },
  { name: 'Contact', href: '#footer' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 70, damping: 22 }}
      className="fixed top-0 left-0 w-full z-50 pointer-events-none"
    >
      <div className="w-full px-4 pt-3 md:pt-5">
        <motion.div
          className={`pointer-events-auto flex items-center justify-between gap-4 md:gap-x-8 w-full mx-auto transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            scrolled
              ? 'max-w-7xl bg-charcoal/80 backdrop-blur-2xl px-6 py-2.5 rounded-full border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.5)]'
              : 'max-w-7xl px-4 md:px-8 py-4 bg-transparent'
          }`}
        >
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-breathe" />
            <span className="font-heading text-xl sm:text-2xl md:text-[1.65rem] font-bold text-white tracking-wide whitespace-nowrap">
              YOGA<span className="text-accent font-alt font-light">TOURS</span>
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-3 bg-white/3 backdrop-blur-sm rounded-full px-3 py-1.5 border border-white/5">
            {navLinks.map((link, index) => (
              <li
                key={link.name}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative"
              >
                <a
                  href={link.href}
                  className="text-white/80 hover:text-white font-medium text-[13px] uppercase tracking-[0.16em] transition-colors duration-300 relative px-3.5 py-1.5 z-10 block whitespace-nowrap"
                >
                  {link.name}
                </a>
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="navHover"
                    className="absolute inset-0 bg-accent/15 rounded-full z-0"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </li>
            ))}
          </ul>

          {/* CTA & Mobile Trigger Wrapper */}
          <div className="flex items-center gap-3">
            {/* CTA Button */}
            <a
              href="#packages"
              className="hidden md:inline-flex items-center gap-1.5 bg-linear-to-r from-accent to-accent-dark hover:from-accent-light hover:to-accent text-white font-semibold text-sm px-6 py-2.5 rounded-full transition-all duration-500 hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0"
            >
              Plan Your Journey
            </a>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white text-2xl p-2 hover:text-accent transition-colors duration-300 rounded-full hover:bg-white/5"
              aria-label="Toggle menu"
            >
              <motion.div
                animate={{ rotate: mobileOpen ? 180 : 0 }}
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
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            className="md:hidden absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-[90%] bg-charcoal/95 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl pointer-events-auto"
          >
            <ul className="flex flex-col items-center gap-5 py-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, type: 'spring', stiffness: 150 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-white/85 hover:text-accent font-medium text-base uppercase tracking-widest transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <a
                  href="#packages"
                  onClick={() => setMobileOpen(false)}
                  className="bg-accent text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:bg-accent-light inline-block mt-2 shadow-lg shadow-accent/20"
                >
                  Plan Your Journey
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
