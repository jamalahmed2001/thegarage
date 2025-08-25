import Head from "next/head";
import Link from "next/link";

export default function CarRepairsServices() {
  const services = [
    {
      name: "ADAS Calibration",
      description: "Advanced Driver Assistance Systems calibration and configuration"
    },
    {
      name: "AdBlue Repairs", 
      description: "Diesel exhaust fluid system diagnostics and repairs"
    },
    {
      name: "Airbag Repairs",
      description: "Professional airbag system diagnostics and repairs"
    },
    {
      name: "Auto Electrics",
      description: "Complete automotive electrical system services"
    },
    {
      name: "Automatic Gearbox Servicing",
      description: "Transmission fluid changes and gearbox maintenance"
    },
    {
      name: "Breakdown Recovery",
      description: "24/7 breakdown recovery and roadside assistance"
    },
    {
      name: "Car Air Conditioning",
      description: "A/C system repairs, re-gassing, and maintenance"
    },
    {
      name: "Car Batteries",
      description: "Battery testing, replacement, and charging services"
    },
    {
      name: "Car Brakes",
      description: "Brake pad replacement, disc servicing, and brake fluid changes"
    },
    {
      name: "Car Collection & Delivery",
      description: "Convenient vehicle collection and delivery service"
    },
    {
      name: "Car Diagnostics",
      description: "Advanced computer diagnostics for all vehicle systems"
    },
    {
      name: "Car Exhausts",
      description: "Exhaust system repairs, replacements, and emissions testing"
    },
    {
      name: "Car Lights",
      description: "Headlight, taillight, and indicator repairs and replacements"
    },
    {
      name: "Car Safety Checks",
      description: "Comprehensive vehicle safety inspections"
    },
    {
      name: "Car Servicing",
      description: "Full and interim servicing for all makes and models"
    },
    {
      name: "Car Tyres",
      description: "Tyre fitting, balancing, and pressure monitoring"
    },
    {
      name: "Car Welding",
      description: "Professional welding and bodywork repairs"
    },
    {
      name: "Carbon Cleaning",
      description: "Engine carbon cleaning to improve performance"
    },
    {
      name: "Clutch Replacement",
      description: "Complete clutch system repairs and replacements"
    },
    {
      name: "DPF Cleaning",
      description: "Diesel Particulate Filter cleaning and regeneration"
    },
    {
      name: "ECU Remapping",
      description: "Engine control unit remapping for improved performance"
    },
    {
      name: "Engine Management",
      description: "Engine fault diagnosis and management system repairs"
    },
    {
      name: "Engine Tuning",
      description: "Performance tuning and optimization services"
    },
    {
      name: "Fuel System Cleaning",
      description: "Fuel injector and system cleaning services"
    },
    {
      name: "Gearbox Repairs",
      description: "Manual and automatic gearbox repair services"
    },
    {
      name: "Injector Cleaning",
      description: "Professional fuel injector cleaning and testing"
    },
    {
      name: "Locking Wheel Nut Removal",
      description: "Safe removal of damaged or lost locking wheel nuts"
    },
    {
      name: "Mechanical Repairs",
      description: "General mechanical repairs for all vehicle systems"
    },
    {
      name: "MOT Testing",
      description: "Official MOT testing and pre-MOT inspections"
    },
    {
      name: "NOx Sensor Repair",
      description: "Nitrogen oxide sensor diagnostics and replacement"
    },
    {
      name: "Oil Changes",
      description: "Regular oil and filter changes using quality lubricants"
    },
    {
      name: "Parking Sensors",
      description: "Installation and repair of parking sensor systems"
    },
    {
      name: "Steering",
      description: "Power steering repairs and wheel alignment services"
    },
    {
      name: "Suspension",
      description: "Shock absorber, spring, and suspension component repairs"
    },
    {
      name: "Timing Belts / Cambelts",
      description: "Timing belt replacement and engine timing services"
    },
    {
      name: "Turbo Cleaning",
      description: "Turbocharger cleaning and maintenance services"
    },
    {
      name: "Tyre Repairs",
      description: "Puncture repairs and tyre maintenance"
    },
    {
      name: "Valeting",
      description: "Professional vehicle cleaning and detailing services"
    },
    {
      name: "Van Repairs & Servicing",
      description: "Specialized van and commercial vehicle services"
    },
    {
      name: "Wet Belt Specialists",
      description: "Expert wet belt timing system services"
    },
    {
      name: "Wheel Alignment",
      description: "Precision wheel alignment and tracking services"
    },
    {
      name: "Wheel Balancing",
      description: "Professional wheel balancing for smooth driving"
    },
    {
      name: "Windscreen Repairs",
      description: "Windscreen chip repairs and replacements"
    }
  ];

  return (
    <>
      <Head>
        <title>Car Repairs & Services - The Garage Preston</title>
        <meta name="description" content="Comprehensive car repairs and automotive services in Preston. From MOT testing to engine diagnostics, we provide expert vehicle maintenance and repair services." />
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
              <Link href="/car-repairs-services" className="text-blue-900 font-bold border-b-2 border-blue-600 pb-1">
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
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">Car Repairs & Services</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Complete automotive repair and maintenance services in Preston. Our expert technicians provide 
              professional solutions for all your vehicle needs with quality workmanship and competitive prices.
            </p>
            <Link href="/contact-us" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
              Book Your Service Today
            </Link>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Complete Service Range</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From routine maintenance to complex repairs, we offer a comprehensive range of automotive services 
                to keep your vehicle running safely and efficiently.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border-l-4 border-blue-600">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.name}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <button className="text-blue-600 hover:text-blue-800 font-medium">
                    Learn More →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose The Garage Preston?</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">🏆</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">RAC Approved</h3>
                <p className="text-gray-600">The only RAC-approved garage in Preston, ensuring highest quality standards.</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">👨‍🔧</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Expert Technicians</h3>
                <p className="text-gray-600">Highly qualified technicians with years of experience in automotive repair.</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">⚡</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Latest Equipment</h3>
                <p className="text-gray-600">State-of-the-art diagnostic equipment and tools for accurate repairs.</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">💯</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Quality Guarantee</h3>
                <p className="text-gray-600">All work comes with our comprehensive warranty for complete peace of mind.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-blue-900 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Book Your Service?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Contact us today to schedule your vehicle service or repair. Our friendly team is here to help 
              with all your automotive needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:01772729255" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
                📞 Call 01772 729255
              </a>
              <Link href="/contact-us" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors duration-300">
                Contact Us Online
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
