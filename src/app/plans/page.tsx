import Link from "next/link";

export default function PlansPage() {
  const bundles = [
    {
      name: "Starter Bundle",
      price: 1500,
      points: 40,
      products: ["Face Wash", "Moisturizer"],
      features: ["2 Premium Products", "40 Business Points", "Referral Link Access", "Basic Training"],
    },
    {
      name: "Basic Bundle",
      price: 3000,
      points: 80,
      products: ["Face Wash", "Moisturizer", "Serum", "Sunscreen"],
      features: ["4 Premium Products", "80 Business Points", "Referral Link Access", "Full Training Access", "WhatsApp Support Group"],
    },
    {
      name: "Premium Bundle",
      price: 4500,
      points: 120,
      popular: true,
      products: ["Face Wash", "Moisturizer", "Serum", "Sunscreen", "Night Cream", "Toner"],
      features: ["6 Premium Products", "120 Business Points", "Referral Link Access", "Full Training Access", "Priority Support", "Marketing Materials"],
    },
    {
      name: "Elite Bundle",
      price: 6000,
      points: 200,
      products: ["Face Wash", "Moisturizer", "Serum", "Sunscreen", "Night Cream", "Toner", "Eye Cream", "Face Mask"],
      features: ["8 Premium Products", "200 Business Points", "Referral Link Access", "VIP Training Program", "1-on-1 Mentorship", "Marketing Materials", "Priority Support"],
    },
  ];

  return (
    <div>
      <section className="gradient-hero text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Business Plans</h1>
          <p className="text-xl text-white/80">Choose the bundle that fits your goals</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bundles.map((bundle) => (
              <div
                key={bundle.name}
                className={`relative bg-white rounded-xl shadow-md overflow-hidden card-hover ${
                  bundle.popular ? "ring-2 ring-gold" : ""
                }`}
              >
                {bundle.popular && (
                  <div className="bg-gold text-primary-dark text-center py-2 text-sm font-bold">
                    MOST POPULAR
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary-dark mb-2">{bundle.name}</h3>
                  <div className="text-3xl font-bold text-primary mb-1">
                    PKR {bundle.price.toLocaleString()}
                  </div>
                  <div className="text-gold font-semibold mb-6">{bundle.points} Points</div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-sm text-gray-700 mb-2">Products Included:</h4>
                    <ul className="space-y-1">
                      {bundle.products.map((p) => (
                        <li key={p} className="text-sm text-gray-600 flex items-center gap-2">
                          <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-sm text-gray-700 mb-2">Features:</h4>
                    <ul className="space-y-1">
                      {bundle.features.map((f) => (
                        <li key={f} className="text-sm text-gray-600 flex items-center gap-2">
                          <svg className="w-4 h-4 text-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/register"
                    className={`block w-full text-center py-3 rounded-lg font-semibold transition ${
                      bundle.popular
                        ? "bg-gold text-primary-dark hover:bg-gold-light"
                        : "bg-primary text-white hover:bg-primary-light"
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rank Info */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary-dark text-center mb-12">How Ranks Work</h2>
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="py-3 px-4 text-left">Rank</th>
                  <th className="py-3 px-4 text-left">Requirement</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-3 px-4 font-semibold">Consultant</td>
                  <td className="py-3 px-4 text-gray-600">Less than 1,000 active points</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="py-3 px-4 font-semibold">Assistant Manager</td>
                  <td className="py-3 px-4 text-gray-600">1,000 active points</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4 font-semibold">Manager</td>
                  <td className="py-3 px-4 text-gray-600">2,000 active points</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="py-3 px-4 font-semibold">Senior Manager</td>
                  <td className="py-3 px-4 text-gray-600">2 Senior Managers in your downline</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">Director</td>
                  <td className="py-3 px-4 text-gray-600">5 Senior Managers in your downline</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-center text-gray-500 text-sm mt-4">
            Active points include your personal points plus all points from your team network.
          </p>
        </div>
      </section>
    </div>
  );
}
