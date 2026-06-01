import { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, NavLink, useLocation, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { logout, loginAdmin } from '../../store/slices/authSlice';
import { useAppContext } from '../../context/AppContext';
import { 
  HiOutlineLocationMarker, 
  HiOutlineFolder, 
  HiOutlineMail, 
  HiOutlinePhotograph, 
  HiOutlineCog, 
  HiOutlineArrowLeft,
  HiOutlineCalendar,
  HiOutlineBookOpen,
  HiOutlineEye,
  HiOutlineEyeOff
} from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';

export default function AdminLayout() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { messages, sessionExpired, setSessionExpired } = useAppContext();
  const location = useLocation();

  const [reAuthPassword, setReAuthPassword] = useState('');
  const [reAuthError, setReAuthError] = useState('');
  const [reAuthLoading, setReAuthLoading] = useState(false);
  const [showReAuthPassword, setShowReAuthPassword] = useState(false);
  const isReAuthSubmittingRef = useRef(false);

  const handleLogout = () => {
    setSessionExpired(false);
    dispatch(logout());
  };

  const handleReAuthSubmit = async (e) => {
    e.preventDefault();
    if (isReAuthSubmittingRef.current) return;
    if (!reAuthPassword.trim()) {
      setReAuthError('Password is required');
      return;
    }
    setReAuthError('');
    setReAuthLoading(true);
    isReAuthSubmittingRef.current = true;
    try {
      const result = await dispatch(loginAdmin({ email: user?.email, password: reAuthPassword }));
      if (result.meta.requestStatus === 'fulfilled') {
        setSessionExpired(false);
        setReAuthPassword('');
      } else {
        setReAuthError(result.payload || 'Authentication failed. Please verify your password.');
      }
    } catch (err) {
      setReAuthError('Failed to connect to authentication server.');
    } finally {
      setReAuthLoading(false);
      isReAuthSubmittingRef.current = false;
    }
  };

  const navLinks = [
    { id: 'destinations', name: 'Destinations', icon: <HiOutlineLocationMarker />, path: '/admin/destinations' },
    { id: 'packages', name: 'Packages', icon: <HiOutlineFolder />, path: '/admin/packages' },
    { id: 'gallery', name: 'Gallery ', icon: <HiOutlinePhotograph />, path: '/admin/gallery' },
    { id: 'bookings', name: 'Bookings', icon: <HiOutlineCalendar />, path: '/admin/bookings' },
    { id: 'messages', name: 'Client Enquiries', icon: <HiOutlineMail />, path: '/admin/messages'},
    { id: 'blogs', name: 'Blogs', icon: <HiOutlineBookOpen />, path: '/admin/blogs' },
    { id: 'settings', name: 'Settings', icon: <HiOutlineCog />, path: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 flex font-sans selection:bg-accent/20 selection:text-charcoal relative overflow-hidden">
      {/* Background Soft Glowing Ambient Orbs */}
      <div className="absolute top-0 right-0 w-140 h-140 bg-primary/5 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-140 h-140 bg-accent/4 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="noise-overlay pointer-events-none" />

      {/* --- SIDEBAR WORKSPACE: ELEGANT LIGHT SANCTUARY PANEL --- */}
      <aside className="w-64 bg-white border-r border-charcoal/10 flex flex-col justify-between shrink-0 p-6 select-none z-10 shadow-[4px_0_24px_rgba(0,0,0,0.01)]">
        <div className="space-y-8">
          {/* Brand Header */}
          <Link to="/" className="flex items-center gap-3 group px-2">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20 shadow-sm group-hover:scale-105 transition-all duration-300">
              <GiLotus className="text-accent text-2xl animate-breathe" />
            </div>
            <h3 className="font-heading text-lg font-bold tracking-wider text-charcoal">
              YOGA<span className="text-accent font-alt font-light">TOUR</span>
              <span className="block text-[8px] tracking-[0.25em] text-accent font-bold uppercase mt-0.5">ADMIN SHELL</span>
            </h3>
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navLinks.map((link) => {
              // Custom active route checking
              const isActive = location.pathname === link.path || (link.id === 'destinations' && location.pathname === '/admin');
              return (
                <Link
                  key={link.id}
                  to={link.path}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'bg-accent/10 text-accent border border-accent/15 shadow-sm' 
                      : 'text-charcoal-light/75 hover:bg-[#FAF9F5] hover:text-charcoal border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-base">{link.icon}</span>
                    <span>{link.name}</span>
                  </div>
                  {link.badge > 0 && (
                    <span className="bg-accent text-white font-bold text-[9px] px-2 py-0.5 rounded-full shrink-0">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Panel */}
        <div className="space-y-4">
          {/* Admin User Profile Card */}
          {user && (
            <div className="border border-charcoal/10 bg-cream/35 rounded-2xl p-4 flex flex-col gap-2.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent text-white font-bold text-xs flex items-center justify-center shadow-sm shrink-0">
                  {user.name ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'AD'}
                </div>
                <div className="overflow-hidden">
                  <h4 className="font-bold text-xs text-charcoal truncate uppercase tracking-wider">{user.name}</h4>
                  <span className="text-[9px] text-charcoal-light/75 truncate block font-alt leading-none mt-0.5">{user.email}</span>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full bg-red-50 hover:bg-red-100 text-red-650 hover:text-red-700 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-xs border border-red-200/40 flex items-center justify-center gap-1.5"
              >
                Logout Account
              </button>
            </div>
          )}

       
        </div>
      </aside>

      {/* --- MAIN CORE PANEL --- */}
      <main className="flex-1 p-8 sm:p-12 overflow-y-auto z-10 max-h-screen">
        <Outlet />
      </main>

      {/* Session Expired Overlay Modal */}
      <AnimatePresence>
        {sessionExpired && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1A1A2E]/80 backdrop-blur-md flex items-center justify-center p-4 select-none font-sans"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="bg-white border border-charcoal/10 rounded-[2rem] p-8 max-w-md w-full shadow-2xl relative overflow-hidden text-slate-800"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[80px] pointer-events-none -z-10" />
              
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center border border-accent/20 mx-auto mb-4">
                  <GiLotus className="text-accent text-3xl animate-pulse" style={{ animationDuration: '3s' }} />
                </div>
                <h3 className="font-heading text-xl font-extrabold tracking-tight text-charcoal">
                  Session Suspended
                </h3>
                <p className="text-charcoal-light/75 text-xs mt-2 leading-relaxed font-medium">
                  Your administrative session has timed out. To protect your work and prevent losing unsaved form data, please verify your credentials password.
                </p>
              </div>

              {reAuthError && (
                <div className="mb-4 p-3.5 bg-red-50 border border-red-200 rounded-xl text-red-750 text-[11px] font-bold flex items-start gap-2">
                  <span>&bull;</span>
                  <span>{reAuthError}</span>
                </div>
              )}

              <form onSubmit={handleReAuthSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-charcoal-light font-alt">
                    Account Identity
                  </label>
                  <input
                    type="text"
                    disabled
                    value={user?.email || 'Administrator'}
                    className="w-full bg-[#FAF9F5] border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal-light/60 font-semibold cursor-not-allowed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-charcoal font-alt">
                    Account Password
                  </label>
                  <div className="relative group">
                    <input
                      type={showReAuthPassword ? 'text' : 'password'}
                      placeholder="••••••••••••"
                      value={reAuthPassword}
                      disabled={reAuthLoading}
                      maxLength={72}
                      onChange={(e) => {
                        setReAuthPassword(e.target.value);
                        if (reAuthError) setReAuthError('');
                      }}
                      className="w-full bg-[#FAF9F5] border border-charcoal/10 rounded-xl pl-4 pr-12 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-semibold"
                      required
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => setShowReAuthPassword(!showReAuthPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-4 text-charcoal-light/50 hover:text-charcoal transition-colors cursor-pointer"
                    >
                      {showReAuthPassword ? <HiOutlineEyeOff className="text-base" /> : <HiOutlineEye className="text-base" />}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    type="submit"
                    disabled={reAuthLoading}
                    className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl shadow-md transition-all active:scale-[0.98] disabled:bg-accent/60 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                  >
                    {reAuthLoading ? 'Verifying...' : 'Extend Workspace Session'}
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={reAuthLoading}
                    className="w-full bg-red-50 hover:bg-red-150 text-red-650 font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-center"
                  >
                    Discard Changes & Logout
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
