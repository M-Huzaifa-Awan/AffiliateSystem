import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                <span className="text-primary-dark font-bold text-lg">AS</span>
              </div>
              <span className="font-bold text-xl">AffiliateSystem</span>
            </div>
            <p className="text-white/70 text-sm">
              Empowering individuals through direct selling opportunities with premium skincare products.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/products" className="hover:text-white transition">Products</Link></li>
              <li><Link href="/plans" className="hover:text-white transition">Business Plans</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gold mb-4">Member Area</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/login" className="hover:text-white transition">Login</Link></li>
              <li><Link href="/register" className="hover:text-white transition">Join Now</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gold mb-4">Contact Info</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Pakistan</li>
              <li>info@affiliatesystem.com</li>
              <li>+92 300 0000000</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/50">
          <p>&copy; {new Date().getFullYear()} AffiliateSystem. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
