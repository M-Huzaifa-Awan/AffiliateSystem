import Link from "next/link";

const products = [
  { name: "Brightening Face Wash", desc: "Gentle cleansing formula for radiant skin", price: 500, category: "Cleanser" },
  { name: "Hydrating Moisturizer", desc: "Deep hydration for all skin types", price: 700, category: "Moisturizer" },
  { name: "Vitamin C Serum", desc: "Powerful antioxidant protection and brightening", price: 900, category: "Serum" },
  { name: "SPF 50 Sunscreen", desc: "Broad spectrum protection against UV rays", price: 800, category: "Sunscreen" },
  { name: "Night Repair Cream", desc: "Intensive overnight repair and rejuvenation", price: 1000, category: "Night Care" },
  { name: "Rose Toner", desc: "Balancing toner for fresh, smooth skin", price: 600, category: "Toner" },
  { name: "Under Eye Cream", desc: "Reduces dark circles and puffiness", price: 850, category: "Eye Care" },
  { name: "Detox Face Mask", desc: "Deep cleansing clay mask for clear skin", price: 750, category: "Mask" },
  { name: "Lip Balm SPF", desc: "Nourishing lip care with sun protection", price: 350, category: "Lip Care" },
  { name: "Whitening Cream", desc: "Even tone and brightening formula", price: 950, category: "Brightening" },
  { name: "Anti-Aging Serum", desc: "Reduce fine lines and wrinkles", price: 1200, category: "Anti-Aging" },
  { name: "Body Lotion", desc: "Silky smooth hydration for entire body", price: 650, category: "Body Care" },
];

export default function ProductsPage() {
  return (
    <div>
      <section className="gradient-hero text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Products</h1>
          <p className="text-xl text-white/80">Premium skincare products for every need</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.name} className="bg-white rounded-xl shadow-sm overflow-hidden card-hover">
                <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center">
                    <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                </div>
                <div className="p-4">
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-semibold">
                    {product.category}
                  </span>
                  <h3 className="font-bold text-primary-dark mt-2">{product.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{product.desc}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-lg font-bold text-primary">PKR {product.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Get these products at discounted rates by joining our bundles!</p>
            <Link
              href="/plans"
              className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-light transition"
            >
              View Bundle Plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
