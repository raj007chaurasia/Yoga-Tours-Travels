import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { registerAdmin, verifyRegisterOtp, clearError } from '../store/slices/authSlice';
import { GiLotus } from 'react-icons/gi';
import { HiOutlineUser, HiOutlineMail, HiOutlineLockClosed, HiOutlineExclamationCircle, HiOutlineShieldCheck, HiOutlineCheck, HiOutlineX } from 'react-icons/hi';

export default function Register() {
  const [step, setStep] = useState(1); // 1: Form, 2: OTP
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState('');
  const [validationError, setValidationError] = useState('');
  const isSubmittingRef = useRef(false);

  // Password Requirement Checks
  const hasMinLen = password.length >= 8 && password.length <= 72;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);
  const isPasswordValid = hasMinLen && hasLower && hasUpper && hasNumber && hasSpecial;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, isLoading, error, isOtpSent, emailForVerification } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Handle auto-login redirect
  useEffect(() => {
    if (token) {
      navigate('/admin');
    }
  }, [token, navigate]);

  // Handle Step transitions based on Redux isOtpSent
  useEffect(() => {
    if (isOtpSent && emailForVerification) {
      setStep(2);
    } else {
      setStep(1);
    }
  }, [isOtpSent, emailForVerification]);

  const validateStep1 = () => {
    if (!name.trim()) {
      setValidationError('Name is required');
      return false;
    }
    if (name.length < 2 || name.length > 80) {
      setValidationError('Name must be between 2 and 80 characters');
      return false;
    }
    if (!/^[a-zA-Z\s.'-]+$/.test(name)) {
      setValidationError('Name can contain letters, spaces, dot, apostrophe and hyphen only');
      return false;
    }
    if (!email) {
      setValidationError('Email is required');
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setValidationError('Please enter a valid email address');
      return false;
    }
    if (!isPasswordValid) {
      setValidationError('Please satisfy all password strength requirements');
      return false;
    }
    setValidationError('');
    return true;
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    if (!validateStep1()) return;
    isSubmittingRef.current = true;
    dispatch(registerAdmin({ name, email, password })).finally(() => {
      isSubmittingRef.current = false;
    });
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    if (otp.length !== 6 || isNaN(otp)) {
      setValidationError('OTP must be a 6 digit number');
      return;
    }
    setValidationError('');
    isSubmittingRef.current = true;
    dispatch(verifyRegisterOtp({ email: emailForVerification, otp })).finally(() => {
      isSubmittingRef.current = false;
    });
  };

  const handleResendOtp = () => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    dispatch(registerAdmin({ name, email, password })).finally(() => {
      isSubmittingRef.current = false;
    });
  };

  return (
    <div className="min-h-screen bg-cream text-slate-800 flex items-center justify-center font-sans relative overflow-hidden px-4 py-12 selection:bg-accent/20">
      {/* Background Soft Glowing Ambient Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="noise-overlay pointer-events-none" />

      {/* Back button to public website */}
      <div className="absolute top-6 left-6 z-10">
        <Link 
          to="/"
          className="text-xs uppercase tracking-widest font-bold text-charcoal-light hover:text-accent transition-colors flex items-center gap-2"
        >
          &larr; Back to Website
        </Link>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg"
      >
        <div className="glass-premium-light border border-charcoal/10 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          
          {/* Logo & Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 group mb-4">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center border border-accent/20 shadow-sm group-hover:scale-105 transition-all duration-300">
                <GiLotus className="text-accent text-3xl animate-breathe" />
              </div>
            </Link>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-charcoal">
              {step === 1 ? 'Admin Registration' : 'Account Verification'}
            </h2>
            <p className="text-charcoal-light/70 text-sm mt-2 font-alt">
              {step === 1 
                ? 'Create a secured administrative account' 
                : `Enter the 6-digit verification code sent to ${emailForVerification}`}
            </p>
          </div>

          {/* Form Action */}
          <AnimatePresence mode="wait">
            {step === 1 ? (
              // STEP 1: Registration Form
              <motion.form
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleRegisterSubmit}
                className="space-y-6"
              >
                {/* Error Banner */}
                {validationError || error ? (
                  <div className="bg-red-50 border border-red-200 text-red-650 px-4 py-3 rounded-xl text-xs flex items-start gap-2.5">
                    <HiOutlineExclamationCircle className="text-lg shrink-0 mt-0.5" />
                    <span>{validationError || error}</span>
                  </div>
                ) : null}

                {/* Name Field */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">
                    Full Name
                  </label>
                  <div className="relative group">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-charcoal-light/50 group-focus-within:text-accent transition-colors">
                      <HiOutlineUser className="text-lg" />
                    </span>
                    <input 
                      type="text"
                      placeholder="e.g. Swami Sivananda"
                      value={name}
                      maxLength={80}
                      onChange={(e) => {
                        setName(e.target.value.replace(/[^a-zA-Z\s.'-]/g, ''));
                        if (validationError) setValidationError('');
                      }}
                      className="w-full bg-cream/40 border border-charcoal/10 rounded-2xl pl-12 pr-4 py-3 text-sm text-charcoal placeholder-charcoal/25 focus:outline-none focus:border-accent focus:bg-white transition-all shadow-inner"
                      required
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">
                    Email Address
                  </label>
                  <div className="relative group">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-charcoal-light/50 group-focus-within:text-accent transition-colors">
                      <HiOutlineMail className="text-lg" />
                    </span>
                    <input 
                      type="email"
                      placeholder="admin@example.com"
                      value={email}
                      maxLength={254}
                      onChange={(e) => {
                        setEmail(e.target.value.replace(/\s/g, ''));
                        if (validationError) setValidationError('');
                      }}
                      className="w-full bg-cream/40 border border-charcoal/10 rounded-2xl pl-12 pr-4 py-3 text-sm text-charcoal placeholder-charcoal/25 focus:outline-none focus:border-accent focus:bg-white transition-all shadow-inner"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">
                    Password
                  </label>
                  <div className="relative group">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-charcoal-light/50 group-focus-within:text-accent transition-colors">
                      <HiOutlineLockClosed className="text-lg" />
                    </span>
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••••••"
                      value={password}
                      maxLength={72}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (validationError) setValidationError('');
                      }}
                      className="w-full bg-cream/40 border border-charcoal/10 rounded-2xl pl-12 pr-4 py-3 text-sm text-charcoal placeholder-charcoal/25 focus:outline-none focus:border-accent focus:bg-white transition-all shadow-inner"
                      required
                    />
                  </div>

                  {/* Password Strengths Checklist */}
                  <div className="bg-[#FAF9F5]/70 border border-charcoal/5 rounded-2xl p-4 mt-2 space-y-2">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-charcoal-light mb-1">
                      Password Requirements:
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      {[
                        { label: '8-72 Characters', valid: hasMinLen },
                        { label: 'Lowercase Letter', valid: hasLower },
                        { label: 'Uppercase Letter', valid: hasUpper },
                        { label: 'One Number', valid: hasNumber },
                        { label: 'Special Character', valid: hasSpecial },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 font-alt">
                          {item.valid ? (
                            <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-[8px]"><HiOutlineCheck /></span>
                          ) : (
                            <span className="w-4 h-4 rounded-full bg-charcoal/5 text-charcoal/25 flex items-center justify-center font-bold text-[8px]">&bull;</span>
                          )}
                          <span className={item.valid ? 'text-emerald-700 font-semibold' : 'text-charcoal-light/60'}>
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest py-4 rounded-2xl shadow-lg transition-all transform hover:translate-y-[-2px] disabled:translate-y-0 active:scale-[0.98] disabled:bg-accent/60 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending Code...
                    </>
                  ) : 'Register Account'}
                </button>
              </motion.form>
            ) : (
              // STEP 2: OTP Verification Form
              <motion.form
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleOtpSubmit}
                className="space-y-6"
              >
                {/* Developer Helpful Warning */}
                <div className="bg-[#FAF9F5] border border-accent/25 rounded-2xl p-4 text-[11px] leading-relaxed text-slate-700 flex gap-2">
                  <HiOutlineShieldCheck className="text-xl text-accent shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <span className="font-bold text-charcoal">Verification Code Sent!</span> Enter the 6-digit OTP code.
                    <span className="block mt-1 font-semibold text-accent font-alt">
                      Tip: Local testing? Check your backend Node server console logs for the generated OTP!
                    </span>
                  </div>
                </div>

                {/* Error Banner */}
                {validationError || error ? (
                  <div className="bg-red-50 border border-red-200 text-red-650 px-4 py-3 rounded-xl text-xs flex items-start gap-2.5">
                    <HiOutlineExclamationCircle className="text-lg shrink-0 mt-0.5" />
                    <span>{validationError || error}</span>
                  </div>
                ) : null}

                {/* OTP Field */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt text-center">
                    6-Digit Verification Code
                  </label>
                  <input 
                    type="text"
                    maxLength={6}
                    placeholder="123456"
                    value={otp}
                    onChange={(e) => {
                      setOtp(e.target.value.replace(/\D/g, ''));
                      if (validationError) setValidationError('');
                    }}
                    className="w-full bg-cream/40 border border-charcoal/10 rounded-2xl py-4 text-center text-2xl font-bold tracking-[0.6em] pl-4 text-charcoal placeholder-charcoal/15 focus:outline-none focus:border-accent focus:bg-white transition-all shadow-inner"
                    required
                    autoFocus
                  />
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest py-4 rounded-2xl shadow-lg transition-all transform hover:translate-y-[-2px] disabled:translate-y-0 active:scale-[0.98] disabled:bg-accent/60 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isLoading ? 'Verifying OTP...' : 'Verify & Log In'}
                  </button>

                  <div className="flex justify-between items-center px-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-[10px] font-bold uppercase tracking-wider text-charcoal-light hover:text-charcoal transition-colors cursor-pointer"
                    >
                      &larr; Back to Form
                    </button>
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={isLoading}
                      className="text-[10px] font-bold uppercase tracking-wider text-accent hover:text-accent-dark transition-colors cursor-pointer"
                    >
                      Resend OTP
                    </button>
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Login Redirection Link */}
          <div className="text-center mt-8 pt-6 border-t border-charcoal/5">
            <p className="text-xs text-charcoal-light/70 font-alt">
              Already have an administrator account?{' '}
              <Link 
                to="/admin/login" 
                className="text-accent font-bold hover:text-accent-dark transition-colors uppercase tracking-wider text-[10px]"
              >
                Log In here
              </Link>
            </p>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
