import { useState, useRef } from 'react';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import { GiLotusFlower } from 'react-icons/gi';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

export default function ContactPage() {
  const { addContactMessage, footer } = useAppContext();
  const isSubmittingRef = useRef(false);
  
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState({ show: false, message: '' });

  const showToast = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 4500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    
    const nameTrimmed = name.trim();
    const emailTrimmed = email.trim();
    const phoneTrimmed = phone.trim();
    const messageTrimmed = message.trim();

    if (!nameTrimmed || !emailTrimmed || !phoneTrimmed || !messageTrimmed) {
      setError('Please fill in all the enquiry fields.');
      return;
    }

    // Name validation: 2-120 chars, letters/spaces only (no numbers, emojis, symbols)
    if (nameTrimmed.length < 2 || nameTrimmed.length > 120) {
      setError('Name must be between 2 and 120 characters.');
      return;
    }
    if (!/^[a-zA-Z\s]+$/.test(nameTrimmed)) {
      setError('Name can only contain letters and spaces (no numbers, emojis, or symbols).');
      return;
    }

    // Email validation: strict pattern
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(emailTrimmed) || emailTrimmed.includes('..')) {
      setError('Please enter a valid email address.');
      return;
    }

    // Phone validation: 10-15 digits only
    if (!/^\d+$/.test(phoneTrimmed)) {
      setError('Phone number must contain only digits (numbers).');
      return;
    }
    if (phoneTrimmed.length < 10 || phoneTrimmed.length > 15) {
      setError('Phone number must be between 10 and 15 digits.');
      return;
    }

    // Message validation: 5-1000 chars
    if (messageTrimmed.length < 5 || messageTrimmed.length > 1000) {
      setError('Message must be between 5 and 1000 characters.');
      return;
    }
    
    setError('');
    setLoading(true);
    isSubmittingRef.current = true;
    
    try {
      // Add enquiry to global store
      await addContactMessage({
        name: nameTrimmed,
        email: emailTrimmed,
        phone: phoneTrimmed,
        message: messageTrimmed
      });

      // Reset and notify via toaster
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      showToast('Enquiry sent successfully.');
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
      isSubmittingRef.current = false;
    }
  };

  return (
    <div className="pt-36 sm:pt-44 md:pt-48 bg-[#FAF9F6] min-h-screen text-charcoal relative overflow-hidden">
      
      {/* Background Elegant Ambient Orbs */}
      <div className="absolute top-0 right-0 w-150 h-150 bg-accent/4 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/4 -left-10 w-100 h-100 bg-primary/3 rounded-full blur-[100px] pointer-events-none -z-10" />

      <section className="max-w-7xl mx-auto px-6 pb-20">
        
        {/* --- PAGE HEADER: HIGH-END MINIMALIST --- */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20 space-y-3"
        >
          <div className="flex items-center justify-center gap-2 text-accent/70">
            <GiLotusFlower className="text-lg animate-pulse" style={{ animationDuration: '3s' }} />
            <span className="font-alt font-bold tracking-[0.25em] text-[10px] sm:text-xs uppercase">
              Get In Touch
            </span>
            <GiLotusFlower className="text-lg animate-pulse" style={{ animationDuration: '3s' }} />
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight text-charcoal leading-none">
            Connect With <span className="text-accent italic font-light font-heading">Us</span>
          </h1>
          <p className="text-charcoal-light text-xs sm:text-sm leading-relaxed max-w-xl mx-auto font-medium opacity-80">
            Have questions about our spiritual retreats, boutique spa stay, or booking details? We're here to guide your transformative journey.
          </p>
        </motion.div>

        {/* --- CORE GRID: BALANCED SYMMETRY --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Form Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-4xl border border-charcoal/4 shadow-[0_10px_40px_rgba(0,0,0,0.02)] flex flex-col justify-between"
          >
            <div>
              <h2 className="font-heading text-2xl font-bold text-charcoal mb-2">
                Send us a message
              </h2>
              <p className="text-charcoal-light/60 text-xs font-medium mb-8">
                Complete the inquiry details below and a dedicated travel master will connect with you.
              </p>
              
              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-800 text-xs sm:text-sm font-semibold overflow-hidden"
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-[10px] font-bold text-charcoal/50 uppercase tracking-widest mb-2 font-alt">
                    Your Name
                  </label>
                  <input 
                    type="text" required
                    placeholder="Enter your name"
                    value={name}
                    disabled={loading}
                    minLength={2}
                    maxLength={120}
                    onChange={(e) => {
                      // Prevent digits, emojis, symbols instantly
                      const clean = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                      setName(clean);
                    }}
                    className="w-full bg-[#FAF9F6] border border-charcoal/10 rounded-xl px-4 py-3.5 focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none transition-all duration-300 font-medium placeholder-charcoal/25 text-sm disabled:opacity-60 disabled:cursor-not-allowed" 
                  />
                  <span className="text-[9px] text-charcoal/70 font-medium mt-1.5 block">Only letters and spaces allowed • 2–120 characters</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-charcoal/50 uppercase tracking-widest mb-2 font-alt">
                      Email Address
                    </label>
                    <input 
                      type="email" required
                      placeholder="Enter your email address"
                      value={email}
                      disabled={loading}
                      onChange={(e) => {
                        // Prevent spaces
                        setEmail(e.target.value.replace(/\s/g, ''));
                      }}
                      className="w-full bg-[#FAF9F6] border border-charcoal/10 rounded-xl px-4 py-3.5 focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none transition-all duration-300 font-medium placeholder-charcoal/25 text-sm disabled:opacity-60 disabled:cursor-not-allowed" 
                    />
                    <span className="text-[9px] text-charcoal/70 font-medium mt-1.5 block">Enter a valid email address</span>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-charcoal/50 uppercase tracking-widest mb-2 font-alt">
                      Phone Number
                    </label>
                    <input 
                      type="tel" required
                      placeholder="Enter your phone number"
                      value={phone}
                      disabled={loading}
                      minLength={10}
                      maxLength={15}
                      onChange={(e) => {
                        // Prevent any non-digit instantly
                        setPhone(e.target.value.replace(/\D/g, ''));
                      }}
                      className="w-full bg-[#FAF9F6] border border-charcoal/10 rounded-xl px-4 py-3.5 focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none transition-all duration-300 font-medium placeholder-charcoal/25 text-sm disabled:opacity-60 disabled:cursor-not-allowed" 
                    />
                    <span className="text-[9px] text-charcoal/70 font-medium mt-1.5 block">Only numbers allowed • 10–15 digits</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-[10px] font-bold text-charcoal/50 uppercase tracking-widest mb-2 font-alt">
                    Your Message
                  </label>
                  <textarea 
                    rows="5" required
                    placeholder="Enter your message"
                    value={message}
                    disabled={loading}
                    minLength={5}
                    maxLength={1000}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-charcoal/10 rounded-xl px-4 py-3.5 focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none transition-all duration-300 font-medium placeholder-charcoal/25 text-sm resize-none disabled:opacity-60 disabled:cursor-not-allowed"
                  ></textarea>
                  <span className="text-[9px] text-charcoal/70 font-medium mt-1.5 block">5–1000 characters • {message.trim().length}/1000</span>
                </div>
                
                <motion.button 
                  whileHover={loading ? {} : { scale: 1.01 }}
                  whileTap={loading ? {} : { scale: 0.99 }}
                  type="submit"
                  disabled={loading}
                  className={`w-full bg-linear-to-r from-accent to-accent-dark hover:from-accent-light hover:to-accent text-white font-bold text-xs uppercase tracking-widest py-4.5 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer hover:shadow-accent/20 shadow-accent/10'}`}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : 'Send Enquiry'}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Right Column: Address & Direct Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 bg-[#1A1A2E]/95 backdrop-blur-xl text-white p-8 sm:p-12 rounded-4xl shadow-xl border border-white/10 flex flex-col justify-start self-start"
          >
            <div>
              <span className="text-accent font-alt font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs block mb-1">
                Reach Us Directly
              </span>
              <h2 className="font-heading text-2xl font-bold text-white mb-8">
                Our Office
              </h2>
              
              <div className="space-y-8">
                <motion.div 
                  whileHover={{ x: 4 }}
                  className="flex gap-5 items-start group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-accent group-hover:bg-accent/15 group-hover:border-accent/30 transition-all duration-300">
                    <HiOutlineLocationMarker className="text-xl" />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] font-bold text-white/40 uppercase tracking-widest font-alt">Location</span>
                    <p className="text-white/85 text-xs sm:text-sm font-medium leading-relaxed">
                      {footer.location}
                    </p>
                  </div>
                </motion.div>
                
                <motion.div 
                  whileHover={{ x: 4 }}
                  className="flex gap-5 items-start group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-accent group-hover:bg-accent/15 group-hover:border-accent/30 transition-all duration-300">
                    <HiOutlinePhone className="text-xl" />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] font-bold text-white/40 uppercase tracking-widest font-alt">Phone Support</span>
                    <p className="text-white/85 text-xs sm:text-sm font-medium leading-relaxed">
                      {footer.phone1}
                      {footer.phone2 && <><br />{footer.phone2}</>}
                    </p>
                  </div>
                </motion.div>
                
                <motion.div 
                  whileHover={{ x: 4 }}
                  className="flex gap-5 items-start group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-accent group-hover:bg-accent/15 group-hover:border-accent/30 transition-all duration-300">
                    <HiOutlineMail className="text-xl" />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] font-bold text-white/40 uppercase tracking-widest font-alt">Email Contact</span>
                    <p className="text-white/85 text-xs sm:text-sm font-medium font-alt tracking-wide">
                      {footer.email}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* --- MAP SECTION: BOUTIQUE FRAME --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 md:mt-20 rounded-4xl overflow-hidden border border-charcoal/6 shadow-[0_12px_40px_rgba(0,0,0,0.03)] bg-white p-4 sm:p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
              <HiOutlineLocationMarker className="text-lg" />
            </div>
            <div>
              <span className="block text-[8px] font-bold uppercase tracking-[0.2em] text-accent font-alt">Interactive Sanctuary Map</span>
              <h3 className="text-sm font-bold text-charcoal tracking-wide">Find Your Way to Us</h3>
            </div>
          </div>
          
          <div className="w-full aspect-21/9 min-h-75 sm:min-h-100 rounded-2xl overflow-hidden relative shadow-inner border border-charcoal/4">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.593922883076!2d78.16912387609204!3d26.20993077707421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c67d1db0e97b%3A0xc3b7db269c5e3f4e!2sRoxy%20Talkies%20Rd%2C%20Roxy%20Pul%2C%20Lashkar%2C%20Gwalior%2C%20Madhya%20Pradesh%20474001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Yoga Tours HQ Office Location Map"
            ></iframe>
          </div>
        </motion.div>

      </section>

      {/* Floating Premium Toast Notification */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed top-6 right-6 z-50 bg-[#1A1A2E] text-white border border-white/10 px-6 py-4.5 rounded-2xl shadow-xl flex items-center gap-3.5 min-w-[320px]"
          >
            <div className="w-8 h-8 rounded-xl bg-accent/20 border border-accent/30 text-accent flex items-center justify-center shrink-0">
              <GiLotusFlower className="text-base animate-pulse" />
            </div>
            <div className="flex-1">
              <span className="block text-[9px] font-bold text-accent uppercase tracking-wider font-alt">Message Status</span>
              <p className="text-white text-xs font-semibold mt-0.5">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    
    </div>
  );
}
