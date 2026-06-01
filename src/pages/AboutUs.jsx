import { motion } from 'framer-motion';
import { GiLotusFlower } from 'react-icons/gi';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiArrowRight, HiSparkles } from 'react-icons/hi';

// Assets
import aboutHero from '../assets/gallery-spa.png';
import imgExperience from '../assets/dest-bali.png';
import imgCommunity from '../assets/gallery-lobby.png';
import founderMale from '../assets/founder_male.png';
import founderFemale from '../assets/founder_female.png';

const smoothTransition = { type: 'spring', stiffness: 80, damping: 20 };

const stats = [
  { label: 'Year Founded', value: '2026', suffix: '' },
  { label: 'Destinations', value: '25', suffix: '+' },
  { label: 'Seekers Welcomed', value: '500', suffix: '+' },
  { label: 'Yoga Masters', value: '15', suffix: '+' },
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
    <div className="bg-[#FAF9F6] min-h-screen text-[#1A1A1A] relative overflow-hidden font-sans select-none">
      
      {/* Premium Texture Noise Overlay (Highly Visible & Organic) */}
      <div className="noise-overlay absolute inset-0 opacity-[0.045] pointer-events-none z-50 mix-blend-overlay" />

      {/* Background Serene Luxury Orbs (Highly visible elegant gradient glows) */}
      <div className="absolute top-[-5%] right-[-5%] w-[600px] h-[600px] bg-gradient-to-tr from-accent/25 to-primary/10 rounded-full blur-[140px] pointer-events-none -z-10 animate-breathe" />
      <div className="absolute top-[35%] left-[-10%] w-[700px] h-[700px] bg-gradient-to-br from-primary/15 to-accent/5 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[600px] h-[600px] bg-gradient-to-bl from-accent/20 to-primary/15 rounded-full blur-[130px] pointer-events-none -z-10 animate-breathe" />

      {/* --- HERO SECTION: EDITORIAL SPLIT --- */}
      <section className="max-w-7xl mx-auto px-6 pt-36 md:pt-48 pb-24 relative z-10">
        
        {/* Floating Luxurious Background Text */}
        <div className="absolute top-12 left-6 text-[12vw] font-heading font-extrabold text-charcoal/[0.02] tracking-[0.2em] pointer-events-none select-none uppercase leading-none">
          Sanctuary
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Ultra-Premium Typography */}
          <div className="lg:col-span-7 space-y-8 text-left relative z-10">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2"
            >
              <HiSparkles className="text-accent text-sm animate-pulse" />
              <span className="text-accent font-alt font-bold tracking-[0.3em] text-[10px] sm:text-xs uppercase">
                Est. 2026 • Sacred Sanctuaries
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-5xl sm:text-7xl font-bold tracking-tight text-charcoal leading-[0.95]"
            >
              Beyond the path. <br />
              <span className="text-accent italic font-light font-heading block mt-3">
                Discover the Self.
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-20 h-[3px] bg-accent"
            />

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-charcoal-light/90 text-base sm:text-lg leading-relaxed max-w-xl font-medium font-alt tracking-wide"
            >
              We curate minimalist, deeply transformative journeys for the conscious global traveler. Our retreats offer a seamless, luxurious bridge between modern explorers and remote spiritual sanctuaries, focusing on silent self-alignment, active restoration, and pure wilderness discovery.
            </motion.p>

            {/* Micro-Interaction CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-2"
            >
              <button 
                onClick={() => {
                  document.getElementById('philosophy-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-charcoal hover:text-accent transition-colors duration-300 cursor-pointer"
              >
                Explore Our Philosophy 
                <HiArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Premium Framed Picture Frame */}
          <div className="lg:col-span-5 w-full max-w-[480px] lg:max-w-none mx-auto relative select-none">
            {/* Elegant Double-Border Frame */}
            <div className="absolute -inset-4 border border-accent/25 rounded-[2.5rem] pointer-events-none -z-10" />
            <div className="absolute -inset-2 border border-charcoal/5 rounded-[2.2rem] pointer-events-none -z-10" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.96, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(212,118,78,0.09)] border border-charcoal/10 relative group"
            >
              <img
                src={aboutHero}
                alt="Sanctuary Spa Room"
                className="w-full aspect-[4/5] object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          </div>

        </div>
      </section>

      {/* --- SECTION: THE PHILOSOPHY --- */}
      <section id="philosophy-section" className="max-w-7xl mx-auto px-6 py-28 border-t border-charcoal/[0.08] relative z-10">
        
        {/* Floating Background Text */}
        <div className="absolute bottom-12 right-6 text-[10vw] font-heading font-extrabold text-charcoal/[0.015] tracking-[0.25em] pointer-events-none select-none uppercase leading-none">
          Holism
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Clean editorial Picture */}
          <div className="lg:col-span-5 order-2 lg:order-1 relative max-w-[450px] lg:max-w-none mx-auto w-full">
            <div className="absolute -inset-4 border border-charcoal/[0.08] rounded-3xl pointer-events-none -z-10" />
            <div className="absolute -inset-2 border border-accent/20 rounded-3xl pointer-events-none -z-10" />
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-xl border border-charcoal/10"
            >
              <img 
                src={imgExperience} 
                alt="Yoga Practice Beachside" 
                className="w-full aspect-[3/4] object-cover hover:scale-103 transition-transform duration-750" 
              />
            </motion.div>
          </div>

          {/* Right Column: Premium Philosophy Details */}
          <div className="lg:col-span-7 space-y-10 order-1 lg:order-2 text-left">
            <div className="space-y-4">
              <span className="text-primary font-alt font-bold uppercase tracking-[0.25em] text-xs block">
                Deep Holism Since 2026
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl text-charcoal font-bold leading-[1.05]">
                Redefining the <br />
                <span className="text-accent italic font-light font-heading">Art of Soulful Travel.</span>
              </h2>
              <div className="w-16 h-[2px] bg-accent" />
            </div>

            <div className="space-y-6 text-charcoal-light/90 text-sm sm:text-base leading-relaxed font-medium tracking-wide font-alt max-w-2xl">
              <p>
                Yoga Tours & Travels was conceived from a clear, singular realization: travel should be more than superficial sightseeing. It should be a profound returning to the inner sanctuary, a structured process of cellular recovery, and quiet digital detox.
              </p>
              <p>
                We have crafted a bespoke, responsive digital registry where global wellness seekers can discover heavily vetted spiritual masters, masterclasses, and sacred retreats. Every destination, every meal, and every itinerary is hand-sculpted.
              </p>
            </div>
            
            {/* Elegant Serif Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-charcoal/[0.08]">
              {stats.map((s, i) => (
                <div key={i} className="space-y-2 group">
                  <p className="text-3xl sm:text-4xl font-extrabold text-charcoal font-heading leading-none flex items-baseline transition-transform duration-300 group-hover:translate-y-[-2px]">
                    {s.value}
                    <span className="text-accent text-xl font-bold ml-0.5">{s.suffix}</span>
                  </p>
                  <p className="text-[10px] text-charcoal/40 uppercase tracking-widest font-bold font-alt leading-tight">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* --- SECTION: CORE PILLARS (RICH midnight DARK STYLING WITH GOLDEN GLOWS) --- */}
      <section className="bg-gradient-to-b from-[#0D0D15] to-[#07070B] text-white py-32 relative overflow-hidden">
        {/* Glowing Accents inside dark section */}
        <div className="absolute top-[-20%] left-[-20%] w-[600px] h-[600px] bg-accent/15 rounded-full blur-[150px] pointer-events-none animate-breathe" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-2xl space-y-4 mb-20 text-left">
            <span className="text-accent font-alt font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs block">
              Our Sacred Foundation
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl text-white font-bold tracking-tight leading-none">
              The Pillars of <span className="text-accent italic font-light font-heading">Excellence.</span>
            </h2>
            <p className="text-white/40 text-xs sm:text-sm leading-relaxed max-w-lg font-medium font-alt tracking-wide">
              Every curated escape, every lineage master, and every sacred temple retreat is meticulously vetted through our four core pillars of conscious travel.
            </p>
          </div>

          {/* Clean Values Grid with micro-interactions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {values.map((v, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="space-y-6 border-t border-white/10 pt-8 group cursor-pointer hover:border-accent/50 transition-colors duration-500"
              >
                <div className="text-accent text-3xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 ease-out origin-left">
                  {v.icon}
                </div>
                <h3 className="font-heading text-xl font-bold text-white group-hover:text-accent transition-colors duration-300">
                  {v.title}
                </h3>
                <p className="text-white/45 text-xs sm:text-sm leading-relaxed font-medium font-alt tracking-wide transition-colors duration-300 group-hover:text-white/70">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION: MEET THE FOUNDERS (HIGH-END 10-LAKH LUXURY EDITION) --- */}
      <section className="bg-gradient-to-b from-[#FAF9F6] to-[#F3F1EC] py-32 relative overflow-hidden border-y border-charcoal/[0.06]">
        
        {/* Soft Background Accent Orb (highly visible) */}
        <div className="absolute top-[20%] right-[-5%] w-[500px] h-[500px] bg-accent/8 rounded-full blur-[130px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-[10%] left-[-5%] w-[450px] h-[450px] bg-primary/6 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-20">
            <span className="text-accent font-alt font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs block mb-2">
              The Visionaries
            </span>
            <h2 className="font-heading text-4xl sm:text-6xl text-charcoal font-bold tracking-tight leading-none">
              Meet Our <span className="text-accent italic font-light font-heading">Founders</span>
            </h2>
            <div className="w-20 h-[3px] bg-accent mx-auto mt-4 mb-4" />
            <p className="text-charcoal-light/80 text-xs sm:text-sm leading-relaxed font-medium font-alt tracking-wide">
              Driven by a shared calling to build a premium bridge between authentic ancient lineage sciences and modern conscious global travelers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
            
            {/* Founder 1: Male (Boutique Gold Double-Framer Card) */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group flex flex-col md:flex-row items-start gap-10 bg-gradient-to-br from-[#FCFBF9] to-[#F6F3EC] border border-accent/15 rounded-[2.5rem] p-10 lg:p-12 transition-all duration-500 shadow-[0_20px_50px_rgba(212,118,78,0.04)] hover:shadow-[0_30px_70px_rgba(212,118,78,0.12)] hover:border-accent/40 relative overflow-hidden"
            >
              {/* Corner Notched Gold Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent/40" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent/40" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent/40" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent/40" />

              {/* Floating Quote Badge */}
              <div className="absolute top-4 right-4 text-accent/10 text-7xl font-heading pointer-events-none select-none">
                “
              </div>

              <div className="w-48 h-64 rounded-3xl overflow-hidden shrink-0 border border-accent/20 shadow-lg relative z-10 mx-auto md:mx-0">
                <img 
                  src={founderMale} 
                  alt="Aarav Sharma - Co-Founder" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="space-y-4 text-left relative z-10 flex-1">
                <div className="space-y-2">
                  <h3 className="font-heading text-3xl font-extrabold text-charcoal tracking-tight">Aarav Sharma</h3>
                  <span className="inline-flex items-center px-3 py-1 bg-accent/10 border border-accent/10 rounded-full text-accent font-alt font-bold text-[9px] uppercase tracking-[0.18em]">
                    Co-Founder & Spiritual Guide
                  </span>
                </div>
                <p className="text-charcoal-light/95 text-sm sm:text-base leading-relaxed font-medium font-alt tracking-wide">
                  A former yogic monk who spent a decade in the foothills of Rishikesh, Aarav brings the deep, uncompromising lineage of classical meditation, Sanskrit roots, and Vedic philosophies to our journeys.
                </p>
                <div className="pt-4 border-t border-accent/15 flex items-start gap-2">
                  <span className="text-accent text-xl leading-none font-heading">“</span>
                  <span className="text-accent font-heading italic text-sm sm:text-base tracking-wide font-medium leading-relaxed">
                    In silence, we discover ourselves.
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Founder 2: Female (Boutique Gold Double-Framer Card) */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="group flex flex-col md:flex-row items-start gap-10 bg-gradient-to-br from-[#FCFBF9] to-[#F6F3EC] border border-accent/15 rounded-[2.5rem] p-10 lg:p-12 transition-all duration-500 shadow-[0_20px_50px_rgba(212,118,78,0.04)] hover:shadow-[0_30px_70px_rgba(212,118,78,0.12)] hover:border-accent/40 relative overflow-hidden"
            >
              {/* Corner Notched Gold Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent/40" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent/40" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent/40" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent/40" />

              {/* Floating Quote Badge */}
              <div className="absolute top-4 right-4 text-accent/10 text-7xl font-heading pointer-events-none select-none">
                “
              </div>

              <div className="w-48 h-64 rounded-3xl overflow-hidden shrink-0 border border-accent/20 shadow-lg relative z-10 mx-auto md:mx-0">
                <img 
                  src={founderFemale} 
                  alt="Meera Krishnan - Co-Founder" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="space-y-4 text-left relative z-10 flex-1">
                <div className="space-y-2">
                  <h3 className="font-heading text-3xl font-extrabold text-charcoal tracking-tight">Meera Krishnan</h3>
                  <span className="inline-flex items-center px-3 py-1 bg-accent/10 border border-accent/10 rounded-full text-accent font-alt font-bold text-[9px] uppercase tracking-[0.18em]">
                    Co-Founder & Managing Director
                  </span>
                </div>
                <p className="text-charcoal-light/95 text-sm sm:text-base leading-relaxed font-medium font-alt tracking-wide">
                  With over 12 years of experience leading boutique travel operations across South-East Asia, Meera shapes our retreat systems to offer flawless luxury comfort, absolute travel safety, and modern organic living.
                </p>
                <div className="pt-4 border-t border-accent/15 flex items-start gap-2">
                  <span className="text-accent text-xl leading-none font-heading">“</span>
                  <span className="text-accent font-heading italic text-sm sm:text-base tracking-wide font-medium leading-relaxed">
                    Conscious travel is a cellular recharge.
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION: GLOBAL NETWORK --- */}
      <section className="max-w-7xl mx-auto px-6 py-28 border-t border-charcoal/[0.08] relative z-10">
        
        {/* Floating Background Text */}
        <div className="absolute top-12 left-6 text-[10vw] font-heading font-extrabold text-charcoal/[0.015] tracking-[0.25em] pointer-events-none select-none uppercase leading-none">
          Escape
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Image Column */}
          <div className="lg:col-span-5 order-2 lg:order-1 relative max-w-[450px] lg:max-w-none mx-auto w-full">
            <div className="absolute -inset-4 border border-accent/20 rounded-3xl pointer-events-none -z-10" />
            <div className="absolute -inset-2 border border-charcoal/10 rounded-3xl pointer-events-none -z-10" />
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-xl border border-charcoal/10"
            >
              <img 
                src={imgCommunity} 
                alt="Community Retreat Lobby" 
                className="w-full aspect-[4/5] object-cover hover:scale-103 transition-transform duration-750" 
              />
            </motion.div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7 space-y-10 order-1 lg:order-2 text-left">
            <div className="space-y-4">
              <span className="text-accent font-alt font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs block">
                Conscious Global Connection
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl text-charcoal font-bold leading-[1.05]">
                A Harmonious <span className="text-primary italic font-light font-heading">Wellness Network.</span>
              </h2>
              <div className="w-16 h-[2px] bg-accent" />
            </div>

            <p className="text-charcoal-light/95 text-base sm:text-lg leading-relaxed font-medium font-alt tracking-wide max-w-2xl">
              Our clean, modern responsive architecture and content-centered systems ensure that transformative travel experiences are beautifully, instantly discoverable. From the high snowy ranges of the Himalayas to the silent valleys of Switzerland, we connect you with pure lineages that transcend coordinates.
            </p>
            
            {/* Elegant Minimalist Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-6 border-t border-charcoal/[0.08]">
              {[
                'Secure Bookings & Dedicated Local Concierges',
                'Fully Certified Retreat Masters & Gurus',
                'Elite Organic Living & Farm-to-Table Nutrition',
                'Exclusive Private Sanctuaries & Sacred Trails'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-2 h-2 rounded-full bg-accent shrink-0 transition-transform duration-300 group-hover:scale-130" />
                  <span className="text-charcoal-light font-bold text-xs sm:text-sm font-alt tracking-wide group-hover:text-accent transition-colors duration-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
