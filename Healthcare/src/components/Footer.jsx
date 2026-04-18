import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-black text-amber-100 py-8 px-6 font-serif border-t border-gray-700">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        <div>
          <h2 className="text-2xl font-bold text-white">HealthCare</h2>
          <p className="text-sm mt-2 text-amber-200">Your trusted health partner</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li><Link to="/" className="hover:text-red-500">Home</Link></li>
            <li><Link to="/new-register" className="hover:text-red-500">Register</Link></li>
            <li><Link to="/login" className="hover:text-red-500">Login</Link></li>
            <li><Link to="/doctors" className="hover:text-red-500">Doctors</Link></li>
            <li><Link to="/emergency" className="hover:text-red-500">Emergency</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
          <p className="text-sm">Email: support@healthcare.com</p>
          <p className="text-sm">Phone: +1 234 567 890</p>
        </div>
      </div>

      <div className="text-center mt-8 text-xs text-amber-300 border-t border-amber-800 pt-4">
        &copy; {new Date().getFullYear()} HealthCare. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
