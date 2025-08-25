import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <title>The Garage Preston - Award Winning Independent Vehicle Specialists</title>
        <meta name="description" content="Preston's premier independent garage. Award winning specialists in vehicle servicing, diagnostics, MOT testing and repairs for all makes and models. Family business since 2010." />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      {/* Top Header Bar */}
      <div className="bg-red-600 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <span className="font-medium">Preston&apos;s Premier Independent Vehicle Specialists</span>
          <div className="flex items-center gap-4">
            <span>Call us:</span>
            <a href="tel:01772426814" className="font-bold text-white hover:text-red-200 transition-colors underline">
              01772 426814
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-gray-900 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="bg-red-600 px-4 py-2 rounded">
                <span className="text-white font-bold text-xl">THE GARAGE</span>
              </div>
              <span className="text-white ml-3 text-lg font-medium">PRESTON</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="#home" className="text-white hover:text-red-500 transition-colors font-medium">Home</Link>
              <Link href="#services" className="text-white hover:text-red-500 transition-colors font-medium">Services</Link>
              <Link href="#about" className="text-white hover:text-red-500 transition-colors font-medium">Our Team</Link>
              <Link href="#contact" className="text-white hover:text-red-500 transition-colors font-medium">Contact</Link>
            </div>
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="text-white hover:text-red-500 transition-colors">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main id="home" className="min-h-screen bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="1"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="text-center mb-16">
            {/* Award Badges */}
            <div className="flex justify-center items-center gap-4 mb-8">
              <div className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-bold text-sm border-2 border-yellow-400">
                BEST GARAGE
              </div>
              <div className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-bold text-sm border-2 border-yellow-400">
                PRESTON 2024
              </div>
            </div>

            <div className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold text-lg inline-block mb-6">
              AWARD WINNING
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              INDEPENDENT VEHICLE SPECIALISTS<br />
              <span className="text-red-500">IN PRESTON</span>
          </h1>

            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Family business you can trust. Professional, high quality service with dealer-level diagnostics and genuine parts. Your genuine alternative to main dealers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link 
                href="#services"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold transition-colors text-center shadow-lg"
              >
                View our services
              </Link>
            <Link
                href="#contact"
                className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-lg font-bold transition-colors text-center shadow-lg"
              >
                Book in your vehicle
              </Link>
            </div>
          </div>

          {/* Key Services Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gray-800 p-8 rounded-lg text-center hover:bg-gray-750 transition-colors border border-gray-700">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">🔧</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Servicing</h3>
              <p className="text-gray-300 leading-relaxed">
                We only fit genuine parts, quality engine oils and approved fluids to help your vehicle maintain optimum performance and reliability.
              </p>
            </div>
            
            <div className="bg-gray-800 p-8 rounded-lg text-center hover:bg-gray-750 transition-colors border border-gray-700">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">💻</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Diagnostics & Repairs</h3>
              <p className="text-gray-300 leading-relaxed">
                Advanced diagnostic equipment and dealer-level technology to identify and repair any vehicle issues with precision.
              </p>
            </div>
            
            <div className="bg-gray-800 p-8 rounded-lg text-center hover:bg-gray-750 transition-colors border border-gray-700">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">🏆</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">All Makes & Models</h3>
              <p className="text-gray-300 leading-relaxed">
                Comprehensive service for all vehicle makes and models with manufacturer-approved procedures and warranty protection.
              </p>
            </div>
          </div>
        </div>

        {/* Comprehensive Services Section */}
        <section id="services" className="bg-white py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Professional automotive services with dealer-level diagnostics, state-of-the-art equipment and highly trained experienced technicians. We are your genuine alternative to main dealers.
              </p>
            </div>

            {/* Featured Services */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {/* Servicing */}
              <div className="bg-gray-50 rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-red-600">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-3xl">🔧</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Servicing</h3>
                <p className="text-gray-700 mb-6 text-center leading-relaxed">
                  We only fit genuine parts, premium engine oils and approved fluids and lubricants to help your vehicle maintain optimum performance and reliability.
                </p>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center"><span className="text-red-600 mr-2">✓</span> Basic, Full & Major Services</li>
                  <li className="flex items-center"><span className="text-red-600 mr-2">✓</span> Digital Health Reports</li>
                  <li className="flex items-center"><span className="text-red-600 mr-2">✓</span> 12-Month Warranty</li>
                  <li className="flex items-center"><span className="text-red-600 mr-2">✓</span> Service Reminder System</li>
                </ul>
              </div>

              {/* Diagnostics */}
              <div className="bg-gray-50 rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-red-600">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-3xl">💻</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Advanced Diagnostics</h3>
                <p className="text-gray-700 mb-6 text-center leading-relaxed">
                  Dealer-level diagnostic equipment and technology to quickly identify and resolve engine, transmission and electrical system issues.
                </p>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center"><span className="text-red-600 mr-2">✓</span> Engine Management Systems</li>
                  <li className="flex items-center"><span className="text-red-600 mr-2">✓</span> ABS & Airbag Diagnostics</li>
                  <li className="flex items-center"><span className="text-red-600 mr-2">✓</span> Transmission Diagnostics</li>
                  <li className="flex items-center"><span className="text-red-600 mr-2">✓</span> DPF Regeneration</li>
                </ul>
              </div>

              {/* MOT Testing */}
              <div className="bg-gray-50 rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-red-600">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-3xl">🔍</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">MOT Testing</h3>
                <p className="text-gray-700 mb-6 text-center leading-relaxed">
                  Official MOT testing center with DVSA certified technicians. Comprehensive safety and roadworthiness testing.
                </p>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center"><span className="text-red-600 mr-2">✓</span> Class 4 Vehicles</li>
                  <li className="flex items-center"><span className="text-red-600 mr-2">✓</span> Digital Certificates</li>
                  <li className="flex items-center"><span className="text-red-600 mr-2">✓</span> Same-Day Results</li>
                  <li className="flex items-center"><span className="text-red-600 mr-2">✓</span> Free 10-Day Re-test</li>
                </ul>
              </div>
            </div>

            {/* Additional Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Brakes */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200">
                <div className="text-red-600 text-3xl mb-4 text-center">🚗</div>
                <h4 className="text-lg font-bold text-gray-900 mb-3 text-center">Brake Services</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Brake pad & disc replacement</li>
                  <li>• Brake fluid changes</li>
                  <li>• System diagnostics</li>
                  <li>• Handbrake adjustments</li>
                </ul>
              </div>

              {/* Clutch */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200">
                <div className="text-red-600 text-3xl mb-4 text-center">⚙️</div>
                <h4 className="text-lg font-bold text-gray-900 mb-3 text-center">Clutch Services</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Clutch replacement</li>
                  <li>• Flywheel services</li>
                  <li>• Hydraulic systems</li>
                  <li>• Performance upgrades</li>
                </ul>
              </div>

              {/* Exhaust */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200">
                <div className="text-red-600 text-3xl mb-4 text-center">🏭</div>
                <h4 className="text-lg font-bold text-gray-900 mb-3 text-center">Exhaust Systems</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Exhaust replacement</li>
                  <li>• Catalytic converters</li>
                  <li>• Emissions testing</li>
                  <li>• Performance systems</li>
                </ul>
              </div>

              {/* Suspension */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200">
                <div className="text-red-600 text-3xl mb-4 text-center">🔩</div>
                <h4 className="text-lg font-bold text-gray-900 mb-3 text-center">Suspension</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Shock absorber replacement</li>
                  <li>• Spring services</li>
                  <li>• Suspension diagnostics</li>
                  <li>• Geometry correction</li>
                </ul>
              </div>

              {/* Air Conditioning */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200">
                <div className="text-red-600 text-3xl mb-4 text-center">❄️</div>
                <h4 className="text-lg font-bold text-gray-900 mb-3 text-center">Air Conditioning</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• A/C system diagnostics</li>
                  <li>• Re-gassing services</li>
                  <li>• Leak detection</li>
                  <li>• System sanitization</li>
                </ul>
              </div>

              {/* Tyres */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200">
                <div className="text-red-600 text-3xl mb-4 text-center">⚫</div>
                <h4 className="text-lg font-bold text-gray-900 mb-3 text-center">Tyres & Wheels</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Tyre fitting & balancing</li>
                  <li>• Wheel alignment</li>
                  <li>• Puncture repairs</li>
                  <li>• TPMS services</li>
                </ul>
              </div>

              {/* Timing Belt */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200">
                <div className="text-red-600 text-3xl mb-4 text-center">🔗</div>
                <h4 className="text-lg font-bold text-gray-900 mb-3 text-center">Timing Belts</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Timing belt replacement</li>
                  <li>• Water pump services</li>
                  <li>• Tensioner replacement</li>
                  <li>• Engine timing</li>
                </ul>
              </div>

              {/* Electrical */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200">
                <div className="text-red-600 text-3xl mb-4 text-center">⚡</div>
                <h4 className="text-lg font-bold text-gray-900 mb-3 text-center">Electrical</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Battery testing</li>
                  <li>• Alternator services</li>
                  <li>• Starter motor repair</li>
                  <li>• Wiring diagnostics</li>
                </ul>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-16">
              <div className="bg-gray-900 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-white mb-4">Ready to Book Your Service?</h3>
                <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                  Contact us today for a professional service with dealer-level expertise at independent prices.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link 
                    href="tel:01772426814"
                    className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold transition-colors inline-flex items-center justify-center"
                  >
                    📞 Call 01772 426814
            </Link>
            <Link
                    href="#contact"
                    className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-lg font-bold transition-colors"
                  >
                    Book Online
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="bg-gray-900 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Independent Vehicle Specialists in Preston</h2>
              <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                We are a family business you can trust and pride ourselves on providing our customers with a professional, high quality service.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Business Story */}
              <div>
                <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm inline-block mb-6">
                  ESTABLISHED 2010
                </div>
                <h3 className="text-3xl font-bold text-white mb-6">Preston&apos;s Trusted Independent Garage</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Since opening our doors in 2010, we have been delighted to see our client base continually grow, 
                  attracting customers from all over Lancashire and beyond. Our knowledge, expertise and continuous 
                  investment in training, tooling and equipment has seen our business thrive.
                </p>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  We have established ourselves as a leading independent vehicle specialist in Preston. With dealer-level 
                  diagnostics, support and technology we are your genuine alternative to a main dealer - but with the 
                  personal service and competitive pricing of an independent garage.
                </p>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  Our experienced, highly trained and passionate team care about your car or van as much as you do. 
                  We will strive to provide the highest standards of service and workmanship.
                </p>

                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-500 mb-2">14+</div>
                    <div className="text-gray-300 text-sm">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-500 mb-2">5000+</div>
                    <div className="text-gray-300 text-sm">Happy Customers</div>
                  </div>
                </div>
              </div>

              {/* Credentials & Expertise */}
              <div>
                <div className="bg-gray-800 rounded-xl p-8">
                  <h4 className="text-2xl font-bold text-white mb-6">Our Expertise & Credentials</h4>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <span className="text-white text-xl">🎓</span>
                      </div>
                      <div>
                        <h5 className="font-bold text-white mb-2">Qualified Technicians</h5>
                        <p className="text-gray-300 text-sm">
                          Our team consists of highly trained and experienced professionals with varying backgrounds 
                          including manufacturer-trained technicians and automotive engineering graduates.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <span className="text-white text-xl">🔬</span>
                      </div>
                      <div>
                        <h5 className="font-bold text-white mb-2">Advanced Equipment</h5>
                        <p className="text-gray-300 text-sm">
                          Investment in dealer-level diagnostic software, advanced diagnostic equipment and 
                          an inventory of specialist tools for all vehicle makes and models.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <span className="text-white text-xl">🏅</span>
                      </div>
                      <div>
                        <h5 className="font-bold text-white mb-2">Industry Recognition</h5>
                        <p className="text-gray-300 text-sm">
                          Proud members of industry bodies and accreditation schemes, ensuring we operate 
                          to the highest standards and offer peace of mind for customers.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <span className="text-white text-xl">🛡️</span>
                      </div>
                      <div>
                        <h5 className="font-bold text-white mb-2">Quality Guarantee</h5>
                        <p className="text-gray-300 text-sm">
                          All our work comes with comprehensive warranties and we use only genuine parts 
                          and quality oils to ensure your vehicle maintains optimal performance.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Awards Section */}
            <div className="mt-16 text-center">
              <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl p-8">
                <h3 className="text-3xl font-bold text-white mb-4">The Garage Preston - Award Winning Service</h3>
                <p className="text-red-100 mb-6 max-w-3xl mx-auto">
                  We are extremely proud of our achievements and building on our success year after year. 
                  Recognition from industry bodies and customers alike drives us to maintain the highest standards.
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8">
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-gray-900">★★★★★</div>
                    <div className="text-sm text-gray-600">Customer Rating</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-gray-900">2024</div>
                    <div className="text-sm text-gray-600">Best Garage Preston</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-gray-900">98%</div>
                    <div className="text-sm text-gray-600">Customer Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-white py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Get In Touch</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Ready to experience professional vehicle care? Contact us today to book your service or get expert advice.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white text-xl">📞</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Phone</h4>
                      <a href="tel:01772426814" className="text-red-600 hover:text-red-700 font-medium">
                        01772 426814
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white text-xl">✉️</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Email</h4>
                      <a href="mailto:info@thegaragepreston.co.uk" className="text-red-600 hover:text-red-700 font-medium">
                        info@thegaragepreston.co.uk
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white text-xl">📍</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Address</h4>
                      <p className="text-gray-600">
                        123 Automotive Lane<br />
                        Preston, Lancashire<br />
                        PR1 2AB
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                  <h4 className="font-bold text-gray-900 mb-4">Opening Hours</h4>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex justify-between">
                      <span>Monday - Friday:</span>
                      <span className="font-medium">08:00 - 17:30</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday:</span>
                      <span className="font-medium">08:00 - 13:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday:</span>
                      <span className="font-medium">Closed</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Book Your Service</h3>
                <div className="bg-gray-50 rounded-lg p-6">
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                      <input 
                        type="tel" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        placeholder="Your phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                      <input 
                        type="email" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        placeholder="Your email address"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Details</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        placeholder="Make, model, year (e.g. Ford Focus 2020)"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Service Required</label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500">
                        <option>Please select a service</option>
                        <option>Full Service</option>
                        <option>MOT Test</option>
                        <option>Diagnostics</option>
                        <option>Brake Service</option>
                        <option>Clutch Repair</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Additional Information</label>
                      <textarea 
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        placeholder="Tell us about any specific issues or requirements..."
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg transition-colors"
                    >
                      Send Booking Request
                    </button>
                  </form>
                  <p className="text-xs text-gray-500 mt-4">
                    * Required fields. We&apos;ll contact you within 24 hours to confirm your booking.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center mb-4">
                  <div className="bg-red-600 px-4 py-2 rounded">
                    <span className="text-white font-bold text-xl">THE GARAGE</span>
                  </div>
                  <span className="text-white ml-3 text-lg font-medium">PRESTON</span>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Preston&apos;s premier independent vehicle specialists. Award-winning family business providing 
                  professional automotive services with dealer-level expertise at independent prices.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                    <span className="text-2xl">📘</span>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                    <span className="text-2xl">🐦</span>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                    <span className="text-2xl">📷</span>
                  </a>
                </div>
              </div>

              {/* Services */}
              <div>
                <h4 className="font-bold text-white mb-4">Services</h4>
                <ul className="text-gray-300 space-y-2 text-sm">
                  <li><a href="#services" className="hover:text-red-500 transition-colors">Vehicle Servicing</a></li>
                  <li><a href="#services" className="hover:text-red-500 transition-colors">MOT Testing</a></li>
                  <li><a href="#services" className="hover:text-red-500 transition-colors">Diagnostics</a></li>
                  <li><a href="#services" className="hover:text-red-500 transition-colors">Brake Services</a></li>
                  <li><a href="#services" className="hover:text-red-500 transition-colors">Clutch Repairs</a></li>
                  <li><a href="#services" className="hover:text-red-500 transition-colors">All Services</a></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-bold text-white mb-4">Contact</h4>
                <ul className="text-gray-300 space-y-2 text-sm">
                  <li>📞 <a href="tel:01772426814" className="hover:text-red-500 transition-colors">01772 426814</a></li>
                  <li>✉️ <a href="mailto:info@thegaragepreston.co.uk" className="hover:text-red-500 transition-colors">Email Us</a></li>
                  <li>📍 123 Automotive Lane, Preston PR1 2AB</li>
                  <li>🕒 Mon-Fri: 08:00-17:30</li>
                  <li>🕒 Sat: 08:00-13:00</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-8 pt-8 text-center">
              <p className="text-gray-400 text-sm">
                © 2024 The Garage Preston Ltd. All rights reserved. 
                <span className="mx-2">|</span>
                <a href="#" className="hover:text-red-500 transition-colors">Privacy Policy</a>
                <span className="mx-2">|</span>
                <a href="#" className="hover:text-red-500 transition-colors">Terms of Service</a>
              </p>
              <p className="text-gray-500 text-xs mt-2">
                Professional vehicle servicing and repairs in Preston, Lancashire
              </p>
          </div>
        </div>
        </footer>
      </main>
    </>
  );
}
