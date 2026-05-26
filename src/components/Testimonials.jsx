import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiStar, HiChevronLeft, HiChevronRight } from 'react-icons/hi';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Bali Retreat Guest',
    rating: 5,
    text: 'The Bali yoga retreat completely transformed me. I found a sense of peace I hadn\'t felt in years. The guided meditations at sunrise were truly magical — YOGA tours exceeded all expectations.',
    initials: 'PS',
    location: 'Mumbai, India',
    trip: 'Bali Yoga Retreat • 7 Days',
    gradient: 'from-[#0f4c5c] to-[#1a6b7a]',
  },
  {
    name: 'Arjun Mehta',
    role: 'Rishikesh Meditation Tour',
    rating: 5,
    text: 'Practicing yoga by the Ganges in Rishikesh was a lifelong dream. YOGA tours made it unforgettable — the ashram experience and inner calm I discovered will stay with me forever.',
    initials: 'AM',
    location: 'Delhi, India',
    trip: 'Rishikesh Awakening • 10 Days',
    gradient: 'from-[#7c9a6e] to-[#5a8050]',
  },
  {
    name: 'Sneha Kapoor',
    role: 'Wellness Explorer',
    rating: 5,
    text: 'I joined the 14-day wellness journey as a solo traveler and returned home as a completely new person. The Ayurveda sessions, nature hikes, and sound healing were life-changing.',
    initials: 'SK',
    location: 'Bangalore, India',
    trip: 'Wellness Explorer • 14 Days',
    gradient: 'from-[#d4764e] to-[#b85a35]',
  },
];

const smooth = { type: 'spring', stiffness: 50, damping: 16 };

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const t = testimonials[current];

  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-ivory relative overflow-hidden">
      {/* Subtle bg decoration */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-primary/2 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/2 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...smooth }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 text-accent font-alt font-medium uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">
            <span className="w-6 h-px bg-accent/50" />
            Traveler Stories
            <span className="w-6 h-px bg-accent/50" />
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-charcoal font-bold">
            Real Experiences, Real{' '}
            <span className="text-primary italic">Peace</span>
          </h2>
        </motion.div>

        {/* Main Content — Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 items-stretch">
          {/* Left: Testimonial Cards Stack (mini previews) - Hidden on mobile/tablet */}
          <div className="lg:col-span-2 hidden lg:flex lg:flex-col gap-3 sm:gap-4">
            {testimonials.map((item, i) => (
              <motion.button
                key={i}
                onClick={() => setCurrent(i)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`shrink-0 w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-500 ${
                  i === current
                    ? 'bg-white border-primary/20 shadow-lg shadow-primary/5'
                    : 'bg-white/50 border-transparent hover:bg-white hover:border-charcoal/5'
                }`}
              >
                <div className="flex items-center gap-3 mb-2.5">
                  {/* Avatar */}
                  <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${item.gradient} text-white text-xs font-bold flex items-center justify-center shrink-0`}>
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal text-sm truncate">{item.name}</p>
                    <p className="text-charcoal-light text-xs truncate">{item.location}</p>
                  </div>
                </div>
                {/* Trip tag */}
                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-medium transition-colors duration-300 ${
                  i === current
                    ? 'bg-primary/10 text-primary'
                    : 'bg-charcoal/5 text-charcoal-light'
                }`}>
                  {item.trip}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Right: Active Testimonial - Full-width on mobile/tablet */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-2xl sm:rounded-3xl bg-linear-to-br ${t.gradient} p-6 sm:p-8 lg:p-10 text-white h-full flex flex-col justify-between min-h-[300px] sm:min-h-[340px] overflow-hidden`}
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/4 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-28 h-28 bg-white/3 rounded-full translate-y-1/2 -translate-x-1/2" />
                {/* Quote mark */}
                <div className="absolute top-6 right-8 font-heading text-7xl sm:text-8xl text-white/6 leading-none select-none">
                  "
                </div>

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-6">
                    {/* Stars */}
                    <div className="flex gap-0.5">
                      {[...Array(t.rating)].map((_, i) => (
                        <HiStar key={i} className="text-white/80 text-lg sm:text-xl" />
                      ))}
                    </div>
                    
                    {/* Trip Pill */}
                    <div className="bg-white/10 backdrop-blur-md text-white/95 text-[9px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/10 shadow-sm font-alt">
                      {t.trip}
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="text-white/95 text-base sm:text-lg lg:text-xl leading-relaxed font-light italic">
                    "{t.text}"
                  </p>
                </div>

                {/* Bottom — Name, Avatar & Navigation */}
                <div className="relative z-10 flex items-center justify-between mt-6 sm:mt-8 pt-5 border-t border-white/10">
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Avatar */}
                    <div className={`w-10 h-10 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-bold flex items-center justify-center shrink-0`}>
                      {t.initials}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-heading text-base sm:text-lg font-semibold truncate leading-snug">{t.name}</h4>
                      <p className="text-white/60 text-xs sm:text-sm truncate font-alt mt-0.5">{t.location}</p>
                    </div>
                  </div>

                  {/* Navigation arrows */}
                  <div className="flex gap-2 shrink-0">
                    <motion.button
                      onClick={prev}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors duration-300 cursor-pointer"
                      aria-label="Previous"
                    >
                      <HiChevronLeft className="text-base sm:text-lg" />
                    </motion.button>
                    <motion.button
                      onClick={next}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors duration-300 cursor-pointer"
                      aria-label="Next"
                    >
                      <HiChevronRight className="text-base sm:text-lg" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dots indicator for mobile */}
        <div className="flex justify-center gap-2 mt-6 lg:hidden">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === current ? 'bg-primary w-7' : 'bg-charcoal/15 w-2'
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
