import Head from "next/head";
import Link from "next/link";

export default function Reviews() {
  const reviews = [
    {
      title: "Fixed my campervan problems",
      content: "Had problems with my campervan which a couple of local garages couldn't fix. I was recommended The Garage Preston and they diagnosed and fixed the issue quickly. Excellent service and fair pricing. Would definitely use them again.",
      author: "Alan Martin",
      rating: 5,
      date: "2 months ago"
    },
    {
      title: "Excellent service",
      content: "Excellent service 👏 Took my car in for an MOT and service, and they went above and beyond. Very professional team and they explained everything clearly. Great value for money too.",
      author: "Jess Foster", 
      rating: 5,
      date: "3 weeks ago"
    },
    {
      title: "Customer service at its very best",
      content: "The mark of a really good business is how it deals with things that don't go exactly to plan and let's face it, sometimes things don't go to plan. The Garage Preston handled an unexpected issue with my repair brilliantly, keeping me informed and going the extra mile to sort it out. Outstanding customer service.",
      author: "Nigel Davey",
      rating: 5, 
      date: "1 month ago"
    },
    {
      title: "Always do a good job",
      content: "Excellent garage, always do a good job. I have used them for a long time, always reasonable price, highly recommend. Dave and his team are honest, reliable, and know their stuff. Won't go anywhere else now.",
      author: "Geoffrey Foxall",
      rating: 5,
      date: "6 weeks ago"
    },
    {
      title: "I won't have anyone else work on my car",
      content: "Have been dealing with Dave and Peter for about 5 years. I own an Audi S4 and all work done on the car has been to the highest standard. They understand high-performance vehicles and use quality parts. Professional service every time.",
      author: "Peter Pink",
      rating: 5,
      date: "2 weeks ago"
    },
    {
      title: "Spot on service",
      content: "Spot on service as usual. Been using The Garage Preston for years and they never disappoint. Fair prices, quality work, and they always explain what needs doing and why.",
      author: "Kelly Bristo",
      rating: 5,
      date: "4 weeks ago"
    },
    {
      title: "Great service and friendly staff",
      content: "Great service and friendly staff. Detailed breakdown of what they did and why it was needed. They even showed me the old parts they replaced. Very thorough and professional approach.",
      author: "Go The Team",
      rating: 5,
      date: "3 months ago"
    },
    {
      title: "Good garage",
      content: "Good garage. They do a very good job. Have used them multiple times for different vehicles and always satisfied with the work. Reasonable prices and honest advice.",
      author: "Andy Hodgson",
      rating: 5,
      date: "5 weeks ago"
    },
    {
      title: "Professional hybrid service",
      content: "Took my Toyota Prius to The Garage Preston for its hybrid service. They really know their stuff when it comes to hybrid vehicles. Great to find a local garage with proper EV/hybrid expertise.",
      author: "Michelle Roberts",
      rating: 5,
      date: "1 week ago"
    },
    {
      title: "Wet belt replacement - excellent work",
      content: "Needed wet belt replacement on my Ford Focus. The Garage Preston diagnosed it quickly and completed the work efficiently. They explained the whole process and showed me the worn belt. Very impressed with their knowledge.",
      author: "James Wilson",
      rating: 5,
      date: "3 weeks ago"
    },
    {
      title: "Saved me a fortune",
      content: "Other garages quoted me over £800 for a repair that The Garage Preston fixed for less than half that price. They took the time to properly diagnose the issue instead of just replacing expensive parts. Honest and trustworthy.",
      author: "Sarah Collins",
      rating: 5,
      date: "6 weeks ago"
    },
    {
      title: "RAC recommended - lived up to expectations",
      content: "Found them through the RAC recommendation and they lived up to expectations. Professional service, fair pricing, and they got me back on the road quickly when my car broke down. Will definitely use again.",
      author: "Robert Thompson",
      rating: 5,
      date: "4 weeks ago"
    }
  ];

  const stats = [
    { number: "500+", label: "Happy Customers" },
    { number: "4.9/5", label: "Average Rating" },
    { number: "98%", label: "Repeat Business" },
    { number: "15+", label: "Years Experience" }
  ];

  return (
    <>
      <Head>
        <title>Customer Reviews - The Garage Preston</title>
        <meta name="description" content="Read what our customers say about The Garage Preston. Over 500 happy customers with 5-star reviews for car repairs, servicing, MOT, and automotive services in Preston." />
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
              <Link href="/reviews" className="text-blue-900 font-semibold">REVIEWS</Link>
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
        <section className="bg-gradient-to-r from-green-800 to-green-600 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">Customer Reviews</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Don't just take our word for it - see what our customers say about The Garage Preston. 
              Real reviews from real customers who trust us with their vehicles.
            </p>
            <div className="flex justify-center">
              <div className="flex text-yellow-400 text-3xl">
                ★★★★★
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <div key={index} className="bg-gray-50 p-8 rounded-lg">
                  <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Grid */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">What Our Customers Say</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Genuine reviews from customers who have experienced our service first-hand
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reviews.map((review, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="flex text-yellow-400 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  
                  <h3 className="font-bold text-gray-800 mb-3 text-lg">{review.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{review.content}</p>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <span className="font-semibold text-blue-600">{review.author}</span>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Review Platforms */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-8">Find Us On</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="bg-blue-50 p-6 rounded-lg">
                <div className="text-4xl text-blue-600 mb-2">📘</div>
                <h3 className="font-bold text-gray-800">Facebook</h3>
                <p className="text-gray-600 text-sm">Follow us for updates and customer feedback</p>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg">
                <div className="text-4xl text-green-600 mb-2">🔍</div>
                <h3 className="font-bold text-gray-800">Google Reviews</h3>
                <p className="text-gray-600 text-sm">Read and leave reviews on Google Business</p>
              </div>
              
              <div className="bg-orange-50 p-6 rounded-lg">
                <div className="text-4xl text-orange-600 mb-2">🏆</div>
                <h3 className="font-bold text-gray-800">RAC</h3>
                <p className="text-gray-600 text-sm">RAC Approved Garage with quality assurance</p>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <div className="text-4xl text-purple-600 mb-2">⭐</div>
                <h3 className="font-bold text-gray-800">Trustpilot</h3>
                <p className="text-gray-600 text-sm">Independent customer review platform</p>
              </div>
            </div>
          </div>
        </section>

        {/* Leave a Review CTA */}
        <section className="py-20 bg-green-900 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Had a Great Experience?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              We'd love to hear about your experience with The Garage Preston. Your feedback helps us 
              continue to improve and helps other customers make informed decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
                📝 Leave a Review
              </button>
              <Link href="/contact-us" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-900 transition-colors duration-300">
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonial Highlight */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="text-6xl text-blue-600 mb-4">"</div>
              <blockquote className="text-2xl text-gray-700 font-light italic mb-8 leading-relaxed">
                The Garage Preston has been looking after my vehicles for years. They're honest, reliable, 
                and always do quality work at fair prices. I wouldn't trust anyone else with my cars.
              </blockquote>
              <div className="flex text-yellow-400 justify-center mb-4 text-2xl">
                ★★★★★
              </div>
              <cite className="text-lg text-blue-600 font-semibold">- Long-time Customer</cite>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
