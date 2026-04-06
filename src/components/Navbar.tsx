"use client";
import { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = (session?.user as { role?: string })?.role === "admin";

  return (
    <nav className="bg-primary shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
              <span className="text-primary-dark font-bold text-lg">AS</span>
            </div>
            <span className="text-white font-bold text-xl">AffiliateSystem</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-white/90 hover:text-white transition">Home</Link>
            <Link href="/about" className="text-white/90 hover:text-white transition">About</Link>
            <Link href="/products" className="text-white/90 hover:text-white transition">Products</Link>
            <Link href="/plans" className="text-white/90 hover:text-white transition">Plans</Link>
            <Link href="/contact" className="text-white/90 hover:text-white transition">Contact</Link>
            {session ? (
              <>
                <Link href="/dashboard" className="text-gold font-semibold hover:text-gold-light transition">
                  Dashboard
                </Link>
                {isAdmin && (
                  <Link href="/admin" className="text-gold font-semibold hover:text-gold-light transition">
                    Admin
                  </Link>
                )}
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="bg-gold text-primary-dark px-4 py-2 rounded-lg font-semibold hover:bg-gold-light transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-white/90 hover:text-white transition"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-gold text-primary-dark px-4 py-2 rounded-lg font-semibold hover:bg-gold-light transition"
                >
                  Join Now
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block text-white/90 hover:text-white py-2" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/about" className="block text-white/90 hover:text-white py-2" onClick={() => setMenuOpen(false)}>About</Link>
            <Link href="/products" className="block text-white/90 hover:text-white py-2" onClick={() => setMenuOpen(false)}>Products</Link>
            <Link href="/plans" className="block text-white/90 hover:text-white py-2" onClick={() => setMenuOpen(false)}>Plans</Link>
            <Link href="/contact" className="block text-white/90 hover:text-white py-2" onClick={() => setMenuOpen(false)}>Contact</Link>
            {session ? (
              <>
                <Link href="/dashboard" className="block text-gold font-semibold py-2" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                {isAdmin && <Link href="/admin" className="block text-gold font-semibold py-2" onClick={() => setMenuOpen(false)}>Admin</Link>}
                <button onClick={() => signOut({ callbackUrl: "/" })} className="block w-full text-left bg-gold text-primary-dark px-4 py-2 rounded-lg font-semibold">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" className="block text-white/90 py-2" onClick={() => setMenuOpen(false)}>Login</Link>
                <Link href="/register" className="block bg-gold text-primary-dark px-4 py-2 rounded-lg font-semibold text-center" onClick={() => setMenuOpen(false)}>Join Now</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
