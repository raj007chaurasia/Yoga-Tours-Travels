import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { forgotPasswordRequest, verifyForgotPasswordOtp, resetForgotPassword, clearError, resetResetFlow } from '../store/slices/authSlice';
import { GiLotus } from 'react-icons/gi';
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineExclamationCircle, HiOutlineShieldCheck, HiOutlineCheck, HiOutlineCheckCircle } from 'react-icons/hi';

export default function ForgotPassword() {
  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: Password, 4: Success
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
  const { token, isLoading, error, isOtpSent, emailForVerification, resetToken } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
    dispatch(resetResetFlow());
  }, [dispatch]);

  // If already logged in, go to admin dashboard
  useEffect(() => {
    if (token) {
      navigate('/admin');
    }
  }, [token, navigate]);

  // Sync steps based on Redux state changes
  useEffect(() => {
    if (resetToken) {
      setStep(3);
    } else if (isOtpSent && emailForVerification) {
      setStep(2);
    } else {
      setStep(1);
    }
  }, [isOtpSent, emailForVerification, resetToken]);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    if (!email) {
      setValidationError('Email is required');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setValidationError('Please enter a valid email address');
      return;
    }
    setValidationError('');
    isSubmittingRef.current = true;
    dispatch(forgotPasswordRequest({ email })).finally(() => {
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
    dispatch(verifyForgotPasswordOtp({ email: emailForVerification, otp })).finally(() => {
      isSubmittingRef.current = false;
    });
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    if (!isPasswordValid) {
      setValidationError('Please satisfy all password strength requirements');
      return;
    }
    setValidationError('');
    isSubmittingRef.current = true;
    try {
      const result = await dispatch(resetForgotPassword({ resetToken, password }));
      if (result.meta.requestStatus === 'fulfilled') {
        setStep(4);
      }
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const handleResendOtp = () => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    dispatch(forgotPasswordRequest({ email })).finally(() => {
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
              {step === 1 && 'Reset Password'}
              {step === 2 && 'Verify Reset Code'}
              {step === 3 && 'New Password'}
              {step === 4 && 'Password Reset!'}
            </h2>
            <p className="text-charcoal-light/70 text-sm mt-2 font-alt text-center">
              {step === 1 && 'Enter your administrative email to receive a recovery code.'}
              {step === 2 && `Enter the 6-digit OTP code sent to: ${emailForVerification}`}
              {step === 3 && 'Specify a strong, secure new password for your administrator account.'}
              {step === 4 && 'Your administrator password has been successfully updated.'}
            </p>
          </div>

          {/* Form Action */}
          <AnimatePresence mode="wait">
            
            {/* Step 1: Input Email */}
            {step === 1 && (
              <motion.form
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleEmailSubmit}
                className="space-y-6"
              >
                {/* Error Banner */}
                {validationError || error ? (
                  <div className="bg-red-50 border border-red-200 text-red-650 px-4 py-3 rounded-xl text-xs flex items-start gap-2.5">
                    <HiOutlineExclamationCircle className="text-lg shrink-0 mt-0.5" />
                    <span>{validationError || error}</span>
                  </div>
                ) : null}

                {/* Email Field */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">
                    Admin Email Address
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
                      className="w-full bg-cream/40 border border-charcoal/10 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-charcoal placeholder-charcoal/25 focus:outline-none focus:border-accent focus:bg-white transition-all shadow-inner"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest py-4 rounded-2xl shadow-lg transition-all transform hover:translate-y-[-2px] disabled:translate-y-0 active:scale-[0.98] disabled:bg-accent/60 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                >
                  {isLoading ? 'Requesting OTP...' : 'Send Recovery OTP'}
                </button>
              </motion.form>
            )}

            {/* Step 2: Input OTP */}
            {step === 2 && (
              <motion.form
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleOtpSubmit}
                className="space-y-6"
              >
                {/* Developer Hint Banner */}
                <div className="bg-[#FAF9F5] border border-accent/25 rounded-2xl p-4 text-[11px] leading-relaxed text-slate-700 flex gap-2">
                  <HiOutlineShieldCheck className="text-xl text-accent shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <span className="font-bold text-charcoal">Recovery OTP Dispatched!</span> Check your inbox.
                    <span className="block mt-1 font-semibold text-accent font-alt">
                      Tip: Local testing? Check your backend Node server console logs for the recovery OTP!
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

                {/* OTP Input */}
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

                <div className="space-y-3">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest py-4 rounded-2xl shadow-lg transition-all transform hover:translate-y-[-2px] disabled:translate-y-0 active:scale-[0.98] disabled:bg-accent/60 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isLoading ? 'Checking OTP...' : 'Verify OTP Code'}
                  </button>

                  <div className="flex justify-between items-center px-2">
                    <button
                      type="button"
                      onClick={() => dispatch(resetResetFlow())}
                      className="text-[10px] font-bold uppercase tracking-wider text-charcoal-light hover:text-charcoal transition-colors cursor-pointer"
                    >
                      &larr; Back to Email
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

            {/* Step 3: Input New Password */}
            {step === 3 && (
              <motion.form
                key="step3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                onSubmit={handlePasswordSubmit}
                className="space-y-6"
              >
                {/* Error Banner */}
                {validationError || error ? (
                  <div className="bg-red-50 border border-red-200 text-red-650 px-4 py-3 rounded-xl text-xs flex items-start gap-2.5">
                    <HiOutlineExclamationCircle className="text-lg shrink-0 mt-0.5" />
                    <span>{validationError || error}</span>
                  </div>
                ) : null}

                {/* Password Field */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">
                    New Secure Password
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
                      className="w-full bg-cream/40 border border-charcoal/10 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-charcoal placeholder-charcoal/25 focus:outline-none focus:border-accent focus:bg-white transition-all shadow-inner"
                      required
                    />
                  </div>

                  {/* Password Strengths Checklist */}
                  <div className="bg-[#FAF9F5]/70 border border-charcoal/5 rounded-2xl p-4 mt-2 space-y-2">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-charcoal-light mb-1">
                      New Password Requirements:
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

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest py-4 rounded-2xl shadow-lg transition-all transform hover:translate-y-[-2px] disabled:translate-y-0 active:scale-[0.98] disabled:bg-accent/60 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                >
                  {isLoading ? 'Resetting Password...' : 'Save New Password'}
                </button>
              </motion.form>
            )}

            {/* Step 4: Success Message Banner */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 100 }}
                className="text-center space-y-6 py-6"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-650 border border-emerald-100 flex items-center justify-center text-4xl mx-auto shadow-sm">
                  <HiOutlineCheckCircle />
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-emerald-800 uppercase tracking-wider font-alt">
                    Password Reset Completed
                  </p>
                  <p className="text-xs text-charcoal-light leading-relaxed max-w-sm mx-auto">
                    You have successfully updated your password credentials. You can now authenticate and access your administrative portal.
                  </p>
                </div>
                <button
                  onClick={() => navigate('/admin/login')}
                  className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest py-4 rounded-2xl shadow-lg transition-all transform hover:translate-y-[-2px] cursor-pointer"
                >
                  Proceed to Log In
                </button>
              </motion.div>
            )}

          </AnimatePresence>

          {/* Login Redirection Link */}
          {step !== 4 && (
            <div className="text-center mt-8 pt-6 border-t border-charcoal/5">
              <p className="text-xs text-charcoal-light/70 font-alt">
                Remembered your password?{' '}
                <Link 
                  to="/admin/login" 
                  className="text-accent font-bold hover:text-accent-dark transition-colors uppercase tracking-wider text-[10px]"
                >
                  Back to Log In
                </Link>
              </p>
            </div>
          )}

        </div>
      </motion.div>
    </div>
  );
}
