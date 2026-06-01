import { useEffect } from 'react'
import HeroSection from '../components/HeroSection'
import Highlights from '../components/Highlights'
import RoomsSection from '../components/RoomsSection'
import Amenities from '../components/Amenities'
import Gallery from '../components/Gallery'
import Testimonials from '../components/Testimonials'
import SpecialOffers from '../components/SpecialOffers'
import BlogSection from '../components/BlogSection'
import CTASection from '../components/CTASection'

function Home() {
  return (
    <>
      <HeroSection />
      <Highlights />
      <RoomsSection />
      <Amenities />
      {/* <Gallery /> */}
      <Testimonials />
      {/* <SpecialOffers /> */}
      <BlogSection />
      <CTASection />
    </>
  )
}

export default Home
