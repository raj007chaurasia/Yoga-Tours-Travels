import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiOutlineArrowLeft, HiOutlineDocumentText, HiOutlineScale } from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';
import CTASection from '../components/CTASection';

const smooth = { type: 'spring', stiffness: 90, damping: 20 };

export default function TermsConditions() {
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
          Legal Terms
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-6 tracking-tight"
        >
          Terms & <span className="text-accent italic font-light font-heading">Conditions</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-charcoal-light text-sm sm:text-base max-w-xl mx-auto border-t border-charcoal/10 pt-4"
        >
          Last Updated: May 22, 2026. Please read this booking agreement carefully before commencing your travel journey.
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
              <HiOutlineScale />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-charcoal">Travel Agreement Rules</h3>
              <p className="text-xs text-charcoal-light font-medium">Clear boundaries for a harmonious and secure spiritual retreat experience.</p>
            </div>
          </div>

          {/* Section 1 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              1. Scope & Binding Agreement
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              By accessing, browsing, or reserving a premium yoga retreat itinerary, spa package, or tour booking through <strong>YOGA Tours & Travels</strong>, you acknowledge that you have read, understood, and consented to these Terms & Conditions. If you do not agree with any part, please refrain from using our travel services.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              2. Booking Registrations & Deposit Milestones
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              To guarantee your spot on our limited-capacity boutique Himalayan or wellness retreat tours, you must comply with the following parameters:
            </p>
            <ul className="flex flex-col gap-3 pl-2">
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span><strong>Advance Deposit:</strong> A non-refundable registration deposit of 30% of the package cost is required to generate booking codes.</span>
              </li>
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span><strong>Final Installment:</strong> The complete remaining 70% payment must clear our banks at least 15 days prior to the schedule departure date.</span>
              </li>
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span><strong>Documentation:</strong> Valid passports (at least 6 months validity) are mandatory for international seekers.</span>
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              3. Physical Fitness & Medical Declaration
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              Our travel packages include active nature treks, high-altitude yoga sessions, and physical workouts. Seekers are solely responsible for verifying their physical suitability. You must disclose all chronic illnesses, allergies, and cardiovascular anomalies in our declaration forms. You agree to waive personal injury liability claims against YOGA Tours, its instructors, and partnering local resorts.
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              4. Itinerary alterations & Force Majeure
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              Holistic mountain tours are prone to sudden atmospheric variations. We reserve the right to alter yoga sites, accommodation resorts, or travel sequences due to extreme weather, landslides, flight cancellations, or governmental restrictions (Force Majeure). No cash compensations will be generated for safety alterations.
            </p>
          </div>

          {/* Section 5 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              5. Ashram Code of Conduct & Substance Policy
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              To preserve the visual serenity and spiritual purity of our retreat centers, all travelers must adhere to our behavioral standards:
            </p>
            <ul className="flex flex-col gap-3 pl-2">
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span>Zero tolerance for illegal drugs, alcohol, or synthetic stimulants. Violation results in instant trip termination.</span>
              </li>
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span>Respect local cultures, silence protocols, organic diets, and community ashram boundaries.</span>
              </li>
            </ul>
          </div>

          {/* Section 6 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              6. Dispute Resolutions & Jurisdiction
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              This agreement, and all operational matters relating to the booking services, are governed exclusively by the laws of Madhya Pradesh, India. Any legal actions or formal consumer complaints shall fall solely under the territorial jurisdiction of the courts of <strong>Gwalior (M.P.), India</strong>.
            </p>
          </div>

        </motion.div>
      </section>

   
    </div>
  );
}
