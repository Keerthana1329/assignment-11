import React from 'react'

function ContactUs() {
  return (
     <div className="max-w-xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-10">
        Contact <span className="text-yellow-400">Us</span>
      </h2>

      <form className="space-y-5">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-4 py-3 border rounded-lg"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full px-4 py-3 border rounded-lg"
        />
        <textarea
          placeholder="Message"
          rows="4"
          className="w-full px-4 py-3 border rounded-lg"
        ></textarea>

        <button className="w-full bg-yellow-400 py-3 rounded-lg font-semibold hover:bg-yellow-500">
          Send Message
        </button>
      </form>
    </div>

  )
}

export default ContactUs
