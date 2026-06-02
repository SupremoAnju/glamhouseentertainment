import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/join')({
  component: JoinPage,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

const divisions = [
  'Glam Models Africa — Modeling Academy',
  'Groove Dance Academy — Dance Training',
  '4Bent Dance Crew — Performance',
  'Glam Creators & Influencers — Content Creation',
  'The Trendsetters — Youth Culture',
  'Royal Touch Modeling Agency',
]

const categories = [
  { id: 'model', label: 'Model', icon: '👗', desc: 'Fashion, runway, commercial, editorial modeling' },
  { id: 'dancer', label: 'Dancer', icon: '💃', desc: 'Professional dance training and performance' },
  { id: 'creator', label: 'Content Creator', icon: '📱', desc: 'Digital content, YouTube, TikTok, Instagram' },
  { id: 'influencer', label: 'Influencer', icon: '⭐', desc: 'Social media influence and brand partnerships' },
]

function JoinForm({ category }: { category: string }) {
  const [fields, setFields] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    location: '',
    division: '',
    experience: '',
    message: '',
    category,
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields({ ...fields, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch('/forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'join-application', ...fields }),
      })
      setSubmitted(true)
    } catch {
      // still show success to not block UX
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">✓</div>
        <h3 className="font-display font-bold text-2xl text-white mb-2">Application Received!</h3>
        <p className="text-gray-400 max-w-md mx-auto">
          Thank you for applying to Glam House Entertainment. Our team will review your application and get back to you within 3-5 business days.
        </p>
        <p className="text-gold mt-4 text-sm">Where Talent Meets Opportunity.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="form-name" value="join-application" />
      <input type="hidden" name="category" value={category} />

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-gray-300 text-sm mb-2">Full Name *</label>
          <input
            type="text"
            name="name"
            value={fields.name}
            onChange={handleChange}
            required
            placeholder="Your full name"
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
          />
        </div>
        <div>
          <label className="block text-gray-300 text-sm mb-2">Email Address *</label>
          <input
            type="email"
            name="email"
            value={fields.email}
            onChange={handleChange}
            required
            placeholder="your@email.com"
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
          />
        </div>
        <div>
          <label className="block text-gray-300 text-sm mb-2">Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={fields.phone}
            onChange={handleChange}
            required
            placeholder="+233 XX XXX XXXX"
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
          />
        </div>
        <div>
          <label className="block text-gray-300 text-sm mb-2">Age *</label>
          <input
            type="number"
            name="age"
            value={fields.age}
            onChange={handleChange}
            required
            placeholder="Your age"
            min="16"
            max="45"
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
          />
        </div>
        <div>
          <label className="block text-gray-300 text-sm mb-2">Location (City) *</label>
          <input
            type="text"
            name="location"
            value={fields.location}
            onChange={handleChange}
            required
            placeholder="e.g. Accra, Kumasi"
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
          />
        </div>
        <div>
          <label className="block text-gray-300 text-sm mb-2">Preferred Division</label>
          <select
            name="division"
            value={fields.division}
            onChange={handleChange}
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
          >
            <option value="">Select a division</option>
            {divisions.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-gray-300 text-sm mb-2">Experience Level</label>
        <select
          name="experience"
          value={fields.experience}
          onChange={handleChange}
          className="input-dark w-full px-4 py-3 rounded-xl text-sm"
        >
          <option value="">Select experience level</option>
          <option value="beginner">Beginner — No professional experience</option>
          <option value="some">Some Experience — Self-taught / hobbyist</option>
          <option value="intermediate">Intermediate — Some paid work</option>
          <option value="professional">Professional — Actively working</option>
        </select>
      </div>

      <div>
        <label className="block text-gray-300 text-sm mb-2">Tell Us About Yourself *</label>
        <textarea
          name="message"
          value={fields.message}
          onChange={handleChange}
          required
          rows={4}
          placeholder="Share your talent, goals, why you want to join Glam House, social media handles, etc."
          className="input-dark w-full px-4 py-3 rounded-xl text-sm resize-none"
        />
      </div>

      {/* Honeypot */}
      <div style={{ display: 'none' }}>
        <input type="text" name="bot-field" tabIndex={-1} />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold w-full py-4 rounded-xl text-base font-semibold disabled:opacity-50"
      >
        {loading ? 'Submitting...' : 'Submit Application'}
      </button>
    </form>
  )
}

function JoinPage() {
  const [selectedCategory, setSelectedCategory] = useState('model')

  return (
    <div className="bg-black pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 60% 50%, rgba(201,168,76,0.07) 0%, transparent 60%)',
        }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-gold text-xs font-medium tracking-widest uppercase">Apply Now</span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            Join Our <span className="gradient-text">Family</span>
          </h1>
          <p className="text-gray-400 text-xl leading-relaxed">
            Are you ready to transform your passion into a professional career? Apply to join one of our divisions today.
          </p>
        </div>
      </section>

      {/* What We Offer */}
      <section className="pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {[
              { icon: '🎓', title: 'World-Class Training', desc: 'Professional programs designed by industry experts' },
              { icon: '🌍', title: 'Global Exposure', desc: 'Connect with brands, agencies, and platforms' },
              { icon: '💼', title: 'Career Management', desc: 'Dedicated support for your professional journey' },
              { icon: '💰', title: 'Earning Opportunities', desc: 'Paid bookings, campaigns, and collaborations' },
            ].map(item => (
              <div key={item.title} className="bg-zinc-950 border border-white/10 rounded-2xl p-5 text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <div className="font-semibold text-white text-sm mb-1">{item.title}</div>
                <div className="text-gray-500 text-xs">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="pb-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="section-divider mx-auto mb-6" />
            <h2 className="font-display font-bold text-3xl text-white mb-4">
              Submit Your <span className="gradient-text">Application</span>
            </h2>
            <p className="text-gray-400">Choose your talent category and fill in your details below.</p>
          </div>

          {/* Category Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`p-4 rounded-2xl border text-center transition-all ${
                  selectedCategory === cat.id
                    ? 'border-gold bg-gold/10'
                    : 'border-white/10 bg-zinc-950 hover:border-white/30'
                }`}
              >
                <div className="text-2xl mb-2">{cat.icon}</div>
                <div className={`font-semibold text-sm ${selectedCategory === cat.id ? 'text-gold' : 'text-white'}`}>{cat.label}</div>
                <div className="text-gray-500 text-xs mt-1 leading-tight">{cat.desc}</div>
              </button>
            ))}
          </div>

          <div className="bg-zinc-950 border border-white/10 rounded-3xl p-6 sm:p-8">
            <JoinForm category={selectedCategory} />
          </div>
        </div>
      </section>
    </div>
  )
}
