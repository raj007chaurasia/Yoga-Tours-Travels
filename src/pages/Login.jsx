import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { loginAdmin, clearError } from '../store/slices/authSlice';
import { GiLotus } from 'react-icons/gi';
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeOff, HiOutlineExclamationCircle } from 'react-icons/hi';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');
  const isSubmittingRef = useRef(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, isLoading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    // Clear Redux errors on page load
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (token) {
      navigate('/admin');
    }
  }, [token, navigate]);

  const validate = () => {
    if (!email) {
      setValidationError('Email is required');
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setValidationError('Please enter a valid email address');
      return false;
    }
    if (!password) {
      setValidationError('Password is required');
      return false;
    }
    setValidationError('');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    if (!validate()) return;
    isSubmittingRef.current = true;
    dispatch(loginAdmin({ email, password })).finally(() => {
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
        className="w-full max-w-md"
      >
        {/* Glassmorphic Shell Card */}
        <div className="glass-premium-light border border-charcoal/10 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          
          {/* Logo & Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 group mb-4">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center border border-accent/20 shadow-sm group-hover:scale-105 transition-all duration-300">
                <GiLotus className="text-accent text-3xl animate-breathe" />
              </div>
            </Link>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-charcoal">
              Welcome Back
            </h2>
            <p className="text-charcoal-light/70 text-sm mt-2 font-alt">
              Log in to access your administrative workspace.
            </p>
          </div>

          {/* Form Action */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Error notifications */}
            <AnimatePresence mode="wait">
              {(validationError || error) && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-50 border border-red-200 text-red-650 px-4 py-3 rounded-xl text-xs flex items-start gap-2.5"
                >
                  <HiOutlineExclamationCircle className="text-lg shrink-0 mt-0.5" />
                  <span>{validationError || error}</span>
                </motion.div>
              )}
            </AnimatePresence>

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
                  className="w-full bg-cream/40 border border-charcoal/10 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-charcoal placeholder-charcoal/25 focus:outline-none focus:border-accent focus:bg-white transition-all shadow-inner"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">
                  Password
                </label>
                <Link 
                  to="/admin/forgot-password" 
                  className="text-[10px] font-bold uppercase tracking-wider text-accent hover:text-accent-dark transition-colors font-alt"
                >
                  Forgot Password?
                </Link>
              </div>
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
                  className="w-full bg-cream/40 border border-charcoal/10 rounded-2xl pl-12 pr-12 py-3.5 text-sm text-charcoal placeholder-charcoal/25 focus:outline-none focus:border-accent focus:bg-white transition-all shadow-inner"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-charcoal-light/50 hover:text-charcoal transition-colors cursor-pointer"
                >
                  {showPassword ? <HiOutlineEyeOff className="text-lg" /> : <HiOutlineEye className="text-lg" />}
                </button>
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
                  Authenticating...
                </>
              ) : 'Log In Account'}
            </button>
          </form>

          {/* Registration Helper Link */}
          <div className="text-center mt-8 pt-6 border-t border-charcoal/5">
            <p className="text-xs text-charcoal-light/70 font-alt">
              Need access as a new administrator?{' '}
              <Link 
                to="/admin/register" 
                className="text-accent font-bold hover:text-accent-dark transition-colors uppercase tracking-wider text-[10px]"
              >
                Register here
              </Link>
            </p>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
