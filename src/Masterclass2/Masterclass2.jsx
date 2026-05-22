import React from 'react'

import Hero from './Hero2'
import Details from './Details'
import Agenda from './Agenda'
import Attend from './Attend'
import Reviews from './Reviews'
import Photos from './Photos'
import Supportedby from './Supportedby'
import Faq from './Faq'
import Youtube from './Youtube'
import Wa from './Wa'
import Malnad from './Malnad'
import Webinar from './Webinar'
import Newsletter from './Newsletter'
import PastEvents from './Pastevents'
import Footer from './Footer'
import Ebook from './Ebook'
import ContributorSection from './ContributorSection'

import mysorePalace from "./Image/mpalace.jpg";
import VideoTestimonials from './VideoTestimonials'

const Masterclass2 = () => {
  return (

    <div className="overflow-x-hidden">

      <Hero />

      <Details />

      {/* Mysore Palace Divider 
      <div
        className="w-full h-[410px]"
        style={{
          margin: 0,
          padding: 0,
          background: 'transparent',
          border: 'none',
          boxShadow: 'none',
          overflow: 'hidden',
          position: 'relative',
          lineHeight: 0,
        }}
      >*/}

        {/* Palace Image 
        <img
          src={mysorePalace}
          alt="Mysore Palace"
          style={{
            width: '100%',
            display: 'block',
            margin: 0,
            padding: 0,
          }}
        />*/}

        {/* Top fade 
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '80px',
            pointerEvents: 'none',
            zIndex: 1,
            background: 'linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0) 100%)',
          }}
        />*/}

        {/* Bottom fade 
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '80px',
            pointerEvents: 'none',
            zIndex: 1,
            background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, #ffffff 100%)',
          }}
        />*/}

        {/* Left fade 
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            width: '80px',
            pointerEvents: 'none',
            zIndex: 1,
            background: 'linear-gradient(to right, #ffffff 0%, rgba(255,255,255,0) 100%)',
          }}
        />*/}

        {/* Right fade 
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: '80px',
            pointerEvents: 'none',
            zIndex: 1,
            background: 'linear-gradient(to right, rgba(255,255,255,0) 0%, #ffffff 100%)',
          }}
        />

      </div>*/}
      <VideoTestimonials />
      {/* <Agenda /> */}

      <Attend />

      {/* <Highlights /> */}

      <Photos />

      <Malnad />

      {/* <Supportedby /> */}

      <Reviews />

      <Youtube />

      <Webinar />
      
      <Ebook />

      <Wa />

      <ContributorSection />

      <Faq />

      <Newsletter />
      
      <Footer />

    </div>

  )
}

export default Masterclass2