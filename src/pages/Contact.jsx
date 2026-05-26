import { useState } from 'react';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import { GiLotusFlower } from 'react-icons/gi';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

export default function ContactPage() {
  const { addContactMessage, footer } = useAppContext();
  
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError('Please fill in all the enquiry fields.');
      return;
    }
    
    // Add enquiry to global store
    addContactMessage({
      name,
      email,
      phone,
      message
    });

    // Reset and notify
    setError('');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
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
                {submitted && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs sm:text-sm font-semibold flex items-center gap-2 overflow-hidden"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
                    Thank you! Your enquiry has been received successfully and logged in our admin inbox.
                  </motion.div>
                )}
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
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-charcoal/10 rounded-xl px-4 py-3.5 focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none transition-all duration-300 font-medium placeholder-charcoal/25 text-sm" 
                  />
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
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#FAF9F6] border border-charcoal/10 rounded-xl px-4 py-3.5 focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none transition-all duration-300 font-medium placeholder-charcoal/25 text-sm" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-charcoal/50 uppercase tracking-widest mb-2 font-alt">
                      Phone Number
                    </label>
                    <input 
                      type="tel" required
                      placeholder="Enter your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#FAF9F6] border border-charcoal/10 rounded-xl px-4 py-3.5 focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none transition-all duration-300 font-medium placeholder-charcoal/25 text-sm" 
                    />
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
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-charcoal/10 rounded-xl px-4 py-3.5 focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none transition-all duration-300 font-medium placeholder-charcoal/25 text-sm resize-none"
                  ></textarea>
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="w-full bg-linear-to-r from-accent to-accent-dark hover:from-accent-light hover:to-accent text-white font-bold text-xs uppercase tracking-widest py-4.5 rounded-xl shadow-lg shadow-accent/10 hover:shadow-accent/20 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
                >
                  Send Enquiry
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
    
    </div>
  );
}
