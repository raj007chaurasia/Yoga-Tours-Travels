import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiOutlineArrowLeft, HiOutlineCash, HiOutlineCheckCircle } from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';
import CTASection from '../components/CTASection';

const smooth = { type: 'spring', stiffness: 90, damping: 20 };

export default function RefundPolicy() {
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
          Financial Safety
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-6 tracking-tight"
        >
          Refund & <span className="text-accent italic font-light font-heading">Cancellations</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-charcoal-light text-sm sm:text-base max-w-xl mx-auto border-t border-charcoal/10 pt-4"
        >
          Last Updated: May 22, 2026. Fair parameters designed with spiritual harmony and transparency.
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
              <HiOutlineCash />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-charcoal">Refund Parameters</h3>
              <p className="text-xs text-charcoal-light font-medium">Straightforward rules that balance local partner commitments with travel modifications.</p>
            </div>
          </div>

          {/* Section 1 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              1. Return Policy Philosophy
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              At <strong>YOGA Tours & Travels</strong>, we plan our spiritual and wellness treks months in advance. Payments are securely locked to partner hotels, forest permission slips, local transport charter, and guest yoga acharyas immediately upon deposit. Therefore, cancellations reflect actual material commitments made on your behalf.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              2. Cancellation Timeline & Refund Tiers
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed font-semibold">
              If a traveler wishes to cancel their booking, the refund structure operates under standard chronological windows:
            </p>
            
            {/* Elegant Responsive Table */}
            <div className="overflow-hidden border border-charcoal/10 rounded-2xl bg-[#FAF9F6] my-6">
              <div className="grid grid-cols-2 bg-charcoal text-white font-alt text-xs font-bold uppercase tracking-wider py-4 px-6 text-center">
                <div>Cancellation Notice Window</div>
                <div>Permissible Refund Percentage</div>
              </div>
              <div className="divide-y divide-charcoal/10 text-center text-sm font-medium text-charcoal-light">
                <div className="grid grid-cols-2 py-4 px-6">
                  <div>30 Days or More prior to trip</div>
                  <div className="text-primary font-bold">100% Refund (minus 30% Booking Deposit)</div>
                </div>
                <div className="grid grid-cols-2 py-4 px-6">
                  <div>15 to 30 Days prior to trip</div>
                  <div className="text-accent font-bold">50% Refund (minus 30% Booking Deposit)</div>
                </div>
                <div className="grid grid-cols-2 py-4 px-6">
                  <div>Less than 15 Days prior to trip</div>
                  <div className="text-red-500 font-bold">0% Refund (No cash return)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              3. Late Arrival & "No-Show" Protocols
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              If a participant fails to reach the designated assembly point at the departure time, or decides to depart the retreat tour early, no partial refunds, transport compensations, or room swaps will be provided. Unused yoga classes, therapy sessions, or meals are completely non-refundable.
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              4. Trip Cancellation by YOGA Tours
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              If YOGA Tours cancels a trip prior to departure due to governmental blocks or administrative reasons (excluding weather issues), seekers will receive:
            </p>
            <ul className="flex flex-col gap-3 pl-2">
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span>A complete 100% bank refund of all funds received.</span>
              </li>
              <li className="flex gap-3 text-charcoal-light text-sm sm:text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span>Or, an exchangeable Travel credit coupon valid for 18 months for any future retreat destination.</span>
              </li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              5. Processing Timelines
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              Approved refunds will be processed back to the original payment source (credit card, bank account, or digital wallet) within **7 to 10 working days** from the date of formal cancellation approval. Processing delays from intermediate banking gateways are beyond our administrative control.
            </p>
          </div>

          {/* Section 6 */}
          <div className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-charcoal flex items-center gap-2">
              <GiLotus className="text-accent text-lg shrink-0" />
              6. Cancellation Submission Method
            </h2>
            <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
              All formal cancellation requests must be raised in writing. Email your request with your Booking ID and payment receipt details to:
            </p>
            <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-charcoal/5 text-sm space-y-1">
              <p><strong>Email:</strong> refunds@adryter.com</p>
              <p><strong>Support Ticket Helpline:</strong> +91 77385 38548</p>
            </div>
          </div>

        </motion.div>
      </section>

      
    </div>
  );
}
