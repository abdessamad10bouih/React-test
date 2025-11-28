import React from 'react'
import Navbar from './components/Navbar'
import ContactUs from './ContactUs'
import HeroSection from './components/HeroSection'
import FeauteredSection from './components/FeauteredSection'
import TravelCards from './components/TravelCards'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

const Project = () => {
  return (
    <>
        <Navbar />
        <HeroSection />
        <FeauteredSection />
        <TravelCards />
        <Testimonials />
        <Footer />
    </>
  )
}

export default Project