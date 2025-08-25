import Head from "next/head";
import Link from "next/link";

export default function CarServicing() {
  const manufacturers = [
    {
      name: "Audi",
      logo: "🅰️",
      description: "Specialist Audi servicing with genuine parts and expert knowledge of all Audi models.",
      services: ["Full Service", "Interim Service", "MOT", "Diagnostics", "Brake Service"]
    },
    {
      name: "BMW", 
      logo: "🔵",
      description: "Professional BMW maintenance using advanced diagnostics and genuine BMW components.",
      services: ["Service & MOT", "Engine Diagnostics", "Brake Systems", "Suspension", "Air Conditioning"]
    },
    {
      name: "Citroën",
      logo: "🔺",
      description: "Expert Citroën servicing with specialist knowledge of French automotive engineering.",
      services: ["Annual Service", "Cambelt Changes", "DPF Cleaning", "AdBlue Systems", "Wet Belt Service"]
    },
    {
      name: "Ford",
      logo: "🔵",
      description: "Ford specialist services with extensive experience in Ford vehicle maintenance and repair.",
      services: ["EcoBoost Service", "Focus Service", "Fiesta Service", "Transit Service", "Wet Belt Replacement"]
    },
    {
      name: "Nissan",
      logo: "🔴",
      description: "Comprehensive Nissan servicing with access to latest diagnostic equipment and parts.",
      services: ["CVT Service", "Hybrid Service", "Qashqai Service", "Micra Service", "X-Trail Service"]
    },
    {
      name: "Peugeot",
      logo: "🦁",
      description: "Peugeot servicing specialists with expertise in modern Peugeot technology and systems.",
      services: ["BlueHDi Service", "Wet Belt Service", "DPF Regeneration", "AdBlue Service", "Hybrid Service"]
    },
    {
      name: "Vauxhall",
      logo: "⚡",
      description: "Professional Vauxhall servicing covering all models from Corsa to Vivaro commercial vehicles.",
      services: ["Corsa Service", "Astra Service", "Insignia Service", "Mokka Service", "Van Servicing"]
    },
    {
      name: "Volkswagen",
      logo: "🔵",
      description: "VW servicing specialists with comprehensive knowledge of Volkswagen engineering and technology.",
      services: ["TSI Service", "TDI Service", "DSG Service", "Golf Service", "Polo Service"]
    }
  ];

  const serviceTypes = [
    {
      type: "Full Service",
      duration: "2-3 hours",
      description: "Comprehensive vehicle inspection and maintenance including oil change, filters, brakes, lights, and safety checks.",
      includes: [
        "Engine oil & filter change",
        "Brake system inspection",
        "Suspension check",
        "Lights & electrical systems",
        "Fluid level checks",
        "Tyre condition assessment"
      ]
    },
    {
      type: "Interim Service", 
      duration: "1-2 hours",
      description: "Essential maintenance service recommended every 6 months or 6,000 miles between full services.",
      includes: [
        "Engine oil & filter change",
        "Basic safety checks",
        "Fluid top-ups",
        "Battery test",
        "Light checks",
        "Wiper blade inspection"
      ]
    },
    {
      type: "Major Service",
      duration: "3-4 hours", 
      description: "Comprehensive annual service including detailed inspections and replacement of wear items.",
      includes: [
        "All Full Service items",
        "Timing belt inspection",
        "Clutch operation check",
        "Exhaust system inspection",
        "Air conditioning check",
        "Wheel alignment check"
      ]
    }
  ];

  return (
    <>
      <Head>
        <title>Car Servicing - The Garage Preston</title>
        <meta name="description" content="Professional car servicing in Preston for all makes and models. Audi, BMW, Ford, Nissan, Peugeot, Vauxhall, VW, and Citroën specialist services available." />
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
              <Link href="/contact-us" className="hover:text-blue-900">CONTACT US</Link>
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
              <Link href="/car-servicing" className="text-blue-900 font-bold border-b-2 border-blue-600 pb-1">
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
        <section className="bg-gradient-to-r from-green-900 to-green-700 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">Professional Car Servicing</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Expert vehicle servicing for all makes and models in Preston. From routine maintenance to 
              manufacturer-specific services, we keep your car running at its best.
            </p>
            <Link href="/contact-us" className="bg-white text-green-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
              Book Your Service
            </Link>
          </div>
        </section>

        {/* Service Types */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Service Options</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose the right service level for your vehicle's needs and your budget
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {serviceTypes.map((service, index) => (
                <div key={index} className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-shadow duration-300">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{service.type}</h3>
                    <p className="text-green-600 font-semibold">{service.duration}</p>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">Service Includes:</h4>
                    <ul className="space-y-2">
                      {service.includes.map((item, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-green-600 mr-2">✓</span>
                          <span className="text-gray-600 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300">
                    Book {service.type}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Manufacturer Specialists */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Manufacturer Specialists</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We provide specialist servicing for all major car manufacturers with expert knowledge 
                and genuine parts where possible
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {manufacturers.map((manufacturer, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2">{manufacturer.logo}</div>
                    <h3 className="text-2xl font-bold text-gray-800">{manufacturer.name}</h3>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4">{manufacturer.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2 text-sm">Specialist Services:</h4>
                    <ul className="space-y-1">
                      {manufacturer.services.map((service, idx) => (
                        <li key={idx} className="text-gray-600 text-xs">• {service}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors duration-300">
                    Book {manufacturer.name} Service
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Benefits */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Service With Us?</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">📋</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Service History</h3>
                <p className="text-gray-600">Detailed digital service records maintained for your vehicle's complete history.</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">🚗</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Courtesy Cars</h3>
                <p className="text-gray-600">Free courtesy car available while your vehicle is being serviced (subject to availability).</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">💰</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Competitive Prices</h3>
                <p className="text-gray-600">Independent garage pricing with main dealer quality service and expertise.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-green-900 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Book Your Service Today</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Keep your vehicle running smoothly with our professional servicing. Contact us to schedule 
              your next service appointment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:01772729255" className="bg-white text-green-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
                📞 Call 01772 729255
              </a>
              <Link href="/contact-us" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-900 transition-colors duration-300">
                Online Booking
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
