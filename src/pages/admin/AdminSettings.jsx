import { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../../context/AppContext';
import { 
  HiOutlineCog, 
  HiOutlineGlobe, 
  HiOutlinePhone, 
  HiOutlineMail, 
  HiOutlineLocationMarker, 
  HiOutlineLockClosed, 
  HiOutlineUpload, 
  HiOutlineCheckCircle, 
  HiOutlineExclamation, 
  HiOutlineSparkles,
  HiOutlineUser,
  HiOutlineEye,
  HiOutlineEyeOff
} from 'react-icons/hi';
import { 
  FaFacebookF, 
  FaInstagram, 
  FaTwitter, 
  FaYoutube 
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminSettings() {
  const {
    settings,
    settingsLoading,
    saveSettings,
    changeAdminPassword,
    resolveImage
  } = useAppContext();

  // Active Tab: 'brand' | 'contact' | 'social' | 'security'
  const [activeTab, setActiveTab] = useState('brand');

  // Form State
  const [brandForm, setBrandForm] = useState({
    brandName: '',
    tagline: '',
    copyright: '',
    logoFile: null
  });

  const [contactForm, setContactForm] = useState({
    email: '',
    phone1: '',
    phone2: '',
    location: ''
  });

  const [socialForm, setSocialForm] = useState({
    facebook: '',
    instagram: '',
    twitter: '',
    youtube: ''
  });

  const [securityForm, setSecurityForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Password visibility states
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Local UI States
  const [logoPreview, setLogoPreview] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);
  const fileInputRef = useRef(null);

  // Sync settings context to local forms
  useEffect(() => {
    if (settings) {
      setBrandForm({
        brandName: settings.brandName || '',
        tagline: settings.tagline || '',
        copyright: settings.copyright || '',
        logoFile: null
      });
      setContactForm({
        email: settings.email || '',
        phone1: settings.phone1 || '',
        phone2: settings.phone2 || '',
        location: settings.location || ''
      });
      setSocialForm({
        facebook: settings.facebook || '',
        instagram: settings.instagram || '',
        twitter: settings.twitter || '',
        youtube: settings.youtube || ''
      });
      if (settings.logo) {
        setLogoPreview(resolveImage(settings.logo));
      } else {
        setLogoPreview(null);
      }
    }
  }, [settings]);

  // Alert/Toast trigger helper
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 4000);
  };

  // Handle Logo Upload Change
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Type checking
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      showToast('Invalid file format. Please upload PNG, JPG, WEBP, or SVG logo.', 'error');
      return;
    }

    // Size check (2MB)
    if (file.size > 2 * 1024 * 1024) {
      showToast('Logo file size must be less than 2MB.', 'error');
      return;
    }

    setBrandForm(prev => ({ ...prev, logoFile: file }));
    setLogoPreview(URL.createObjectURL(file));
    showToast('New logo loaded. Save changes to commit.', 'info');
  };

  // Submit Brand & Aesthetics Settings
  const handleBrandSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setIsSubmitting(true);
    try {
      const payload = {
        ...settings,
        ...brandForm,
        // Make sure to preserve other forms info as backend saves the whole settings row
        ...contactForm,
        ...socialForm
      };
      await saveSettings(payload);
      showToast('Brand settings saved successfully!', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to save settings.', 'error');
    } finally {
      setIsSubmitting(false);
      isSubmittingRef.current = false;
    }
  };

  // Submit Contact & Address Settings
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setIsSubmitting(true);
    try {
      const payload = {
        ...settings,
        ...brandForm,
        ...contactForm,
        ...socialForm
      };
      await saveSettings(payload);
      showToast('Contact and location details saved successfully!', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to save contact settings.', 'error');
    } finally {
      setIsSubmitting(false);
      isSubmittingRef.current = false;
    }
  };

  // Submit Social Link Settings
  const handleSocialSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setIsSubmitting(true);
    try {
      const payload = {
        ...settings,
        ...brandForm,
        ...contactForm,
        ...socialForm
      };
      await saveSettings(payload);
      showToast('Social media links customized successfully!', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to save social configuration.', 'error');
    } finally {
      setIsSubmitting(false);
      isSubmittingRef.current = false;
    }
  };

  // Password Requirements Checker
  const checkPasswordReqs = (password) => {
    return {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[^A-Za-z0-9]/.test(password)
    };
  };

  const securityReqs = checkPasswordReqs(securityForm.newPassword);
  const isPasswordValid = Object.values(securityReqs).every(Boolean);

  // Submit Security Password Change Form
  const handleSecuritySubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    if (!securityForm.currentPassword) {
      showToast('Please specify your current credentials password.', 'error');
      return;
    }

    if (!isPasswordValid) {
      showToast('New password does not fulfill complexity requirements.', 'error');
      return;
    }

    if (securityForm.newPassword !== securityForm.confirmPassword) {
      showToast('Confirm password does not match the new password.', 'error');
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    try {
      const responseMsg = await changeAdminPassword({
        currentPassword: securityForm.currentPassword,
        newPassword: securityForm.newPassword,
        confirmPassword: securityForm.confirmPassword
      });
      showToast(responseMsg || 'Password successfully upgraded!', 'success');
      setSecurityForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setShowCurrentPassword(false);
      setShowNewPassword(false);
      setShowConfirmPassword(false);
    } catch (err) {
      showToast(err.message || 'Failed to apply credentials change.', 'error');
    } finally {
      setIsSubmitting(false);
      isSubmittingRef.current = false;
    }
  };

  const tabs = [
    { id: 'brand', name: 'Brand & Aesthetics', icon: <HiOutlineGlobe /> },
    { id: 'contact', name: 'Contact & Location', icon: <HiOutlinePhone /> },
    { id: 'social', name: 'Social Connections', icon: <HiOutlineSparkles /> },
    { id: 'security', name: 'Security Credentials', icon: <HiOutlineLockClosed /> }
  ];

  return (
    <div className="space-y-8 max-w-5xl relative">
      {/* Toast Notification */}
      <AnimatePresence>
        {toast.show && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-8 right-8 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-xl border ${
              toast.type === 'success' 
                ? 'bg-emerald-50 border-emerald-250 text-emerald-800' 
                : toast.type === 'error'
                ? 'bg-rose-50 border-rose-250 text-rose-800' 
                : 'bg-amber-50 border-amber-250 text-amber-800'
            }`}
          >
            {toast.type === 'success' ? (
              <HiOutlineCheckCircle className="text-xl text-emerald-600 shrink-0" />
            ) : toast.type === 'error' ? (
              <HiOutlineExclamation className="text-xl text-rose-600 shrink-0" />
            ) : (
              <HiOutlineSparkles className="text-xl text-amber-600 shrink-0" />
            )}
            <span className="text-xs font-bold uppercase tracking-wider">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
       
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
          Website Settings
        </h1>
      </div>

      {/* Tabs Menu */}
      <div className="flex flex-wrap gap-2 border-b border-charcoal/10 pb-1 select-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-t-2xl text-xs font-bold uppercase tracking-wider transition-all duration-300 relative border-b-2 cursor-pointer ${
                isActive 
                  ? 'border-accent text-accent bg-white shadow-xs' 
                  : 'border-transparent text-charcoal-light/65 hover:text-charcoal'
              }`}
            >
              <span className="text-base">{tab.icon}</span>
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Settings Form Container */}
      <div className="bg-white border border-charcoal/5 rounded-3xl p-6 sm:p-8 shadow-xs min-h-[300px]">
        {settingsLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin" />
            <p className="text-charcoal-light/50 text-xs font-bold uppercase tracking-wider animate-pulse">Syncing configurations...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activeTab === 'brand' && (
              <motion.form 
                key="brand"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleBrandSubmit} 
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Brand & Tagline Input Column */}
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                        Brand Name
                      </label>
                      <input 
                        type="text"
                        required
                        placeholder="e.g. YOGA TOURS"
                        value={brandForm.brandName}
                        onChange={(e) => setBrandForm(prev => ({ ...prev, brandName: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-medium"
                      />
                      <p className="text-[10px] text-charcoal-light/60 mt-1 font-light">
                        Used dynamically in Navbar titles, page headers, footers, and HTML titles.
                      </p>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                        Brand Tagline
                      </label>
                      <textarea 
                        rows="3"
                        required
                        placeholder="Transformative wellness journeys designed for body, mind and soul alignment."
                        value={brandForm.tagline}
                        onChange={(e) => setBrandForm(prev => ({ ...prev, tagline: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all resize-none font-light leading-relaxed"
                      />
                      <p className="text-[10px] text-charcoal-light/60 mt-1 font-light">
                        Appears prominently in the footer intro block and introductory site assets.
                      </p>
                    </div>
                  </div>

                  {/* Logo Selector Upload Column */}
                  <div className="space-y-3 flex flex-col items-center justify-center bg-cream/35 border border-dashed border-charcoal/10 rounded-3xl p-6">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-1 font-alt text-center">
                      Site Logo Image
                    </label>
                    <div className="relative group w-32 h-32 rounded-2xl bg-white border border-charcoal/10 shadow-sm overflow-hidden flex items-center justify-center p-2">
                      {logoPreview ? (
                        <img 
                          src={logoPreview} 
                          alt="Logo Preview" 
                          className="max-w-full max-h-full object-contain"
                        />
                      ) : (
                        <div className="text-center p-3 text-charcoal-light/35">
                          <HiOutlineGlobe className="text-3xl mx-auto mb-1" />
                          <span className="text-[9px] uppercase tracking-wider block font-bold leading-tight">No logo configured</span>
                        </div>
                      )}
                      
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute inset-0 bg-charcoal/60 backdrop-blur-xs flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer text-white p-2"
                      >
                        <HiOutlineUpload className="text-2xl mb-1 animate-bounce" />
                        <span className="text-[8px] uppercase tracking-widest font-bold font-alt text-center">Replace Image</span>
                      </div>
                    </div>

                    <input 
                      ref={fileInputRef}
                      type="file"
                      accept=".png,.jpg,.jpeg,.svg,.webp"
                      onChange={handleLogoChange}
                      className="hidden"
                    />

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-white border border-charcoal/10 hover:border-accent/40 text-charcoal hover:text-accent font-bold text-[9px] uppercase tracking-wider px-4 py-2 rounded-xl transition-all cursor-pointer shadow-2xs"
                    >
                      Choose Media File
                    </button>
                    <p className="text-[8px] text-charcoal-light/50 text-center font-light leading-snug">
                      Supports PNG, JPG, WEBP, SVG.<br />Max size: 2MB limit.
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                    Footer Copyright Line
                  </label>
                  <input 
                    type="text"
                    required
                    placeholder="© 2026 YOGA Tours & Travels. All rights reserved."
                    value={brandForm.copyright}
                    onChange={(e) => setBrandForm(prev => ({ ...prev, copyright: e.target.value }))}
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-light"
                  />
                  <p className="text-[10px] text-charcoal-light/60 mt-1 font-light">
                    Printed at the lowest section baseline of the footer structure.
                  </p>
                </div>

                <div className="flex items-center justify-end border-t border-charcoal/5 pt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50 flex items-center gap-2"
                  >
                    {isSubmitting && <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                    <span>{isSubmitting ? 'Saving changes...' : 'Save Configuration'}</span>
                  </button>
                </div>
              </motion.form>
            )}

            {activeTab === 'contact' && (
              <motion.form 
                key="contact"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleContactSubmit} 
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                      Primary Support Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-light/45">
                        <HiOutlineMail className="text-sm" />
                      </div>
                      <input 
                        type="email"
                        required
                        placeholder="info@yourdomain.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl pl-10 pr-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                      Primary Phone Line
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-light/45">
                        <HiOutlinePhone className="text-sm" />
                      </div>
                      <input 
                        type="text"
                        required
                        placeholder="+91-77385xxxxx"
                        value={contactForm.phone1}
                        onChange={(e) => setContactForm(prev => ({ ...prev, phone1: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl pl-10 pr-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                      Secondary Phone Line (Optional)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-light/45">
                        <HiOutlinePhone className="text-sm" />
                      </div>
                      <input 
                        type="text"
                        placeholder="+91-88150xxxxx"
                        value={contactForm.phone2}
                        onChange={(e) => setContactForm(prev => ({ ...prev, phone2: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl pl-10 pr-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                      Headquarters Address
                    </label>
                    <div className="relative">
                      <div className="absolute top-3.5 left-3.5 flex items-start pointer-events-none text-charcoal-light/45">
                        <HiOutlineLocationMarker className="text-sm" />
                      </div>
                      <textarea 
                        rows="3"
                        required
                        placeholder="Second Floor, Plaza Building, Road Link, Gwalior (M.P.), 474001"
                        value={contactForm.location}
                        onChange={(e) => setContactForm(prev => ({ ...prev, location: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl pl-10 pr-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all resize-none font-light leading-relaxed"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end border-t border-charcoal/5 pt-6 mt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50 flex items-center gap-2"
                  >
                    {isSubmitting && <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                    <span>{isSubmitting ? 'Saving changes...' : 'Save Configuration'}</span>
                  </button>
                </div>
              </motion.form>
            )}

            {activeTab === 'social' && (
              <motion.form 
                key="social"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSocialSubmit} 
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                      Facebook URL link
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-light/50">
                        <FaFacebookF className="text-sm" />
                      </div>
                      <input 
                        type="url"
                        placeholder="https://facebook.com/yourpage"
                        value={socialForm.facebook}
                        onChange={(e) => setSocialForm(prev => ({ ...prev, facebook: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl pl-10 pr-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-light"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                      Instagram URL link
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-light/50">
                        <FaInstagram className="text-sm" />
                      </div>
                      <input 
                        type="url"
                        placeholder="https://instagram.com/yourprofile"
                        value={socialForm.instagram}
                        onChange={(e) => setSocialForm(prev => ({ ...prev, instagram: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl pl-10 pr-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-light"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                      Twitter/X URL link
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-light/50">
                        <FaTwitter className="text-sm" />
                      </div>
                      <input 
                        type="url"
                        placeholder="https://twitter.com/yourhandle"
                        value={socialForm.twitter}
                        onChange={(e) => setSocialForm(prev => ({ ...prev, twitter: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl pl-10 pr-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-light"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                      YouTube URL link
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-light/50">
                        <FaYoutube className="text-sm" />
                      </div>
                      <input 
                        type="url"
                        placeholder="https://youtube.com/@yourchannel"
                        value={socialForm.youtube}
                        onChange={(e) => setSocialForm(prev => ({ ...prev, youtube: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl pl-10 pr-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-light"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end border-t border-charcoal/5 pt-6 mt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50 flex items-center gap-2"
                  >
                    {isSubmitting && <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                    <span>{isSubmitting ? 'Saving changes...' : 'Save Configuration'}</span>
                  </button>
                </div>
              </motion.form>
            )}

            {activeTab === 'security' && (
              <motion.form 
                key="security"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSecuritySubmit} 
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Password Inputs */}
                  <div className="space-y-5">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                        Current Account Password
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-light/45">
                          <HiOutlineLockClosed className="text-sm" />
                        </div>
                        <input 
                          type={showCurrentPassword ? "text" : "password"}
                          required
                          placeholder="••••••••••••"
                          value={securityForm.currentPassword}
                          onChange={(e) => setSecurityForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                          className="w-full bg-slate-50 border border-charcoal/10 rounded-xl pl-10 pr-12 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-medium"
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-charcoal-light/45 hover:text-accent transition-colors cursor-pointer"
                        >
                          {showCurrentPassword ? <HiOutlineEyeOff className="text-sm" /> : <HiOutlineEye className="text-sm" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                        New Custom Password
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-light/45">
                          <HiOutlineLockClosed className="text-sm" />
                        </div>
                        <input 
                          type={showNewPassword ? "text" : "password"}
                          required
                          placeholder="••••••••••••"
                          value={securityForm.newPassword}
                          onChange={(e) => setSecurityForm(prev => ({ ...prev, newPassword: e.target.value }))}
                          className="w-full bg-slate-50 border border-charcoal/10 rounded-xl pl-10 pr-12 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-medium"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-charcoal-light/45 hover:text-accent transition-colors cursor-pointer"
                        >
                          {showNewPassword ? <HiOutlineEyeOff className="text-sm" /> : <HiOutlineEye className="text-sm" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">
                        Confirm New Password
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-light/45">
                          <HiOutlineLockClosed className="text-sm" />
                        </div>
                        <input 
                          type={showConfirmPassword ? "text" : "password"}
                          required
                          placeholder="••••••••••••"
                          value={securityForm.confirmPassword}
                          onChange={(e) => setSecurityForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                          className="w-full bg-slate-50 border border-charcoal/10 rounded-xl pl-10 pr-12 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-medium"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-charcoal-light/45 hover:text-accent transition-colors cursor-pointer"
                        >
                          {showConfirmPassword ? <HiOutlineEyeOff className="text-sm" /> : <HiOutlineEye className="text-sm" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Password requirements visual check */}
                  <div className="bg-cream/45 border border-charcoal/5 rounded-3xl p-6 flex flex-col justify-center space-y-4">
                    <h4 className="font-heading text-sm font-bold text-charcoal flex items-center gap-2">
                      <HiOutlineSparkles className="text-accent text-base" />
                      <span>Security Guidelines</span>
                    </h4>
                    <p className="text-[10px] text-charcoal-light/70 font leading-relaxed font-semibold">
                      To keep access safe, your new password must comply with the following cryptographic security complexity guidelines:
                    </p>

                    <div className="space-y-2.5 pt-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] border transition-all ${
                          securityReqs.length 
                            ? 'bg-emerald-500 border-emerald-500 text-white' 
                            : 'bg-white border-charcoal/15 text-transparent'
                        }`}>
                          ✓
                        </div>
                        <span className={`text-[10px] font-bold font-alt tracking-wider uppercase transition-all ${
                          securityReqs.length ? 'text-emerald-700' : 'text-charcoal-light/60'
                        }`}>
                          Minimum 8 Characters
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] border transition-all ${
                          securityReqs.uppercase 
                            ? 'bg-emerald-500 border-emerald-500 text-white' 
                            : 'bg-white border-charcoal/15 text-transparent'
                        }`}>
                          ✓
                        </div>
                        <span className={`text-[10px] font-bold font-alt tracking-wider uppercase transition-all ${
                          securityReqs.uppercase ? 'text-emerald-700' : 'text-charcoal-light/60'
                        }`}>
                          At least 1 Uppercase (A-Z)
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] border transition-all ${
                          securityReqs.lowercase 
                            ? 'bg-emerald-500 border-emerald-500 text-white' 
                            : 'bg-white border-charcoal/15 text-transparent'
                        }`}>
                          ✓
                        </div>
                        <span className={`text-[10px] font-bold font-alt tracking-wider uppercase transition-all ${
                          securityReqs.lowercase ? 'text-emerald-700' : 'text-charcoal-light/60'
                        }`}>
                          At least 1 Lowercase (a-z)
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] border transition-all ${
                          securityReqs.number 
                            ? 'bg-emerald-500 border-emerald-500 text-white' 
                            : 'bg-white border-charcoal/15 text-transparent'
                        }`}>
                          ✓
                        </div>
                        <span className={`text-[10px] font-bold font-alt tracking-wider uppercase transition-all ${
                          securityReqs.number ? 'text-emerald-700' : 'text-charcoal-light/60'
                        }`}>
                          At least 1 Number (0-9)
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] border transition-all ${
                          securityReqs.special 
                            ? 'bg-emerald-500 border-emerald-500 text-white' 
                            : 'bg-white border-charcoal/15 text-transparent'
                        }`}>
                          ✓
                        </div>
                        <span className={`text-[10px] font-bold font-alt tracking-wider uppercase transition-all ${
                          securityReqs.special ? 'text-emerald-700' : 'text-charcoal-light/60'
                        }`}>
                          At least 1 Special Symbol (@, #, $, etc.)
                        </span>
                      </div>

                      {securityForm.confirmPassword && (
                        <div className="flex items-center gap-2 pt-1 border-t border-charcoal/5">
                          <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] border transition-all ${
                            securityForm.newPassword === securityForm.confirmPassword
                              ? 'bg-emerald-500 border-emerald-500 text-white' 
                              : 'bg-rose-500 border-rose-500 text-white'
                          }`}>
                            {securityForm.newPassword === securityForm.confirmPassword ? '✓' : '×'}
                          </div>
                          <span className={`text-[10px] font-bold font-alt tracking-wider uppercase transition-all ${
                            securityForm.newPassword === securityForm.confirmPassword ? 'text-emerald-700' : 'text-rose-700'
                          }`}>
                            {securityForm.newPassword === securityForm.confirmPassword ? 'Passwords Match' : 'Passwords Do Not Match'}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end border-t border-charcoal/5 pt-6 mt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting || !isPasswordValid || securityForm.newPassword !== securityForm.confirmPassword}
                    className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-40 flex items-center gap-2"
                  >
                    {isSubmitting && <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                    <span>{isSubmitting ? 'Upgrading keys...' : 'Update Password Credentials'}</span>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
