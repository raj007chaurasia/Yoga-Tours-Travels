import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import PackagesPage from './pages/Packages'
import PackageDetails from './pages/PackageDetails'
import BlogPage from './pages/Blog'
import BlogDetails from './pages/BlogDetails'
import ContactPage from './pages/Contact'
import GalleryPage from './pages/Gallery'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsConditions from './pages/TermsConditions'
import RefundPolicy from './pages/RefundPolicy'
import AdminDashboard from './pages/AdminDashboard'
import NotFound from './pages/NotFound'


function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdmin && <Navbar />}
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
        {/* <Route path="/admin" element={<AdminDashboard />} /> */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isAdmin && <Footer />}
    </>
  );
}

function App() {
  useEffect(() => {
    // Commented out Lenis to ensure native scrolling works flawlessly across all devices and resolutions
    /*
    const lenis = new Lenis()
    
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    
    requestAnimationFrame(raf)
    
    return () => {
      lenis.destroy()
    }
    */
  }, [])

  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App

