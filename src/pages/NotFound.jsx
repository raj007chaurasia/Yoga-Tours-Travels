import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GiLotus } from 'react-icons/gi';
import { HiOutlineArrowRight } from 'react-icons/hi';

const smooth = { type: 'spring', stiffness: 60, damping: 18 };

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center relative overflow-hidden px-6 pt-24">
      {/* Serene Glowing Ambient Background Orbs */}
      <div className="absolute top-0 right-0 w-160 h-160 bg-accent/3 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-0 left-0 w-180 h-180 bg-primary/2 rounded-full blur-[160px] pointer-events-none -z-10 animate-pulse" style={{ animationDuration: '12s' }} />
      <div className="noise-overlay" />

      <div className="max-w-xl w-full text-center relative z-10 space-y-8 py-12">
        {/* Animated Sacred Geometry Lotus Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -45 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ ...smooth }}
          className="mx-auto w-24 h-24 rounded-4xl bg-accent/10 flex items-center justify-center border border-accent/20 shadow-[0_12px_36px_rgba(212,118,78,0.06)] select-none"
        >
          <GiLotus className="text-accent text-5xl animate-breathe" />
        </motion.div>

        {/* 404 Code Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smooth, delay: 0.1 }}
          className="inline-block bg-[#FAF9F6] border border-charcoal/5 px-4 py-2 rounded-full shadow-sm"
        >
          <span className="text-[10px] sm:text-xs font-bold text-accent uppercase tracking-[0.25em] font-alt">
            Error 404 • Path Disaligned
          </span>
        </motion.div>

        {/* Core Message */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smooth, delay: 0.2 }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight tracking-tight"
          >
            Lost in <span className="text-primary italic font-light font-heading">Meditation?</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smooth, delay: 0.3 }}
            className="text-charcoal-light text-sm sm:text-base leading-relaxed max-w-md mx-auto font-medium"
          >
            The path you are seeking does not exist or has folded back into the void. Let us guide you back to center.
          </motion.p>
        </div>

        {/* Guided Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smooth, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Link
            to="/"
            className="w-full sm:w-auto bg-primary hover:bg-primary-light text-white font-bold text-xs uppercase tracking-widest px-8 py-4.5 rounded-full shadow-lg shadow-primary/10 hover:shadow-primary/20 hover:scale-102 active:scale-98 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span>Return to Home</span>
            <HiOutlineArrowRight className="text-sm" />
          </Link>
          <Link
            to="/packages"
            className="w-full sm:w-auto bg-white hover:bg-cream border border-charcoal/5 text-charcoal font-bold text-xs uppercase tracking-widest px-8 py-4.5 rounded-full shadow-sm hover:scale-102 active:scale-98 transition-all duration-300 flex items-center justify-center"
          >
            Explore Packages
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
