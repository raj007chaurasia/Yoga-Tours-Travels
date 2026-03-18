import { motion } from 'framer-motion';
import { GiLotusFlower, GiMountaintop, GiMeditation, GiSunrise } from 'react-icons/gi';

const features = [
  {
    icon: <GiLotusFlower />,
    title: 'Mindful Journeys',
    desc: 'Curated travel experiences designed to reconnect you with your inner self through mindfulness.',
    stat: '100+',
    statLabel: 'Journeys',
    color: 'from-[#0f4c5c] to-[#1a6b7a]',
    iconBg: 'bg-white/15',
  },
  {
    icon: <GiMountaintop />,
    title: 'Scenic Destinations',
    desc: 'Breathtaking locations handpicked for their natural beauty — mountains to beaches.',
    stat: '25+',
    statLabel: 'Places',
    color: 'from-[#7c9a6e] to-[#5a8050]',
    iconBg: 'bg-white/15',
  },
  {
    icon: <GiMeditation />,
    title: 'Wellness Activities',
    desc: 'Daily yoga, meditation workshops, Ayurveda treatments, and holistic healing practices.',
    stat: '50+',
    statLabel: 'Activities',
    color: 'from-[#d4764e] to-[#b85a35]',
    iconBg: 'bg-white/15',
  },
  {
    icon: <GiSunrise />,
    title: 'Inner Peace',
    desc: 'Return home refreshed, centered, and deeply connected to yourself and the world.',
    stat: '500+',
    statLabel: 'Happy Souls',
    color: 'from-[#1a1a2e] to-[#3a3a52]',
    iconBg: 'bg-white/15',
  },
];

const smooth = { type: 'spring', stiffness: 50, damping: 16 };

export default function Highlights() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-cream relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/[0.02] rounded-full blur-3xl" />
      <div className="absolute -bottom-20 left-0 w-[400px] h-[400px] bg-accent/[0.02] rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sage/[0.015] rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...smooth }}
            className="max-w-xl"
          >
            <span className="inline-flex items-center gap-2 text-accent font-alt font-medium uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">
              <span className="w-8 h-px bg-accent" />
              Why Choose Us
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl text-charcoal font-bold leading-[1.15]">
              Why Travel With{' '}
              <span className="text-primary relative">
                Yoga
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 100 8" preserveAspectRatio="none">
                  <path d="M0 7 Q 25 0, 50 4 Q 75 8, 100 2" fill="none" stroke="#d4764e" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...smooth, delay: 0.1 }}
            className="text-charcoal-light text-sm sm:text-base max-w-sm leading-relaxed lg:text-right"
          >
            We don't just take you places — we guide you on a journey to find calm, clarity, and profound inner peace.
          </motion.p>
        </div>

        {/* Cards — Bento-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ ...smooth, delay: i * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative rounded-2xl sm:rounded-3xl p-6 sm:p-7 bg-gradient-to-br ${f.color} text-white overflow-hidden group cursor-pointer min-h-[220px] sm:min-h-[260px] flex flex-col justify-between`}
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.04] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/[0.03] rounded-full translate-y-1/2 -translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />

              {/* Top section */}
              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${f.iconBg} flex items-center justify-center text-2xl sm:text-3xl mb-4 sm:mb-5 group-hover:scale-110 transition-transform duration-500`}>
                  {f.icon}
                </div>

                {/* Title */}
                <h3 className="font-heading text-lg sm:text-xl font-semibold mb-2 leading-snug">
                  {f.title}
                </h3>

                {/* Description */}
                <p className="text-white/65 text-xs sm:text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>

              {/* Bottom stat */}
              <div className="relative z-10 mt-5 sm:mt-6 pt-4 border-t border-white/10 flex items-end justify-between">
                <div>
                  <p className="font-heading text-2xl sm:text-3xl font-bold leading-none">{f.stat}</p>
                  <p className="text-white/50 text-[10px] sm:text-xs uppercase tracking-wider mt-1 font-alt">{f.statLabel}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-500">
                  <svg className="w-3.5 h-3.5 text-white/70 group-hover:translate-x-0.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...smooth, delay: 0.3 }}
          className="mt-10 sm:mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-charcoal-light"
        >
          <div className="flex items-center gap-2 text-sm">
            <div className="flex -space-x-2">
              {['PS', 'AM', 'SK', 'RK'].map((init, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center border-2 border-cream"
                >
                  {init}
                </div>
              ))}
            </div>
            <span className="text-xs sm:text-sm">
              <strong className="text-charcoal">500+</strong> happy travelers
            </span>
          </div>
          <div className="hidden sm:block w-px h-5 bg-charcoal/10" />
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
              </svg>
            ))}
            <span className="text-xs sm:text-sm ml-1">
              <strong className="text-charcoal">4.9/5</strong> rating
            </span>
          </div>
          <div className="hidden sm:block w-px h-5 bg-charcoal/10" />
          <span className="text-xs sm:text-sm">
            🏆 <strong className="text-charcoal">Award-winning</strong> wellness tours
          </span>
        </motion.div>
      </div>
    </section>
  );
}
