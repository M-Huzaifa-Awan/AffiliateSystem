export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-hero text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-white/80">
            Empowering individuals through direct selling opportunities
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary-dark mb-4">Our Mission</h2>
              <p className="text-gray-600 mb-4">
                AffiliateSystem is committed to empowering individuals — especially the youth and women
                of Pakistan — by providing accessible, risk-free opportunities in direct sales.
              </p>
              <p className="text-gray-600 mb-4">
                We believe that everyone deserves the opportunity to build their own business, achieve
                financial independence, and create a better future for themselves and their families.
              </p>
              <p className="text-gray-600">
                Through our premium skincare product line and innovative direct selling model, we
                provide the tools, training, and support needed to succeed.
              </p>
            </div>
            <div className="bg-primary/5 rounded-xl p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-dark">Quality Products</h3>
                    <p className="text-sm text-gray-600">Premium skincare products you can trust</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-dark">Low Investment</h3>
                    <p className="text-sm text-gray-600">Start from just PKR 1,500</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-dark">Complete Training</h3>
                    <p className="text-sm text-gray-600">Full support and mentorship program</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-dark">Direct Selling Model</h3>
                    <p className="text-sm text-gray-600">Simple, transparent business structure</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary-dark text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: "Integrity", desc: "Transparent business practices and honest relationships" },
              { title: "Empowerment", desc: "Helping individuals unlock their full potential" },
              { title: "Quality", desc: "Only the best products for our community" },
              { title: "Community", desc: "Building a supportive network of entrepreneurs" },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-xl p-6 shadow-sm text-center card-hover">
                <h3 className="text-lg font-bold text-primary mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
