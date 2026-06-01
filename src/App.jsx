import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCurrentUser } from './store/slices/authSlice';
import { GiLotus } from 'react-icons/gi';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const Home = lazy(() => import('./pages/Home'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const PackagesPage = lazy(() => import('./pages/Packages'));
const PackageDetails = lazy(() => import('./pages/PackageDetails'));
const BlogPage = lazy(() => import('./pages/Blog'));
const BlogDetails = lazy(() => import('./pages/BlogDetails'));
const ContactPage = lazy(() => import('./pages/Contact'));
const GalleryPage = lazy(() => import('./pages/Gallery'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminDestinations = lazy(() => import('./pages/admin/AdminDestinations'));
const AdminPackages = lazy(() => import('./pages/admin/AdminPackages'));
const AdminGallery = lazy(() => import('./pages/admin/AdminGallery'));
const AdminBookings = lazy(() => import('./pages/admin/AdminBookings'));
const AdminMessages = lazy(() => import('./pages/admin/AdminMessages'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));
const AdminBlogs = lazy(() => import('./pages/admin/AdminBlogs'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));

// Route Protection Wrappers
function ProtectedRoute({ children }) {
  const { token } = useSelector((state) => state.auth);
  return token ? children : <Navigate to="/admin/login" replace />;
}

function AuthRoute({ children }) {
  const { token } = useSelector((state) => state.auth);
  return token ? <Navigate to="/admin" replace /> : children;
}

function LuxuryLoader() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Soft Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/4 rounded-full blur-[100px] pointer-events-none -z-10 animate-breathe" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/4 rounded-full blur-[100px] pointer-events-none -z-10 animate-breathe" />
      <div className="relative z-10 flex flex-col items-center">
        <GiLotus className="text-accent text-5xl sm:text-6xl animate-pulse" />
        <span className="mt-4 text-accent font-alt font-bold tracking-[0.25em] text-[10px] sm:text-xs uppercase animate-pulse">
          Loading Wellness...
        </span>
      </div>
    </div>
  );
}

function AppContent() {
  const location = useLocation();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  // Authenticated user session restoration on mount
  useEffect(() => {
    if (token) {
      dispatch(fetchCurrentUser());
    }
  }, [token, dispatch]);

  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdminPath && <Navbar />}
      <Suspense fallback={<LuxuryLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/package/:id" element={<PackageDetails />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/refund" element={<RefundPolicy />} />
          
          {/* Admin shell routes */}
          <Route path="/admin/login" element={<AuthRoute><Login /></AuthRoute>} />
          <Route path="/admin/register" element={<AuthRoute><Register /></AuthRoute>} />
          <Route path="/admin/forgot-password" element={<AuthRoute><ForgotPassword /></AuthRoute>} />
          
          {/* Admin modular sub-routes */}
          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={<Navigate to="destinations" replace />} />
            <Route path="destinations" element={<AdminDestinations />} />
            <Route path="packages" element={<AdminPackages />} />
            <Route path="gallery" element={<AdminGallery />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="blogs" element={<AdminBlogs />} />
          </Route>
          
          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      {!isAdminPath && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
