import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import Cards from '../components/Cards'
const Home = () => {
  return (
    <>
    <div style={{backgroundImage: `linear-gradient(to bottom, #e0f2fe, #f0f9ff, #d0f4f4, #c0f0e8)`}}>
      <Navbar/>
      <Hero/>
      <div>
        <h1 className="text-center text-4xl font-bold text-blue-900 mb-6">Our Healthcare Services </h1>
      </div>
      <div className="flex flex-wrap justify-center bg-blue-300 p-6">
        <Cards heading="24/7 Virtual Consultations" cont="Connect with licensed healthcare professionals anytime, from anywhere." />
        <Cards heading="Patient Record Management" cont="Securely store, access, and manage patient histories with ease."/>
        <Cards heading="Appointment Scheduling" cont="Let patients book, cancel, or reschedule appointments seamlessly."  />
        <Cards heading="Prescription Tracking" cont="Monitor and manage prescriptions digitally with automated reminders." />
        <Cards  heading="Analytics & Reporting" cont="Gain insights into patient data and clinical performance with detailed reports." />
      </div>
      <br></br>
      <br></br>
      <Footer/>
    </div>
    </>
  )
}

export default Home
