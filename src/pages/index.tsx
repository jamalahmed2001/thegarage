import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <title>The Garage Preston - Car Repairs, Servicing & MOT Testing</title>
        <meta name="description" content="Professional car repairs, servicing, MOT testing and automotive services in Preston. Expert technicians, competitive prices, and quality service you can trust." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          {/* Top bar with contact info */}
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

          {/* Main navigation */}
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-blue-900">
                <div className="flex flex-col">
                  <span className="text-sm">THE GARAGE</span>
                  <span className="border-b-2 border-blue-600 pb-1">PRESTON</span>
                </div>
              </div>
            </div>
            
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
        <section 
          className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 min-h-[70vh] flex items-center"
          style={{
            backgroundImage: `linear-gradient(rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.8)), url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect fill="%23334155" width="1200" height="800"/><path fill="%23475569" d="M0 400c100-50 250-100 400-50s300 100 400 50s300-100 400-50v400H0z"/></svg>')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="container mx-auto px-4 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-white">
                <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  <span className="text-blue-400">MOT TESTING</span>
                </h1>
                <p className="text-xl lg:text-2xl mb-8 text-gray-200">
                  MOT Testing at The Garage Preston
                </p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-300 shadow-lg">
                  MOT TESTING →
                </button>
              </div>
              
              {/* Car silhouette placeholder */}
              <div className="hidden lg:flex justify-center items-center">
                <div className="w-96 h-64 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-2xl flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-6xl mb-4">🚗</div>
                    <p className="text-lg font-semibold">Professional Car Services</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Scroll indicator dots */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
          </div>
        </section>

        {/* Services Overview Bar */}
        <section className="bg-gray-100 py-4">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-center">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-800 text-sm">CAR SERVICING</h3>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-800 text-sm">WET BELT SPECIALISTS</h3>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-800 text-sm">DPF CLEANING</h3>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-800 text-sm">ADBLUE REPAIRS</h3>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-800 text-sm">EV & HYBRID</h3>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-800 text-sm">PSA GROUP & NISSAN</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Main Services Grid */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              
              {/* Book MOT */}
              <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">M</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">BOOK MOT</h3>
                <p className="text-gray-600 mb-6">
                  Book your MOT online with The Garage Preston, it's really simple...
                </p>
                <button className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300">
                  Book MOT →
                </button>
              </div>

              {/* Book Service */}
              <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-green-600 rounded-full mx-auto flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">S</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">BOOK SERVICE</h3>
                <p className="text-gray-600 mb-6">
                  Book your service online with The Garage Preston, it's just a click away...
                </p>
                <button className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300">
                  Book Service →
                </button>
              </div>

              {/* Book Repairs */}
              <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-red-600 rounded-full mx-auto flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">R</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">BOOK REPAIRS</h3>
                <p className="text-gray-600 mb-6">
                  Book your car repairs at The Garage Preston...
                </p>
                <button className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300">
                  Book Repairs →
                </button>
              </div>

              {/* Enquiry */}
              <div className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-purple-600 rounded-full mx-auto flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">E</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">ENQUIRY</h3>
                <p className="text-gray-600 mb-6">
                  Get in contact with The Garage Preston, we are happy to help...
                </p>
                <button className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300">
                  Get in Touch →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold text-gray-800 mb-8">
                The Garage Preston offer Garage Services in Preston
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                <strong>Our extensive experience across a comprehensive range of maintenance, repairs, and servicing makes The Garage Preston one of the leading independent garages in Preston and the surrounding areas.</strong>
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                From our workshop in Preston, our friendly team offers specialist ADAS calibration, ECU remapping and engine tuning alongside other high-quality services such as DPF cleaning and Class 4 MOTs for most makes and models. The Garage Preston are also Wet Belt specialists.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                With a reputation for being a reliable, friendly, and professional company to deal with, The Garage Preston has the added status of being an RAC Approved Garage, which ensures that we always operate at the highest level. We welcome new and returning customers alike.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
                More About Us →
              </button>
            </div>
          </div>
        </section>

        {/* Wet Belt Specialists Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 mb-6">Wet Belt Specialists</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  <strong>The Garage Preston is your local, independent Wet Belt specialist in Preston.</strong>
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Wet belts have now become popular with manufacturers such as Ford, Peugeot, and Citroen – advantages include being lighter, creating lower friction, improved fuel efficiency and reduced exhaust emissions. Designed initially with a life expectancy of around 150,000 miles, or up to ten years, it is not uncommon for wet belts to fail much sooner – sometimes as early as 30,000 miles.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  With this in mind, The Garage Preston are pleased to offer advice about the condition of your vehicle's wet belt, especially after its mileage hits around 30,000 miles, by providing an honest appraisal of its condition for your complete peace of mind. You could be avoiding a potentially expensive repair bill.
                </p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
                  More Info →
                </button>
              </div>
              <div className="bg-blue-50 p-8 rounded-lg">
                <div className="text-center">
                  <div className="text-6xl text-blue-600 mb-4">⚙️</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Wet Belt Services</h3>
                  <p className="text-gray-600">Expert diagnostics and replacement services for wet belt systems</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Testimonials */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">What our customers think...</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-800 mb-4">Fixed my campervan problems</h3>
                <p className="text-gray-600 mb-4">
                  "Had problems with my campervan which a couple of local garages couldn't fix. I was recommended The Garage Preston..."
                </p>
                <p className="text-sm text-blue-600 font-semibold">Alan Martin</p>
                <button className="text-blue-600 text-sm hover:underline mt-2">Read More →</button>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-800 mb-4">Excellent service</h3>
                <p className="text-gray-600 mb-4">
                  "Excellent service 👏"
                </p>
                <p className="text-sm text-blue-600 font-semibold">Jess Foster</p>
                <button className="text-blue-600 text-sm hover:underline mt-2">Read More →</button>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-800 mb-4">Customer service at its very best</h3>
                <p className="text-gray-600 mb-4">
                  "The mark of a really good business is how it deals with things that don't go exactly to plan and let's face it..."
                </p>
                <p className="text-sm text-blue-600 font-semibold">Nigel Davey</p>
                <button className="text-blue-600 text-sm hover:underline mt-2">Read More →</button>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-800 mb-4">Always do a good job</h3>
                <p className="text-gray-600 mb-4">
                  "Excellent garage, always do a good job. I have used them for a long time, always reasonable price, highly..."
                </p>
                <p className="text-sm text-blue-600 font-semibold">Geoffrey Foxall</p>
                <button className="text-blue-600 text-sm hover:underline mt-2">Read More →</button>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-800 mb-4">I won't have anyone else work on my car</h3>
                <p className="text-gray-600 mb-4">
                  "Have been dealing with Dave and Peter for about 5 years. I own an Audi S4 and all work done on the car has..."
                </p>
                <p className="text-sm text-blue-600 font-semibold">Peter Pink</p>
                <button className="text-blue-600 text-sm hover:underline mt-2">Read More →</button>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-800 mb-4">Great service and friendly staff</h3>
                <p className="text-gray-600 mb-4">
                  "Great service and friendly staff. Detailed breakdown of what they did."
                </p>
                <p className="text-sm text-blue-600 font-semibold">Go The Team</p>
                <button className="text-blue-600 text-sm hover:underline mt-2">Read More →</button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact and Location */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Location</h2>
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Find Us</h3>
                  <div className="text-gray-600 space-y-2">
                    <p>174a Preston Street</p>
                    <p>Preston</p>
                    <p>Lancashire</p>
                    <p>PR2 2AY</p>
                    <p className="font-semibold text-blue-600">📞 01772 729255</p>
                  </div>
                  <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-300">
                    Get Directions →
                  </button>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Opening Times</h3>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex justify-between">
                      <span>Monday</span>
                      <span>08:00 - 17:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tuesday</span>
                      <span>08:00 - 17:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Wednesday</span>
                      <span>08:00 - 17:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Thursday</span>
                      <span>08:00 - 17:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Friday</span>
                      <span>08:00 - 17:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="text-red-600">Closed</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="text-red-600">Closed</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RAC Approved and DPF Doctor */}
              <div className="space-y-12">
                <div className="bg-blue-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">RAC-Approved Garage</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    <strong>We are proud to have an accreditation with the RAC, one of Great Britain's longest-established motoring organisations and highly respected amongst many thousands of motorists.</strong>
                  </p>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    The Garage Preston is the only garage in Preston with 'RAC-Approved' status, which means we comply with the strict codes of practice and service quality required to achieve this membership, and we are assessed annually to ensure these standards are maintained.
                  </p>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-300">
                    Servicing →
                  </button>
                </div>

                <div className="bg-green-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">DPF Doctor</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    <strong>We are pleased to be a DPF Doctor member garage and part of the national network of specialists providing vital services to diesel vehicle owners while helping to protect our environment.</strong>
                  </p>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    A diesel particulate filter is designed to stop harmful pollutants from leaking into our atmosphere, so it's essential that it works effectively. A clean DPF will also significantly improve performance and fuel economy.
                  </p>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-300">
                    Read more →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Useful Links */}
            <div>
              <h3 className="text-xl font-bold mb-6">Useful Links</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Staff & Expertise</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Reviews</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>

            {/* Car Repairs & Services */}
            <div>
              <h3 className="text-xl font-bold mb-6">Car Repairs & Services</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">ADAS Calibration</a></li>
                <li><a href="#" className="hover:text-white transition-colors">AdBlue Repairs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Airbag Repairs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Auto Electrics</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Automatic Gearbox Servicing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Car Air Conditioning</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Car Batteries</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Car Brakes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Car Collection & Delivery</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Car Diagnostics</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Car Exhausts</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Car Repairs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Car Safety Checks</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Car Servicing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Car Tyres</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Clutch Replacement</a></li>
                <li><a href="#" className="hover:text-white transition-colors">DPF Cleaning</a></li>
                <li><a href="#" className="hover:text-white transition-colors">ECU Remapping</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Engine Management</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Engine Tuning</a></li>
                <li><a href="#" className="hover:text-white transition-colors">EV & Hybrid Repairs & Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ford Vehicle Specialists</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Fuel System Cleaning</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gearbox Repairs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Injector Cleaning</a></li>
                <li><a href="#" className="hover:text-white transition-colors">MOT</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Steering</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Suspension</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Timing Belts / Cambelts</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Valeting</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Van Repairs & Servicing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Wet Belt Specialists</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Wheel Alignment</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Wheel Balancing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">All Car Repairs & Services…</a></li>
              </ul>
            </div>

            {/* Car Servicing */}
            <div>
              <h3 className="text-xl font-bold mb-6">Car Servicing</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Audi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">BMW</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Citroen</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ford</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Nissan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Peugeot</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Vauxhall</a></li>
                <li><a href="#" className="hover:text-white transition-colors">VW</a></li>
                <li><a href="#" className="hover:text-white transition-colors">All Manufacturers…</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-bold mb-6">Contact Info</h3>
              <div className="text-gray-300 space-y-3">
                <div>
                  <p className="font-semibold text-white">The Garage Preston</p>
                  <p>174a Preston Street</p>
                  <p>Preston, Lancashire</p>
                  <p>PR2 2AY</p>
                </div>
                <div>
                  <p className="font-bold text-blue-400 text-lg">📞 01772 729255</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Opening Hours:</p>
                  <p>Mon-Fri: 08:00 - 17:00</p>
                  <p>Sat-Sun: Closed</p>
                </div>
                <div className="flex space-x-4 pt-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                    <span className="text-white font-bold">f</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">© The Garage Preston - 2025</p>
              <button className="mt-4 md:mt-0 text-sm text-gray-400 hover:text-white transition-colors">
                Update cookie settings
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}


