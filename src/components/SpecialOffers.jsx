import { motion } from 'framer-motion';
import { HiOutlineClock } from 'react-icons/hi';
import pkgRetreat from '../assets/pkg-retreat.png';
import pkgYoga from '../assets/pkg-yoga.png';
import pkgWellness from '../assets/pkg-wellness.png';

const packages = [
  {
    img: pkgRetreat,
    title: 'Weekend Detox Retreat',
    duration: '3 Days / 2 Nights',
    price: '₹12,999',
    desc: 'A quick escape to reset — detox meals, morning yoga, guided meditation, and Ayurvedic spa treatments.',
    badge: 'Quick Escape',
  },
  {
    img: pkgYoga,
    title: '7-Day Yoga Journey',
    duration: '7 Days / 6 Nights',
    price: '₹34,999',
    desc: 'A transformative week of daily yoga, pranayama, beach meditation, cultural experiences, and organic living.',
    badge: 'Best Seller',
  },
  {
    img: pkgWellness,
    title: '14-Day Wellness Explorer',
    duration: '14 Days / 13 Nights',
    price: '₹62,999',
    desc: 'The ultimate wellness journey — multiple destinations, adventure hikes, yoga certifications, and life coaching.',
    badge: 'Complete Journey',
  },
];

const smooth = { type: 'spring', stiffness: 60, damping: 18 };

export default function SpecialOffers() {
  return (
    <section id="packages" className="py-16 sm:py-20 lg:py-24 bg-cream relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 sm:w-80 h-64 sm:h-80 bg-sage/[0.04] rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-accent/[0.04] rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ ...smooth }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-accent font-alt font-medium uppercase tracking-[0.25em] text-xs sm:text-sm">
            Curated Experiences
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-charcoal font-bold mt-2.5">
            Tour <span className="text-primary">Packages</span>
          </h2>
          <div className="section-divider mx-auto mt-4" />
          <p className="text-charcoal-light text-sm sm:text-base max-w-xl mx-auto mt-4 leading-relaxed">
            Choose your perfect journey — from a quick weekend reset to a complete life transformation.
          </p>
        </motion.div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ ...smooth, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 group"
            >
              {/* Image + Badge */}
              <div className="relative overflow-hidden h-44 sm:h-52 lg:h-56">
                <img
                  src={pkg.img}
                  alt={pkg.title}
                  className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-primary text-white text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full shadow-lg">
                  {pkg.badge}
                </span>
              </div>
              {/* Content */}
              <div className="p-4 sm:p-5 lg:p-6">
                <h3 className="font-heading text-lg sm:text-xl font-semibold text-charcoal mb-2 group-hover:text-primary transition-colors duration-500">
                  {pkg.title}
                </h3>
                <div className="flex items-center justify-between mb-3">
                  <span className="flex items-center gap-1 text-charcoal-light text-xs sm:text-sm">
                    <HiOutlineClock className="text-primary text-sm" />
                    {pkg.duration}
                  </span>
                  <span className="text-accent font-bold text-lg sm:text-xl font-alt">
                    {pkg.price}
                  </span>
                </div>
                <p className="text-charcoal-light text-sm leading-relaxed mb-4 sm:mb-5 line-clamp-3">
                  {pkg.desc}
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-primary hover:bg-primary-light text-white font-semibold py-2.5 sm:py-3 rounded-xl transition-colors duration-500"
                >
                  Book This Package
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
