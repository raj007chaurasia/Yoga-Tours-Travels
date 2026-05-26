import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiOutlineArrowLeft, HiOutlineShieldCheck, HiOutlineDocumentText } from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';
import CTASection from '../components/CTASection';

const smooth = { type: 'spring', stiffness: 90, damping: 20 };

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen text-charcoal relative overflow-hidden">
      
      {/* Background Elegant Ambient Orbs */}
      <div className="absolute top-0 right-0 w-150 h-150 bg-accent/3 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 -left-10 w-100 h-100 bg-primary/2 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* --- FLOATING BACK BUTTON --- */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-32 sm:pt-36">
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-sm text-charcoal-light hover:text-accent font-semibold transition-colors duration-300 group"
        >
          <span className="w-8 h-8 rounded-full bg-white border border-charcoal/10 flex items-center justify-center shadow-sm group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300">
            <HiOutlineArrowLeft />
          </span>
          Back to Home
        </Link>
      </div>

      {/* --- HEADER --- */}
      <section className="max-w-4xl mx-auto px-6 pt-10 pb-12 sm:pb-16 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-4 py-1.5 rounded-full bg-primary/8 text-primary font-alt font-bold uppercase tracking-wider text-xs inline-block mb-5"
        >
          Trust & Safety
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-6 tracking-tight"
        >
          Privacy <span className="text-accent italic font-light font-heading">Policy</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-charcoal-light text-sm sm:text-base max-w-xl mx-auto border-t border-charcoal/10 pt-4"
        >
          Last Updated: May 22, 2026. Your privacy and trust are sacred to our retreat experience.
        </motion.p>
      </section>

      {/* --- POLICY CONTENT AREA --- */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-8 sm:p-12 md:p-16 rounded-4xl border border-charcoal/4 shadow-[0_10px_40px_rgba(0,0,0,0.02)] space-y-10"
        >
          {/* Card Icon Header */}
          <div className="flex items-center gap-4 border-b border-charcoal/5 pb-6">
            <div className="w-12 h-12 rounded-2xl bg-primary/8 flex items-center justify-center text-primary text-2xl shrink-0">
              <HiOutlineShieldCheck />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-charcoal">YOGA Tours Privacy Safeguard</h3>
              <p className="text-xs text-charcoal-light font-medium">Protecting your information as you discover your soul path.</p>
            </div>
          </div>

          {/* Section 1 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              1. Information We Collect
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              When you register for a boutique spiritual yoga tour, seek spa stay reservations, or fill our health declaration forms, we gather necessary credentials:
            </p>
            <ul className="flex flex-col gap-3 pl-2">
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span><strong>Personal Details:</strong> Full name, biological age, gender, contact number, and email address.</span>
              </li>
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span><strong>Spiritual & Physical Wellness declarations:</strong> Previous yoga experiences, health parameters, dietary restrictions, and physical allergies.</span>
              </li>
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span><strong>Travel Credentials:</strong> Passport copies, flight tickets, visa permits, and insurance papers (mandatory for Himalayan/Bali international tours).</span>
              </li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              2. How We Utilize Your Data
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              We process your details exclusively to curate a premium and safe holistic travel experience:
            </p>
            <ul className="flex flex-col gap-3 pl-2">
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span>To custom design spiritual tour itineraries and allocate qualified ayurvedic therapists.</span>
              </li>
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span>To secure premium retreat resort rooms, local flights, and park permission slips.</span>
              </li>
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span>To alert local medical emergency rescue systems in remote hill treks if required.</span>
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              3. Data Security & Storage
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              Your data is stored in end-to-end encrypted local and cloud databases. We utilize standard SSL encryption during booking transactions and enforce physical and electronic access blockades. Yoga Tours will never trade, lease, or distribute your private credentials to third-party direct marketers.
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              4. Cookies and Analytical Tools
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              We implement minimal, lightweight cookies to track website page speeds, visual layout performances, and user flow metrics. Cookies can be disabled through your primary browser settings at any point.
            </p>
          </div>

          {/* Section 5 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              5. Your Holistic Legal Rights
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              You maintain full legal ownership of your data. You have the right to request a copy of your stored records, demand updates to outdated credentials, or request complete removal of your profile from our yoga retreat databases (subject to standard regulatory audit requirements).
            </p>
          </div>

          {/* Section 6 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              6. Contact Support
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              For any questions regarding security protocols, cookies, or data erasure, feel free to connect with our administrative desk:
            </p>
            <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-charcoal/5 text-sm space-y-1">
              <p><strong>Email:</strong> privacy@adryter.com</p>
              <p><strong>Hotline:</strong> +91 77385 38548</p>
              <p><strong>HQ:</strong> Lashkar, Gwalior (M.P.), India</p>
            </div>
          </div>

        </motion.div>
      </section>

    </div>
  );
}
