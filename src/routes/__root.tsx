import { HeadContent, Outlet, Scripts, createRootRoute, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Glam House Entertainment — Where Talent Meets Opportunity' },
      { name: 'description', content: 'Glam House Entertainment is Ghana\'s premier talent development, management, and entertainment company. Discover, train, and connect Africa\'s finest talents.' },
      { name: 'keywords', content: 'Glam House Entertainment, Ghana talent management, modeling agency Ghana, dance academy Ghana, content creators Ghana, African entertainment' },
      { property: 'og:title', content: 'Glam House Entertainment — Where Talent Meets Opportunity' },
      { property: 'og:description', content: 'Ghana\'s premier talent development, management, and entertainment company.' },
      { property: 'og:type', content: 'website' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=Inter:wght@300;400;500;600;700&display=swap' },
    ],
  }),
  shellComponent: RootDocument,
})

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/divisions', label: 'Divisions' },
  { to: '/services', label: 'Services' },
  { to: '/talents', label: 'Talents' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/join', label: 'Join Us' },
  { to: '/hire', label: 'Hire Talent' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-sm shadow-lg shadow-black/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gold-gradient rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-sm font-display">GH</span>
            </div>
            <div>
              <div className="font-display font-bold text-white text-lg leading-tight">Glam House</div>
              <div className="text-[10px] text-gold tracking-widest uppercase">Entertainment</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.slice(0, 7).map((link) => (
              <Link key={link.to} to={link.to} className="nav-link">
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/join" className="btn-outline-gold px-4 py-2 rounded-full text-sm">
              Join Us
            </Link>
            <Link to="/hire" className="btn-gold px-4 py-2 rounded-full text-sm">
              Hire Talent
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-white"
            aria-label="Toggle menu"
          >
            <div className="w-6 space-y-1.5">
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden mobile-menu border-t border-white/10">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block nav-link py-2"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <Link to="/join" className="btn-outline-gold px-4 py-3 rounded-full text-sm text-center" onClick={() => setMenuOpen(false)}>
                Join Us
              </Link>
              <Link to="/hire" className="btn-gold px-4 py-3 rounded-full text-sm text-center" onClick={() => setMenuOpen(false)}>
                Hire Talent
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gold-gradient rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-sm font-display">GH</span>
              </div>
              <div>
                <div className="font-display font-bold text-white text-lg leading-tight">Glam House</div>
                <div className="text-[10px] text-gold tracking-widest uppercase">Entertainment</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Developing Talent. Creating Opportunities. Building the Future.
            </p>
            <p className="text-gold text-xs font-medium italic font-display">
              "Where Talent Meets Opportunity."
            </p>
          </div>

          {/* Divisions */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Our Divisions</h4>
            <ul className="space-y-2">
              {['Glam Models Africa', 'Glam Model Management', 'Groove Dance Academy', '4Bent Dance Crew', 'Glam Creators & Influencers', 'The Trendsetters', 'Jaywillz Studios'].map((d) => (
                <li key={d}>
                  <Link to="/divisions" className="text-gray-400 text-sm hover:text-gold transition-colors">{d}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-gray-400 text-sm hover:text-gold transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Contact Us</h4>
            <div className="space-y-2 mb-6">
              {['+233 26 128 2207', '+233 59 723 7970', '+233 54 390 2348', '+233 26 750 3495'].map((phone) => (
                <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`} className="block text-gray-400 text-sm hover:text-gold transition-colors">
                  {phone}
                </a>
              ))}
              <a href="mailto:info@glamhouseentertainment.com" className="block text-gray-400 text-sm hover:text-gold transition-colors">
                info@glamhouseentertainment.com
              </a>
            </div>
            {/* WhatsApp */}
            <a
              href="https://wa.me/233261282207"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 btn-gold px-4 py-2 rounded-full text-sm mb-4"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
            {/* Social Links */}
            <div className="flex gap-3">
              {['instagram', 'facebook', 'twitter', 'tiktok', 'youtube'].map((s) => (
                <a key={s} href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:border-gold hover:text-gold transition-all text-xs uppercase">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Glam House Entertainment. All rights reserved. | Ghana, West Africa
          </p>
          <p className="text-gray-600 text-xs">
            Developing Africa's Finest Talents
          </p>
        </div>
      </div>
    </footer>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-black text-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
