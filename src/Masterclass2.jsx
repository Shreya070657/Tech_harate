import React from 'react'
import Navbar from './components/HeroPage/Navbar'
import Hero from './components/HeroPage/Hero2'
import Details from './components/HeroPage/Details'
import Attend from './components/HeroPage/Attend'
import Reviews from './components/HeroPage/Reviews'
import Photos from './components/HeroPage/Photos'
import Faq from './components/HeroPage/Faq'
import Youtube from './components/HeroPage/Youtube'
import Wa from './components/HeroPage/Wa'
import Malnad from './components/HeroPage/Malnad'
import Newsletter from './components/HeroPage/Newsletter'
import Footer from './components/HeroPage/Footer'
import Ebook from './components/HeroPage/Ebook'
import ContributorSection from './components/HeroPage/ContributorSection'
import Certificates from './components/HeroPage/Certificate'
import VideoTestimonials from './components/HeroPage/VideoTestimonials'
import ForumSection from './components/HeroPage/ForumSection'

const Masterclass2 = () => {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Details />
      <Attend />
      <Certificates />
      <VideoTestimonials />
      <Photos />
      <Malnad />
      <Reviews />
      <Wa />
      <ContributorSection />
      <Youtube />
      <ForumSection />
      <Ebook />
      <Faq />
      <Newsletter />
      <Footer />
    </div>
  )
}
export default Masterclass2
