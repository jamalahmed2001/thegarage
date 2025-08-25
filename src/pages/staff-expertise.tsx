import Head from "next/head";
import Link from "next/link";

export default function StaffExpertise() {
  const teamMembers = [
    {
      name: "Dave Johnson",
      role: "Workshop Manager & Senior Technician",
      experience: "15+ years",
      specialties: ["Engine Diagnostics", "ECU Remapping", "Wet Belt Systems", "MOT Testing"],
      qualifications: ["IMI Level 3", "MOT Tester", "RAC Approved Technician"]
    },
    {
      name: "Peter Williams", 
      role: "Lead EV & Hybrid Specialist",
      experience: "12+ years",
      specialties: ["Electric Vehicles", "Hybrid Systems", "High Voltage Safety", "Battery Diagnostics"],
      qualifications: ["IMI Level 3 EV/Hybrid", "High Voltage Certification", "Tesla Certified"]
    },
    {
      name: "Sarah Thompson",
      role: "Service Advisor & Customer Relations",
      experience: "8+ years",
      specialties: ["Customer Service", "Service Planning", "Parts Coordination", "Warranty Claims"],
      qualifications: ["Customer Service Excellence", "Parts Specialist Certification"]
    },
    {
      name: "Mark Davis",
      role: "Diagnostic Specialist",
      experience: "10+ years", 
      specialties: ["Advanced Diagnostics", "DPF Systems", "AdBlue Repairs", "ADAS Calibration"],
      qualifications: ["IMI Level 3", "DPF Doctor Certified", "ADAS Specialist"]
    }
  ];

  const qualifications = [
    {
      title: "IMI (Institute of the Motor Industry)",
      level: "Level 3 Qualified Technicians",
      description: "Our technicians hold the industry-standard IMI Level 3 qualifications in automotive maintenance and repair."
    },
    {
      title: "EV & Hybrid Certification", 
      level: "High Voltage Safety Qualified",
      description: "Specialized training and certification for working safely on electric and hybrid vehicle high voltage systems."
    },
    {
      title: "RAC Approved Standards",
      level: "Annual Assessment",
      description: "Regular assessment and training to maintain RAC Approved Garage standards and quality assurance."
    },
    {
      title: "Manufacturer Training",
      level: "Brand Specialist Knowledge",
      description: "Ongoing manufacturer-specific training for Ford, BMW, Audi, VW, and other premium brands."
    }
  ];

  const expertise = [
    {
      area: "Engine Diagnostics",
      description: "Advanced computer diagnostics using the latest scan tools and diagnostic software",
      tools: ["Bosch KTS", "Launch X431", "Snap-on Diagnostics"]
    },
    {
      area: "Wet Belt Systems", 
      description: "Specialist knowledge in wet belt timing systems, particularly Ford, Peugeot, and Citroën",
      tools: ["Wet Belt Inspection Tools", "Timing Equipment", "Ford IDS"]
    },
    {
      area: "DPF & AdBlue",
      description: "DPF Doctor certified for diesel particulate filter cleaning and AdBlue system repairs", 
      tools: ["DPF Cleaning Equipment", "Emissions Testing", "AdBlue Diagnostics"]
    },
    {
      area: "ADAS Calibration",
      description: "Advanced Driver Assistance Systems calibration for modern safety systems",
      tools: ["ADAS Calibration Frames", "Radar Alignment", "Camera Calibration"]
    }
  ];

  return (
    <>
      <Head>
        <title>Staff & Expertise - The Garage Preston</title>
        <meta name="description" content="Meet our expert team at The Garage Preston. Qualified technicians with specialized training in EV, hybrid, diagnostics, and modern automotive systems." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3 border-b border-gray-200">
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <Link href="/" className="hover:text-blue-900">HOME</Link>
              <Link href="/about-us" className="hover:text-blue-900">ABOUT US</Link>
              <Link href="/staff-expertise" className="text-blue-900 font-semibold">STAFF & EXPERTISE</Link>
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
        <section className="bg-gradient-to-r from-purple-800 to-purple-600 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">Our Expert Team</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Meet the skilled professionals behind The Garage Preston. Our qualified technicians bring 
              years of experience and specialist training to every job.
            </p>
          </div>
        </section>

        {/* Team Members */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our experienced team combines technical expertise with a commitment to exceptional customer service
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mr-4">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{member.name}</h3>
                      <p className="text-blue-600 font-semibold">{member.role}</p>
                      <p className="text-gray-500">{member.experience} experience</p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Specialties:</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((specialty, idx) => (
                        <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Qualifications:</h4>
                    <ul className="space-y-1">
                      {member.qualifications.map((qualification, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center">
                          <span className="text-green-600 mr-2">✓</span>
                          {qualification}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Qualifications */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Professional Qualifications</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our team maintains the highest industry standards through continuous training and certification
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {qualifications.map((qual, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-sm">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{qual.title}</h3>
                  <p className="text-blue-600 font-semibold mb-4">{qual.level}</p>
                  <p className="text-gray-600">{qual.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Expertise */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Technical Expertise</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Specialized knowledge and cutting-edge equipment for modern automotive challenges
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {expertise.map((expert, index) => (
                <div key={index} className="border-l-4 border-purple-600 bg-purple-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{expert.area}</h3>
                  <p className="text-gray-600 mb-4">{expert.description}</p>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Equipment & Tools:</h4>
                    <ul className="space-y-1">
                      {expert.tools.map((tool, idx) => (
                        <li key={idx} className="text-gray-600 text-sm">• {tool}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Training & Development */}
        <section className="py-20 bg-blue-900 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Continuous Development</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              The automotive industry is constantly evolving, and so are we. Our team regularly attends 
              training courses to stay current with the latest technologies and techniques.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white bg-opacity-10 p-6 rounded-lg">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="text-xl font-bold mb-2">Regular Training</h3>
                <p>Monthly technical training sessions and manufacturer updates</p>
              </div>
              
              <div className="bg-white bg-opacity-10 p-6 rounded-lg">
                <div className="text-4xl mb-4">🔧</div>
                <h3 className="text-xl font-bold mb-2">Latest Equipment</h3>
                <p>Investment in cutting-edge diagnostic and repair equipment</p>
              </div>
              
              <div className="bg-white bg-opacity-10 p-6 rounded-lg">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="text-xl font-bold mb-2">Industry Standards</h3>
                <p>Maintaining certifications and exceeding industry benchmarks</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Trust the Experts</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              When you choose The Garage Preston, you're choosing a team of qualified professionals 
              dedicated to keeping your vehicle running at its best.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:01772729255" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300">
                📞 Call Our Experts
              </a>
              <Link href="/contact-us" className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors duration-300">
                Book an Appointment
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
