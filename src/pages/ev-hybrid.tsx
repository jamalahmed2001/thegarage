import Head from "next/head";
import Link from "next/link";

export default function EVHybrid() {
  const evServices = [
    {
      name: "EV Health Checks",
      description: "Comprehensive battery and electrical system diagnostics for electric vehicles",
      icon: "🔋"
    },
    {
      name: "Hybrid Battery Service", 
      description: "Specialized hybrid battery maintenance and performance optimization",
      icon: "⚡"
    },
    {
      name: "EV Charging System",
      description: "Onboard charger diagnostics and charging port maintenance",
      icon: "🔌"
    },
    {
      name: "Electric Motor Service",
      description: "Electric drive motor inspection and cooling system maintenance",
      icon: "⚙️"
    },
    {
      name: "Regenerative Braking",
      description: "Brake system service specifically designed for hybrid and electric vehicles",
      icon: "🛠️"
    },
    {
      name: "EV Software Updates",
      description: "Vehicle software updates and system calibration for optimal performance",
      icon: "💻"
    }
  ];

  const hybridTypes = [
    {
      type: "Mild Hybrid (MHEV)",
      description: "12V or 48V systems that assist the engine but cannot drive the vehicle alone",
      examples: "Ford EcoBoost, Audi MHEV, BMW mild hybrid systems"
    },
    {
      type: "Full Hybrid (HEV)",
      description: "Can run on electric power alone at low speeds, with petrol engine assistance",
      examples: "Toyota Prius, Honda Insight, Lexus Hybrid models"
    },
    {
      type: "Plug-in Hybrid (PHEV)",
      description: "Larger battery that can be charged externally, offering extended electric range",
      examples: "BMW i3 REX, Mitsubishi Outlander PHEV, Volvo T8 models"
    },
    {
      type: "Battery Electric (BEV)",
      description: "Fully electric vehicles powered entirely by battery with no combustion engine",
      examples: "Tesla Model 3/Y, Nissan Leaf, BMW i3, VW ID series"
    }
  ];

  const specialistAreas = [
    {
      title: "High Voltage Systems",
      description: "Our technicians are trained and certified to work safely on high voltage electric vehicle systems up to 1000V.",
      safety: "All work follows strict safety protocols with specialized equipment and protective gear."
    },
    {
      title: "Battery Technology",
      description: "Expert knowledge of lithium-ion, nickel-metal hydride, and emerging battery technologies.",
      expertise: "Battery health assessment, capacity testing, and thermal management system service."
    },
    {
      title: "Inverter & Controllers",
      description: "Diagnosis and repair of power electronics including inverters, converters, and motor controllers.",
      capability: "Advanced diagnostic equipment specifically designed for electric vehicle systems."
    }
  ];

  return (
    <>
      <Head>
        <title>EV & Hybrid Services - The Garage Preston</title>
        <meta name="description" content="Expert electric vehicle and hybrid car servicing in Preston. Specialized EV repairs, hybrid battery service, and electric motor maintenance by certified technicians." />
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
              <Link href="/car-servicing" className="text-gray-700 hover:text-blue-900 font-medium">
                CAR SERVICING
              </Link>
              <Link href="/ev-hybrid" className="text-blue-900 font-bold border-b-2 border-blue-600 pb-1">
                EV & HYBRID
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-5xl font-bold mb-6">EV & Hybrid Services</h1>
                <p className="text-xl mb-8">
                  The Garage Preston is pleased to provide repairs and servicing for electric and hybrid vehicles 
                  in Preston. Our qualified technicians are experienced in all aspects of EV maintenance.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact-us" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 text-center">
                    Book EV Service
                  </Link>
                  <a href="tel:01772729255" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-300 text-center">
                    Call for Advice
                  </a>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-8xl mb-4">🔋</div>
                <p className="text-xl">Certified EV Technicians</p>
              </div>
            </div>
          </div>
        </section>

        {/* EV Services */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Our EV & Hybrid Services</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive electric and hybrid vehicle services using specialized equipment and 
                manufacturer-approved procedures
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {evServices.map((service, index) => (
                <div key={index} className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-lg hover:shadow-lg transition-shadow duration-300">
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2">{service.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-800">{service.name}</h3>
                  </div>
                  <p className="text-gray-600 text-center">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vehicle Types */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Vehicle Types We Service</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We service all types of electrified vehicles, from mild hybrids to fully electric cars
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {hybridTypes.map((hybrid, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{hybrid.type}</h3>
                  <p className="text-gray-600 mb-4">{hybrid.description}</p>
                  <div className="border-t pt-4">
                    <p className="text-sm text-gray-500">
                      <span className="font-semibold">Examples:</span> {hybrid.examples}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specialist Areas */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Specialist Areas</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Advanced training and equipment for safe, professional electric vehicle service
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {specialistAreas.map((area, index) => (
                <div key={index} className="bg-blue-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{area.title}</h3>
                  <p className="text-gray-600 mb-4">{area.description}</p>
                  <div className="border-t border-blue-200 pt-4">
                    <p className="text-sm text-blue-800 font-medium">
                      {area.safety || area.expertise || area.capability}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Safety & Certification */}
        <section className="py-20 bg-blue-900 text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Safety & Certification</h2>
                <p className="text-xl mb-6">
                  Our technicians here at The Garage Preston are qualified and experienced in all aspects 
                  of repairing and maintaining electric and hybrid vehicles.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <span className="text-green-400 mr-3">✓</span>
                    <span>IMI Level 3 Electric/Hybrid Vehicle qualification</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-400 mr-3">✓</span>
                    <span>High voltage safety training and certification</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-400 mr-3">✓</span>
                    <span>Specialized EV diagnostic equipment</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-400 mr-3">✓</span>
                    <span>Manufacturer-approved service procedures</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-400 mr-3">✓</span>
                    <span>Dedicated EV service bay with safety equipment</span>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="bg-white bg-opacity-10 p-8 rounded-lg">
                  <div className="text-6xl mb-4">🏆</div>
                  <h3 className="text-2xl font-bold mb-2">Certified Technicians</h3>
                  <p>Professional, safe, and reliable EV service you can trust</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Warranty Information */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Warranty Protection</h2>
              <p className="text-xl text-gray-600 mb-8">
                We stick to manufacturer specifications, so at The Garage Preston, you get dealer-standard 
                EV repairs but at independent prices.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="text-3xl text-green-600 mb-2">🛡️</div>
                  <h3 className="font-bold text-gray-800 mb-2">Warranty Safe</h3>
                  <p className="text-gray-600 text-sm">Service that maintains your manufacturer's warranty</p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="text-3xl text-blue-600 mb-2">💰</div>
                  <h3 className="font-bold text-gray-800 mb-2">Independent Pricing</h3>
                  <p className="text-gray-600 text-sm">Competitive rates without compromising on quality</p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="text-3xl text-purple-600 mb-2">📋</div>
                  <h3 className="font-bold text-gray-800 mb-2">Digital Records</h3>
                  <p className="text-gray-600 text-sm">Complete digital service history maintained</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Service Your EV or Hybrid?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Contact our certified EV technicians today for professional electric and hybrid vehicle servicing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:01772729255" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
                📞 Call 01772 729255
              </a>
              <Link href="/contact-us" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-300">
                Book EV Service Online
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
