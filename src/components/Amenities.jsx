import { motion } from 'framer-motion';
import {
  GiLotusFlower,
  GiMeditation,
  GiMountainRoad,
  GiPlantRoots,
  GiSoundWaves,
  GiFruitBowl,
} from 'react-icons/gi';

const activities = [
  {
    icon: <GiLotusFlower />,
    title: 'Yoga Sessions',
    desc: 'Sunrise & sunset yoga with certified masters in nature.',
    
  },
  {
    icon: <GiMeditation />,
    title: 'Meditation Retreats',
    desc: 'Guided mindfulness in serene sacred environments.',
   
  },
  {
    icon: <GiMountainRoad />,
    title: 'Nature Hikes',
    desc: 'Trek through lush forests, valleys & mountain trails.',
   
  },
  {
    icon: <GiPlantRoots />,
    title: 'Spa & Ayurveda',
    desc: 'Traditional healing therapies to restore body & soul.',
    
  },
  {
    icon: <GiSoundWaves />,
    title: 'Sound Healing',
    desc: 'Tibetan bowls, gongs & frequency therapy sessions.',
    
  },
  {
    icon: <GiFruitBowl />,
    title: 'Organic Dining',
    desc: 'Farm-to-table sattvic meals for nourishment & energy.',
    
  },
];

const smooth = { type: 'spring', stiffness: 50, damping: 16 };

export default function Amenities() {
  return (
    <section id="activities" className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      {/* Full dark background */}
      <div className="absolute inset-0 bg-charcoal" />
      {/* Subtle gradient blobs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/8 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header — centered */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...smooth }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center gap-2 text-accent font-alt font-medium uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">
            <span className="w-6 h-px bg-accent/50" />
            What We Offer
            <span className="w-6 h-px bg-accent/50" />
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-white font-bold mt-1">
            Wellness Activities
          </h2>
          <p className="text-white/40 text-sm sm:text-base max-w-lg mx-auto mt-4 leading-relaxed">
            Heal, restore, and rejuvenate — every activity is designed to bring you closer to inner peace.
          </p>
        </motion.div>

        {/* Activity Grid — 3x2 on desktop, 2x3 on tablet, 1-col on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {activities.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ ...smooth, delay: i * 0.06 }}
              whileHover={{ y: -5 }}
              className="group relative rounded-2xl sm:rounded-3xl border border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.06] p-5 sm:p-6 transition-all duration-500 cursor-pointer overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 rounded-3xl pointer-events-none" />

              <div className="relative z-10 flex items-start gap-4 sm:gap-5">
                {/* Icon container */}
                <div className="shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/[0.05] border border-white/[0.06] flex items-center justify-center text-2xl sm:text-3xl text-accent/80 group-hover:text-accent group-hover:bg-accent/10 group-hover:border-accent/20 transition-all duration-500">
                  {a.icon}
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <h3 className="font-heading text-base sm:text-lg font-semibold text-white group-hover:text-accent transition-colors duration-500">
                      {a.title}
                    </h3>
                    
                  </div>
                  <p className="text-white/35 group-hover:text-white/55 text-xs sm:text-sm leading-relaxed transition-colors duration-500">
                    {a.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...smooth, delay: 0.3 }}
          className="text-center mt-10 sm:mt-14"
        >
          <p className="text-white/30 text-xs sm:text-sm mb-4">
            All activities included in your tour package — no hidden charges
          </p>
          <motion.a
            href="#packages"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 border border-white/15 text-white/80 hover:text-white hover:border-accent/40 hover:bg-accent/5 font-medium px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-sm transition-all duration-500"
          >
            View All Packages
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
