import React from 'react'

function Services() {
  return (
     <div className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-10">
        Our <span className="text-yellow-400">Services</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-10">
        
        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold">Residential Construction</h3>
          <p className="text-gray-600 mt-3">
            Modern, sustainable, and durable home construction.
          </p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold">Commercial Buildings</h3>
          <p className="text-gray-600 mt-3">
            High-quality infrastructure for businesses.
          </p>
        </div>

        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold">Interior Design</h3>
          <p className="text-gray-600 mt-3">
            Elegant interiors that blend functionality with aesthetics.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Services
