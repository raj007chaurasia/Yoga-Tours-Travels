import { motion } from 'framer-motion';
import { HiOutlineClock, HiOutlineLocationMarker, HiOutlineArrowRight } from 'react-icons/hi';
import destBali from '../assets/dest-bali.png';
import destRishikesh from '../assets/dest-rishikesh.png';
import destSwiss from '../assets/dest-swiss.png';

const destinations = [
  {
    img: destBali,
    name: 'Bali Yoga Retreat',
    location: 'Ubud, Bali',
    duration: '7 Days',
    price: '₹45,000',
    desc: 'Immerse yourself in Balinese spirituality with daily yoga, temple visits, rice terrace walks, and traditional healing ceremonies.',
    tag: 'Most Popular',
  },
  {
    img: destRishikesh,
    name: 'Rishikesh Awakening',
    location: 'Rishikesh, India',
    duration: '10 Days',
    price: '₹28,000',
    desc: 'The yoga capital of the world — practice on the banks of the Ganges, explore ashrams, and find your spiritual center.',
    tag: 'Best Value',
  },
  {
    img: destSwiss,
    name: 'Alpine Meditation',
    location: 'Swiss Alps',
    duration: '5 Days',
    price: '₹72,000',
    desc: 'Meditate among snow-capped peaks with crystal clear mountain air, guided hikes, and luxurious wellness spa sessions.',
    tag: 'Premium',
  },
];

const smooth = { type: 'spring', stiffness: 60, damping: 18 };

export default function RoomsSection() {
  return (
    <section id="destinations" className="py-16 sm:py-20 lg:py-24 bg-ivory relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-sage/[0.04] rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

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
            Where We Go
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-charcoal font-bold mt-2.5">
            Popular <span className="text-primary">Destinations</span>
          </h2>
          <div className="section-divider mx-auto mt-4" />
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {destinations.map((dest, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ ...smooth, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(15,76,92,0.08)] transition-all duration-500 group border border-charcoal/3"
            >
              {/* Image Section */}
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={dest.img}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-1200 ease-[cubic-bezier(0.25,1,0.4,1)] group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                {/* Floating Tag */}
                <span className="absolute top-4 left-4 bg-white/15 backdrop-blur-md border border-white/25 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg">
                  {dest.tag}
                </span>
              </div>

              {/* Info Section */}
              <div className="p-6 lg:p-7 relative">
                {/* Overlapping Price Tag */}
                <div className="absolute -top-7 right-6 bg-accent text-white font-alt font-bold px-4 py-2.5 rounded-2xl shadow-[0_12px_24px_rgba(212,118,78,0.25)] text-lg tracking-wide">
                  {dest.price}
                </div>

                {/* Location */}
                <div className="flex items-center gap-1.5 text-accent/90 text-xs font-alt font-semibold uppercase tracking-[0.15em] mb-2">
                  <HiOutlineLocationMarker className="text-sm" />
                  {dest.location}
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-charcoal group-hover:text-primary transition-colors duration-300 mb-2.5">
                  {dest.name}
                </h3>

                {/* Description */}
                <p className="text-charcoal-light/90 text-sm leading-relaxed mb-6 line-clamp-3">
                  {dest.desc}
                </p>

                {/* Footer divider and action */}
                <div className="flex items-center justify-between pt-4 border-t border-charcoal/5">
                  <div className="flex items-center gap-1.5 text-charcoal-light/80 text-sm font-medium">
                    <HiOutlineClock className="text-primary text-base" />
                    {dest.duration}
                  </div>

                  <motion.button
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-1 text-primary hover:text-primary-light font-bold text-sm cursor-pointer transition-colors group/btn"
                  >
                    Explore Journey
                    <HiOutlineArrowRight className="text-base transition-transform group-hover/btn:translate-x-0.5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
