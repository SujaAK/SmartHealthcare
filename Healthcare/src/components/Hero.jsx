import React from 'react'

const Hero = () => {
  return (
    <div style={{backgroundImage: `linear-gradient(to right, #bae6fd, #d1f4ff, #d1f4ff, #bae6fd)`}}
 className='flex flex-wrap justify-between p-8 items-center mt-14 mb-7 ml-12 mr-12 rounded-2xl'>
      <div className="max-w-xl text-gray-800">
        <h1 className="text-4xl font-extrabold mb-4 leading-snug">
          Putting Patients First, <br className="hidden md:block" />
          Powered by Innovation
        </h1>

        <h2 className="text-xl text-teal-700 font-semibold mb-3 tracking-wide uppercase">
          All-in-One Healthcare Platform
        </h2>

        <p className="text-lg text-gray-700 leading-relaxed font-normal">
          Simplify your workflow and enhance patient care with a system built for real-world healthcare needs. 
          Experience seamless coordination, secure data, and smarter decision-making — all in one place.
        </p>
</div>
      <div>
        <img src="https://www.cdc.gov/disability-and-health/media/images/doctor-showing-patient-chart-wearing-masks-1200px.jpg" alt="hero-image" className="w-[400px] h-[350px] object-cover rounded shadow-2xl shadow-cyan-200"/>
       </div>
    </div>
  )
}

export default Hero
