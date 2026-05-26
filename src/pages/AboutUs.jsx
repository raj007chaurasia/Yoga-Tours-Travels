import { motion } from 'framer-motion';
import { GiLotusFlower } from 'react-icons/gi';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';

// Assets
import aboutHero from '../assets/gallery-spa.png';
import imgExperience from '../assets/dest-bali.png';
import imgCommunity from '../assets/gallery-lobby.png';

const stats = [
  { label: 'Year Founded', value: '2026' },
  { label: 'Destinations', value: '25+' },
  { label: 'Seekers Welcomed', value: '500+' },
  { label: 'Yoga Masters', value: '15+' },
];

const values = [
  {
    icon: <GiLotusFlower />,
    title: 'Mindfulness',
    desc: 'Crafting spaces where every breath is conscious, every action is deliberate, and every step is intentional.',
  },
  {
    icon: <GiLotusFlower />,
    title: 'Expertise',
    desc: 'Led by accredited spiritual masters who have dedicated their lifetimes to classical wellness sciences.',
  },
  {
    icon: <GiLotusFlower />,
    title: 'Authenticity',
    desc: 'True holistic transformations rooted in age-old traditional practices and organic Ayurvedic living.',
  },
  {
    icon: <GiLotusFlower />,
    title: 'Exploration',
    desc: 'Journeying deep beyond geographic borders to discover the silent, sacred sanctuaries of nature.',
  },
];

export default function AboutUs() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen text-charcoal relative">
      
      {/* --- HERO: CLEAN MINIMALIST SPLIT --- */}
      <section className="max-w-7xl mx-auto px-6 pt-32 md:pt-40 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Clean High-End Typography & Brand Philosophy */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-left">
            <div className="space-y-3">
              <span className="text-accent font-alt font-bold tracking-[0.2em] text-xs uppercase block">
                The Essence of Yoga Tours
              </span>
              <h1 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight text-charcoal leading-none">
                Beyond the <br />
                <span className="text-accent italic font-light font-heading block mt-2">
                  Destination.
                </span>
              </h1>
            </div>

            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed max-w-xl font-medium">
              We design minimalist, deeply restorative journeys for the conscious traveler. Our retreats offer a seamless bridge between modern global explorers and authentic spiritual sanctuaries, focusing on pure experiences and quiet self-alignment.
            </p>
          </div>

          {/* Right: Clean Framed Photography */}
          <div className="lg:col-span-6 w-full max-w-[500px] lg:max-w-none mx-auto select-none">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-sm border border-charcoal/5"
            >
              <img
                src={aboutHero}
                alt="Sanctuary Spa Room"
                className="w-full aspect-[4/3] object-cover"
              />
            </motion.div>
          </div>

        </div>
      </section>

      {/* --- SECTION: THE PHILOSOPHY --- */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-charcoal/[0.06]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Clean Image */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-charcoal/5">
              <img 
                src={imgExperience} 
                alt="Yoga Practice Beachside" 
                className="w-full aspect-[4/3] object-cover" 
              />
            </div>
          </div>

          {/* Right Column: Clean Philosophy & Minimalist Stats */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="space-y-2">
              <span className="text-primary font-alt font-bold uppercase tracking-widest text-xs block">
                Founded March 2026
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl text-charcoal font-bold leading-tight">
                Redefining the <br />
                <span className="text-accent italic font-light font-heading">Art of Travel.</span>
              </h2>
            </div>

            <div className="space-y-4 text-charcoal-light text-sm sm:text-base leading-relaxed font-medium">
              <p>
                Yoga Tours & Travels was born from a simple realization: travel should be more than superficial sightseeing. It should be a soulful return to oneself, a journey of active recovery, and organic recharge.
              </p>
              <p>
                We have built a modern, responsive ecosystem where wellness seekers from India and across the globe can seamlessly discover curated journeys. Our platform isn't just about bookings—it's about the transformative power of quiet exploration.
              </p>
            </div>
            
            {/* Minimalist Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {stats.map((s, i) => (
                <div key={i} className=" pl-4 space-y-1">
                  <p className="text-2xl sm:text-3xl font-bold text-charcoal font-alt leading-none">
                    {s.value}
                  </p>
                  <p className="text-[10px] text-charcoal/40 uppercase tracking-wider font-bold">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* --- SECTION: CORE PILLARS --- */}
      <section className="bg-[#1A1A2E] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-xl space-y-3 mb-16">
            <span className="text-accent font-alt font-bold uppercase tracking-[0.2em] text-xs block">
              Our Sacred Foundation
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl text-white font-bold tracking-tight">
              The Pillars of <span className="text-accent italic font-light font-heading">Excellence</span>
            </h2>
            <p className="text-white/40 text-xs sm:text-sm leading-relaxed font-medium">
              Every package, every teacher, and every sacred destination is strictly vetted through our four core principles of transformative travel.
            </p>
          </div>

          {/* Clean Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={i} className="space-y-4 border-t border-white/10 pt-6">
                <div className="text-accent text-xl">
                  {v.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-white">
                  {v.title}
                </h3>
                <p className="text-white/50 text-xs sm:text-sm leading-relaxed font-medium">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION: GLOBAL NETWORK --- */}
      <section className="max-w-7xl   mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Image Column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-charcoal/5">
              <img 
                src={imgCommunity} 
                alt="Community Retreat Lobby" 
                className="w-full aspect-[4/3] lg:aspect-square object-cover" 
              />
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 order-1 lg:order-2">
            <div className="space-y-2">
              <span className="text-accent font-alt font-bold uppercase tracking-widest text-xs block">
                Inclusive Growth
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl text-charcoal font-bold leading-tight">
                A Global <span className="text-primary italic font-light font-heading">Wellness Network.</span>
              </h2>
            </div>

            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed font-medium">
              Our clean, responsive architecture and content-focused systems ensure that transformative travel is seamlessly accessible to global seekers. From the high misty Himalayas to the quiet Swiss Alps, we connect you with pure experiences that transcend boundaries.
            </p>
            
            {/* Clean Minimalist List */}
            <div className="space-y-3 pt-2">
              {[
                'Secure Bookings & Dedicated Local Concierges',
                'Vetted Retreat Masters & Gurus',
                'High Conversion & Clean SEO Infrastructure',
                'Fully Scalable Premium Modular Platforms'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span className="text-charcoal-light font-bold text-xs sm:text-sm font-alt tracking-wide">{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    

    </div>
  );
}
