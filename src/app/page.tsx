import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            Your Dream, Your Business,<br />
            <span className="text-gold">Our Support</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto">
            Empowering individuals through direct selling opportunities with premium skincare products.
            Build your business, grow your team, and achieve financial freedom.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-gold text-primary-dark px-8 py-4 rounded-lg font-bold text-lg hover:bg-gold-light transition shadow-lg"
            >
              Join Now
            </Link>
            <Link
              href="/plans"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition"
            >
              View Plans
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
              Why Choose AffiliateSystem?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We empower individuals — especially the youth and women of Pakistan — by providing
              accessible, risk-free opportunities in direct sales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Premium Products",
                desc: "High-quality skincare products that customers love and trust.",
                icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
              },
              {
                title: "Business Opportunity",
                desc: "Start your own business with minimal investment and maximum support.",
                icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
              },
              {
                title: "Training & Support",
                desc: "Comprehensive training and mentorship to help you succeed.",
                icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white p-8 rounded-xl shadow-md card-hover text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-primary-dark mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bundles Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark text-center mb-12">
            Choose Your Bundle
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Starter", price: "1,500", points: 40, products: "Face Wash, Moisturizer" },
              { name: "Basic", price: "3,000", points: 80, products: "Face Wash, Moisturizer, Serum, Sunscreen" },
              { name: "Premium", price: "4,500", points: 120, products: "Face Wash, Moisturizer, Serum, Sunscreen, Night Cream, Toner", popular: true },
              { name: "Elite", price: "6,000", points: 200, products: "Complete skincare collection with 8 products" },
            ].map((bundle) => (
              <div
                key={bundle.name}
                className={`relative bg-white rounded-xl shadow-md card-hover p-6 ${
                  bundle.popular ? "ring-2 ring-gold" : ""
                }`}
              >
                {bundle.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-primary-dark text-xs font-bold px-3 py-1 rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <div className="text-center">
                  <h3 className="text-lg font-bold text-primary-dark mb-2">{bundle.name} Bundle</h3>
                  <div className="text-3xl font-bold text-primary mb-1">
                    PKR {bundle.price}
                  </div>
                  <div className="text-gold font-semibold mb-4">{bundle.points} Points</div>
                  <p className="text-gray-600 text-sm mb-6">{bundle.products}</p>
                  <Link
                    href="/register"
                    className="block w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-primary-light transition"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rank Levels */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark text-center mb-12">
            Rank Levels
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { rank: "Consultant", req: "< 1000 points", color: "bg-gray-100 border-gray-300" },
              { rank: "Assistant Manager", req: "1000 active points", color: "bg-blue-50 border-blue-300" },
              { rank: "Manager", req: "2000 active points", color: "bg-green-50 border-green-300" },
              { rank: "Senior Manager", req: "2 Senior Managers in downline", color: "bg-purple-50 border-purple-300" },
              { rank: "Director", req: "5 Senior Managers in downline", color: "bg-yellow-50 border-yellow-300" },
            ].map((level) => (
              <div key={level.rank} className={`${level.color} border-2 rounded-xl p-6 text-center card-hover`}>
                <h3 className="font-bold text-lg mb-2">{level.rank}</h3>
                <p className="text-sm text-gray-600">{level.req}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-hero text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Join thousands of successful entrepreneurs building their dream business with us.
          </p>
          <Link
            href="/register"
            className="inline-block bg-gold text-primary-dark px-8 py-4 rounded-lg font-bold text-lg hover:bg-gold-light transition shadow-lg"
          >
            Join AffiliateSystem Today
          </Link>
        </div>
      </section>
    </div>
  );
}
