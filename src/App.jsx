import { useEffect } from 'react'
import Lenis from 'lenis'
import './App.css'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import Highlights from './components/Highlights'
import RoomsSection from './components/RoomsSection'
import Amenities from './components/Amenities'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import SpecialOffers from './components/SpecialOffers'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    const lenis = new Lenis()
    
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    
    requestAnimationFrame(raf)
    
    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <Navbar />
      <HeroSection />
      <Highlights />
      <RoomsSection />
      <Amenities />
      <Gallery />
      <Testimonials />
      <SpecialOffers />
      <CTASection />
      <Footer />
    </>
  )
}

export default App
