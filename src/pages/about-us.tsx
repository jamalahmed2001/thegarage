import Head from "next/head";
import Link from "next/link";

export default function AboutUs() {
  const values = [
    {
      title: "Quality Workmanship",
      description: "We take pride in delivering the highest quality repairs and services, using only the best parts and materials.",
      icon: "⚡"
    },
    {
      title: "Honest Service",
      description: "Transparency is at the heart of everything we do. We provide honest assessments and fair pricing.",
      icon: "🤝"
    },
    {
      title: "Customer Focus", 
      description: "Your satisfaction is our priority. We go above and beyond to exceed your expectations.",
      icon: "❤️"
    },
    {
      title: "Continuous Learning",
      description: "We stay up-to-date with the latest automotive technologies and training to serve you better.",
      icon: "📚"
    }
  ];

  const milestones = [
    {
      year: "2010",
      title: "Garage Established",
      description: "The Garage Preston was founded with a vision to provide honest, reliable automotive services to the Preston community."
    },
    {
      year: "2015",
      title: "RAC Approval",
      description: "Achieved RAC-Approved Garage status, making us the only RAC-approved independent garage in Preston."
    },
    {
      year: "2018",
      title: "EV Specialist Training",
      description: "Invested in advanced EV and hybrid vehicle training and equipment to serve the growing electric vehicle market."
    },
    {
      year: "2020",
      title: "DPF Doctor Member",
      description: "Became a certified DPF Doctor member garage, specializing in diesel particulate filter services."
    },
    {
      year: "2022",
      title: "Wet Belt Specialists",
      description: "Developed expertise in wet belt timing systems, particularly for Ford, Peugeot, and Citroën vehicles."
    },
    {
      year: "Today",
      title: "Leading Independent Garage",
      description: "Proud to be Preston's most trusted independent garage with a team of expert technicians and state-of-the-art equipment."
    }
  ];

  return (
    <>
      <Head>
        <title>About Us - The Garage Preston</title>
        <meta name="description" content="Learn about The Garage Preston - Preston's leading independent garage. RAC-approved, expert technicians, and committed to honest, quality automotive services since 2010." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3 border-b border-gray-200">
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <Link href="/" className="hover:text-blue-900">HOME</Link>
              <Link href="/about-us" className="text-blue-900 font-semibold">ABOUT US</Link>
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
            <h1 className="text-5xl font-bold mb-6">About The Garage Preston</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Preston's most trusted independent garage, providing honest, professional automotive services 
              with a commitment to quality and customer satisfaction since 2010.
            </p>
          </div>
        </section>

        {/* Main Story */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  <strong>Our extensive experience across a comprehensive range of maintenance, repairs, and servicing 
                  makes The Garage Preston one of the leading independent garages in Preston and the surrounding areas.</strong>
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  From our workshop in Preston, our friendly team offers specialist ADAS calibration, ECU remapping 
                  and engine tuning alongside other high-quality services such as DPF cleaning and Class 4 MOTs for 
                  most makes and models. The Garage Preston are also Wet Belt specialists.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  With a reputation for being a reliable, friendly, and professional company to deal with, The Garage 
                  Preston has the added status of being an RAC Approved Garage, which ensures that we always operate 
                  at the highest level. We welcome new and returning customers alike.
                </p>
                <Link href="/contact-us" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
                  Get in Touch
                </Link>
              </div>
              
              <div className="bg-gray-100 p-8 rounded-lg">
                <div className="text-center">
                  <div className="text-6xl text-blue-600 mb-4">🏆</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">RAC Approved Garage</h3>
                  <p className="text-gray-600 mb-4">
                    We are proud to have an accreditation with the RAC, one of Great Britain's longest-established 
                    motoring organisations.
                  </p>
                  <p className="text-gray-600">
                    The Garage Preston is the only garage in Preston with 'RAC-Approved' status, which means we comply 
                    with strict codes of practice and service quality.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Values</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                These core values guide everything we do and shape our commitment to exceptional service
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 text-center">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company Timeline */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Journey</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Over the years, we've grown and evolved to become Preston's most trusted automotive service provider
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="flex-shrink-0 w-24 h-24 bg-blue-600 text-white rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold">{milestone.year}</span>
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-20 bg-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Certifications</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Professional accreditations that demonstrate our commitment to quality and excellence
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg text-center shadow-sm">
                <div className="text-5xl text-orange-600 mb-4">🏆</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">RAC Approved</h3>
                <p className="text-gray-600">
                  The only RAC-approved independent garage in Preston, assessed annually to maintain high standards.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-lg text-center shadow-sm">
                <div className="text-5xl text-green-600 mb-4">🌱</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">DPF Doctor</h3>
                <p className="text-gray-600">
                  Member of the national network of DPF specialists, helping protect the environment.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-lg text-center shadow-sm">
                <div className="text-5xl text-blue-600 mb-4">⚡</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">EV Certified</h3>
                <p className="text-gray-600">
                  Qualified technicians with specialized training in electric and hybrid vehicle systems.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose The Garage Preston?</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <span className="text-xl">✓</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Independent Pricing</h3>
                    <p className="text-gray-600">Competitive rates without the main dealer premium, while maintaining quality standards.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <span className="text-xl">✓</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Local Expertise</h3>
                    <p className="text-gray-600">Deep understanding of local driving conditions and customer needs in Preston.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <span className="text-xl">✓</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Personal Service</h3>
                    <p className="text-gray-600">Family-run business with a personal touch and genuine care for every customer.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <span className="text-xl">✓</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Latest Technology</h3>
                    <p className="text-gray-600">Investment in cutting-edge diagnostic equipment and training for modern vehicles.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-blue-900 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Experience the Difference?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied customers who trust The Garage Preston for all their automotive needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:01772729255" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
                📞 Call 01772 729255
              </a>
              <Link href="/contact-us" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors duration-300">
                Contact Us Today
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
