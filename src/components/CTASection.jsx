import { motion } from 'framer-motion';
import { GiLotusFlower } from 'react-icons/gi';

// Floating lotus petals
function FloatingLotus() {
  const petals = Array.from({ length: 4 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 6 + 10,
    size: Math.random() * 16 + 12,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute text-accent/[0.07]"
          style={{ left: `${p.x}%`, bottom: '-40px', fontSize: p.size }}
          animate={{
            y: [0, -800],
            opacity: [0, 0.5, 0],
            rotate: [0, 120],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <GiLotusFlower />
        </motion.div>
      ))}
    </div>
  );
}

const smooth = { type: 'spring', stiffness: 60, damping: 18 };

export default function CTASection() {
  return (
    <section className="relative py-20 sm:py-28 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-primary-dark to-charcoal animate-gradient" />
      <div className="absolute inset-0 opacity-[0.08]" style={{
        backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(212,118,78,0.4) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(15,76,92,0.3) 0%, transparent 50%)',
      }} />

      <FloatingLotus />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...smooth }}
        >
          <div className="flex justify-center mb-5 sm:mb-6">
            <GiLotusFlower className="text-accent text-3xl sm:text-4xl animate-breathe" />
          </div>
          <span className="text-accent/80 font-alt font-medium uppercase tracking-[0.25em] text-xs sm:text-sm">
            Start Your Transformation
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white font-bold mt-3 sm:mt-4 mb-5 sm:mb-6 leading-tight">
            Begin Your Journey to{' '}
            <span className="text-accent italic">Inner Peace</span>
          </h2>
          <p className="text-white/55 text-base sm:text-lg md:text-xl leading-relaxed mb-8 sm:mb-10 max-w-xl mx-auto">
            Life is a journey, not a destination. Let us guide you to places where
            your soul finds its calm and your mind finds its clarity.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <motion.a
              href="#packages"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="bg-accent hover:bg-accent-light text-white font-semibold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 text-base sm:text-lg inline-flex items-center justify-center gap-2"
            >
              Explore Tours 
            </motion.a>
            <motion.a
              href="#footer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="border border-white/25 text-white/90 hover:bg-white/8 hover:border-white/40 font-semibold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-base sm:text-lg text-center"
            >
              Talk to Us
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
