import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiChevronDown } from 'react-icons/hi';
import { GiLotusFlower, GiMountaintop, GiMeditation } from 'react-icons/gi';
import { MdOutlineSelfImprovement } from 'react-icons/md';
import { Link } from 'react-router-dom';
import heroImg from '../assets/hero-yoga.png';

// Floating particles
function FloatingParticles() {
  const particles = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    size: Math.random() * 5 + 2,
    x: Math.random() * 100,
    delay: Math.random() * 6,
    duration: Math.random() * 6 + 8,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-accent/20"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            bottom: '-10px',
          }}
          animate={{
            y: [0, -1000],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}
    </div>
  );
}

// Animated cycling word
const words = ['Peace', 'Balance', 'Calm', 'Bliss'];

function CyclingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="inline-block relative">
      {words.map((word, i) => (
        <motion.span
          key={word}
          className="text-accent italic"
          initial={false}
          animate={{
            opacity: i === index ? 1 : 0,
            y: i === index ? 0 : 20,
            filter: i === index ? 'blur(0px)' : 'blur(4px)',
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            position: i === 0 ? 'relative' : 'absolute',
            left: i === 0 ? undefined : 0,
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

// Feature cards data
const heroFeatures = [
  {
    icon: <GiLotusFlower className="text-xl sm:text-2xl" />,
    title: 'Yoga Retreats',
    desc: 'Daily sessions in serene locations',
  },
  {
    icon: <GiMeditation className="text-xl sm:text-2xl" />,
    title: 'Meditation Tours',
    desc: 'Find stillness in sacred places',
  },
  {
    icon: <GiMountaintop className="text-xl sm:text-2xl" />,
    title: 'Nature Adventures',
    desc: 'Explore breathtaking landscapes',
  },
  {
    icon: <MdOutlineSelfImprovement className="text-xl sm:text-2xl" />,
    title: 'Wellness Programs',
    desc: 'Holistic healing for mind & body',
  },
];

// Smooth spring config
const smooth = { type: 'spring', stiffness: 60, damping: 20 };
const smoothFast = { type: 'spring', stiffness: 100, damping: 22 };

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background with slow zoom */}
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={heroImg}
          alt="Yoga retreat in the mountains at golden hour"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-charcoal/60 to-charcoal/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/50 via-charcoal/20 to-charcoal/30" />
      </motion.div>

      <FloatingParticles />

      {/* Main Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 w-full text-center pt-28 sm:pt-32 pb-6">
        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smooth, delay: 0.2 }}
          className="flex items-center justify-center gap-2.5 mb-5"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="text-accent/70"
          >
            <GiLotusFlower className="text-lg sm:text-xl" />
          </motion.div>
          <span className="text-accent font-alt font-medium uppercase tracking-[0.25em] text-xs sm:text-sm drop-shadow-md">
            Yoga Tours & Travels
          </span>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="text-accent/70"
          >
            <GiLotusFlower className="text-lg sm:text-xl" />
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smooth, delay: 0.4 }}
          className="font-heading text-[2.75rem] sm:text-6xl lg:text-7xl xl:text-[5.2rem] text-white font-bold leading-[1.1] mb-5 hero-heading drop-shadow-lg"
        >
          Discover <CyclingWord />{' '}
          <br className="hidden sm:block" />
          Through Travel
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smooth, delay: 0.6 }}
          className="text-white/80 text-base sm:text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-8 sm:mb-10 drop-shadow-md"
        >
          Journey to serene destinations where yoga, meditation, and nature
          blend to bring you inner peace and total rejuvenation.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smooth, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-10 sm:mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={smoothFast}
            className="w-full sm:w-auto"
          >
            <Link
              to="/packages"
              className="bg-accent hover:bg-accent-light text-white font-semibold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-base sm:text-lg shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 inline-flex items-center gap-2 w-full justify-center"
            >
              Explore Packages
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
              >
                →
              </motion.span>
            </Link>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={smoothFast}
            className="w-full sm:w-auto"
          >
            <Link
              to="/about"
              className="border border-white/25 text-white/90 hover:bg-white/8 hover:border-white/40 font-semibold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-base sm:text-lg backdrop-blur-sm w-full block text-center"
            >
              About Us
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex justify-center gap-8 sm:gap-12 md:gap-16"
        >
          {[
            { number: '500+', label: 'Happy Travelers' },
            { number: '25+', label: 'Destinations' },
            { number: '50+', label: 'Retreat Programs' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...smooth, delay: 1.3 + i * 0.12 }}
            >
              <p className="font-heading text-2xl sm:text-3xl lg:text-4xl text-accent font-bold drop-shadow-md">{stat.number}</p>
              <p className="text-white/60 text-[10px] sm:text-xs uppercase tracking-wider mt-1 font-alt drop-shadow-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Feature Cards */}
      <div className="relative z-20 w-full mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {heroFeatures.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...smooth, delay: 1.6 + i * 0.1 }}
                whileHover={{ y: -3 }}
                className="glass rounded-xl sm:rounded-2xl px-3 sm:px-4 py-3 sm:py-4 flex items-center gap-2.5 sm:gap-3 cursor-pointer group"
              >
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-accent/12 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent/20 transition-colors duration-500">
                  {feat.icon}
                </div>
                <div className="min-w-0">
                  <h4 className="text-white font-semibold text-xs sm:text-sm truncate">
                    {feat.title}
                  </h4>
                  <p className="text-white/35 text-[10px] sm:text-xs truncate hidden sm:block">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-white/30"
        >
          <HiChevronDown className="text-lg text-accent/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
