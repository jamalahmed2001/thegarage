import Head from "next/head";
import Link from "next/link";

export default function ContactUs() {
  return (
    <>
      <Head>
        <title>Contact Us - The Garage Preston</title>
        <meta name="description" content="Contact The Garage Preston for automotive services. Located at 174a Preston Street, Lancashire. Call 01772 729255 or book online. Open Mon-Fri 8:00-17:00." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3 border-b border-gray-200">
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <Link href="/" className="hover:text-blue-900">HOME</Link>
              <Link href="/about-us" className="hover:text-blue-900">ABOUT US</Link>
              <Link href="/staff-expertise" className="hover:text-blue-900">STAFF & EXPERTISE</Link>
              <Link href="/reviews" className="hover:text-blue-900">REVIEWS</Link>
              <Link href="/contact-us" className="text-blue-900 font-semibold">CONTACT US</Link>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-lg font-bold text-blue-900">CALL US: 01772 729255</span>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">f</span>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center">
              <div className="text-2xl font-bold text-blue-900">
                <div className="flex flex-col">
                  <span className="text-sm">THE GARAGE</span>
                  <span className="border-b-2 border-blue-600 pb-1">PRESTON</span>
                </div>
              </div>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/car-repairs-services" className="text-gray-700 hover:text-blue-900 font-medium">
                CAR REPAIRS & SERVICES
              </Link>
              <Link href="/car-servicing" className="text-gray-700 hover:text-blue-900 font-medium">
                CAR SERVICING
              </Link>
              <Link href="/ev-hybrid" className="text-gray-700 hover:text-blue-900 font-medium">
                EV & HYBRID
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Get in touch with The Garage Preston today. We're here to help with all your automotive needs. 
              Call us, visit our workshop, or send us a message online.
            </p>
            <a href="tel:01772729255" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-block">
              📞 Call Now: 01772 729255
            </a>
          </div>
        </section>

        {/* Quick Contact Methods */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-blue-50 rounded-lg">
                <div className="text-4xl text-blue-600 mb-4">📞</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Call Us</h3>
                <p className="text-gray-600 mb-4">Speak directly to our team</p>
                <a href="tel:01772729255" className="text-blue-600 hover:text-blue-800 font-bold text-xl">
                  01772 729255
                </a>
              </div>
              
              <div className="text-center p-8 bg-green-50 rounded-lg">
                <div className="text-4xl text-green-600 mb-4">📍</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Visit Us</h3>
                <p className="text-gray-600 mb-4">Come to our workshop</p>
                <address className="text-gray-700 not-italic">
                  174a Preston Street<br />
                  Preston, Lancashire<br />
                  PR2 2AY
                </address>
              </div>
              
              <div className="text-center p-8 bg-purple-50 rounded-lg">
                <div className="text-4xl text-purple-600 mb-4">⏰</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Opening Hours</h3>
                <p className="text-gray-600 mb-4">We're open</p>
                <div className="text-gray-700 space-y-1">
                  <p>Mon-Fri: 08:00-17:00</p>
                  <p className="text-red-600">Sat-Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Contact Form */}
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                        First Name *
                      </label>
                      <input 
                        type="text" 
                        id="firstName"
                        name="firstName"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                        Last Name *
                      </label>
                      <input 
                        type="text" 
                        id="lastName"
                        name="lastName"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input 
                      type="tel" 
                      id="phone"
                      name="phone"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="vehicle" className="block text-sm font-medium text-gray-700 mb-1">
                      Vehicle Details
                    </label>
                    <input 
                      type="text" 
                      id="vehicle"
                      name="vehicle"
                      placeholder="e.g., Ford Focus 2018"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">
                      Service Required
                    </label>
                    <select 
                      id="service"
                      name="service"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Please select a service</option>
                      <option value="mot">MOT Testing</option>
                      <option value="service">Car Servicing</option>
                      <option value="repair">Repairs</option>
                      <option value="diagnostic">Diagnostics</option>
                      <option value="ev-hybrid">EV/Hybrid Service</option>
                      <option value="wet-belt">Wet Belt Service</option>
                      <option value="dpf">DPF Cleaning</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Message *
                    </label>
                    <textarea 
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Please describe your requirements or any issues with your vehicle..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-md font-semibold hover:bg-blue-700 transition-colors duration-300"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* Location & Details */}
              <div className="space-y-8">
                <div className="bg-white p-8 rounded-lg shadow-sm">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Find Us</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="text-blue-600 mt-1">📍</div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Address</h4>
                        <address className="text-gray-600 not-italic">
                          174a Preston Street<br />
                          Preston<br />
                          Lancashire<br />
                          PR2 2AY
                        </address>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="text-blue-600 mt-1">📞</div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Phone</h4>
                        <a href="tel:01772729255" className="text-blue-600 hover:underline">
                          01772 729255
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="text-blue-600 mt-1">⏰</div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Opening Hours</h4>
                        <div className="text-gray-600 space-y-1">
                          <p>Monday: 08:00 - 17:00</p>
                          <p>Tuesday: 08:00 - 17:00</p>
                          <p>Wednesday: 08:00 - 17:00</p>
                          <p>Thursday: 08:00 - 17:00</p>
                          <p>Friday: 08:00 - 17:00</p>
                          <p className="text-red-600">Saturday: Closed</p>
                          <p className="text-red-600">Sunday: Closed</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t">
                    <button className="w-full bg-green-600 text-white py-3 px-6 rounded-md font-semibold hover:bg-green-700 transition-colors duration-300">
                      Get Directions
                    </button>
                  </div>
                </div>

                {/* Services Summary */}
                <div className="bg-white p-8 rounded-lg shadow-sm">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Services</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• MOT Testing</li>
                    <li>• Car Servicing (All Makes)</li>
                    <li>• Vehicle Repairs</li>
                    <li>• Diagnostics</li>
                    <li>• EV & Hybrid Specialist</li>
                    <li>• Wet Belt Replacement</li>
                    <li>• DPF Cleaning</li>
                    <li>• AdBlue Repairs</li>
                    <li>• ADAS Calibration</li>
                    <li>• ECU Remapping</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Our Location</h2>
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-600">
                <div className="text-4xl mb-4">🗺️</div>
                <p className="text-xl font-semibold">Interactive Map</p>
                <p>174a Preston Street, Preston, Lancashire PR2 2AY</p>
                <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Open in Maps
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Contact */}
        <section className="py-20 bg-red-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Emergency Breakdown?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              If you're experiencing a vehicle breakdown or emergency, call us immediately. 
              We offer breakdown recovery and emergency repair services.
            </p>
            <a href="tel:01772729255" className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300 text-lg">
              🚨 Emergency Call: 01772 729255
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
