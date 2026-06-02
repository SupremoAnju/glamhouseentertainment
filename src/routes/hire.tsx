import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/hire')({
  component: HirePage,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

const talentTypes = [
  { id: 'model', label: 'Model', icon: '👗', desc: 'Fashion, runway, commercial, editorial' },
  { id: 'dancer', label: 'Dancer / Crew', icon: '💃', desc: 'Solo or group performances' },
  { id: 'influencer', label: 'Influencer', icon: '⭐', desc: 'Social media campaigns' },
  { id: 'creator', label: 'Content Creator', icon: '📱', desc: 'Digital content production' },
  { id: 'performer', label: 'Event Performer', icon: '🎭', desc: 'Concerts, shows, activations' },
  { id: 'photographer', label: 'Photographer', icon: '📸', desc: 'Shoots and campaigns' },
  { id: 'videographer', label: 'Videographer', icon: '🎬', desc: 'Video production' },
  { id: 'multiple', label: 'Multiple Talents', icon: '🌟', desc: 'Combined talent booking' },
]

const eventTypes = ['Fashion Show', 'Brand Campaign', 'Corporate Event', 'Concert/Show', 'Social Media Campaign', 'TV Production', 'Music Video', 'Brand Activation', 'Product Launch', 'Other']

function HireForm() {
  const [fields, setFields] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    talentType: '',
    eventType: '',
    eventDate: '',
    budget: '',
    location: '',
    details: '',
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
        body: encode({ 'form-name': 'hire-talent', ...fields }),
      })
      setSubmitted(true)
    } catch {
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">✓</div>
        <h3 className="font-display font-bold text-2xl text-white mb-2">Booking Request Received!</h3>
        <p className="text-gray-400 max-w-md mx-auto">
          Thank you for reaching out to Glam House Entertainment. Our talent booking team will review your request and contact you within 24-48 hours.
        </p>
        <p className="text-gold mt-4 text-sm">Where Talent Meets Opportunity.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="form-name" value="hire-talent" />

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-gray-300 text-sm mb-2">Company / Brand Name *</label>
          <input
            type="text"
            name="companyName"
            value={fields.companyName}
            onChange={handleChange}
            required
            placeholder="Your company or brand"
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
          />
        </div>
        <div>
          <label className="block text-gray-300 text-sm mb-2">Contact Person *</label>
          <input
            type="text"
            name="contactName"
            value={fields.contactName}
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
            placeholder="your@company.com"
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
          <label className="block text-gray-300 text-sm mb-2">Type of Talent Needed *</label>
          <select
            name="talentType"
            value={fields.talentType}
            onChange={handleChange}
            required
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
          >
            <option value="">Select talent type</option>
            {talentTypes.map(t => <option key={t.id} value={t.id}>{t.label} — {t.desc}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-gray-300 text-sm mb-2">Event / Project Type *</label>
          <select
            name="eventType"
            value={fields.eventType}
            onChange={handleChange}
            required
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
          >
            <option value="">Select event type</option>
            {eventTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-gray-300 text-sm mb-2">Event Date / Timeline *</label>
          <input
            type="date"
            name="eventDate"
            value={fields.eventDate}
            onChange={handleChange}
            required
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
          />
        </div>
        <div>
          <label className="block text-gray-300 text-sm mb-2">Budget Range (GHS)</label>
          <select
            name="budget"
            value={fields.budget}
            onChange={handleChange}
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
          >
            <option value="">Select budget range</option>
            <option value="under-1000">Under GHS 1,000</option>
            <option value="1000-5000">GHS 1,000 – 5,000</option>
            <option value="5000-15000">GHS 5,000 – 15,000</option>
            <option value="15000-50000">GHS 15,000 – 50,000</option>
            <option value="50000+">GHS 50,000+</option>
            <option value="discuss">Prefer to Discuss</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-gray-300 text-sm mb-2">Event Location *</label>
        <input
          type="text"
          name="location"
          value={fields.location}
          onChange={handleChange}
          required
          placeholder="City, venue, or online"
          className="input-dark w-full px-4 py-3 rounded-xl text-sm"
        />
      </div>

      <div>
        <label className="block text-gray-300 text-sm mb-2">Project Details *</label>
        <textarea
          name="details"
          value={fields.details}
          onChange={handleChange}
          required
          rows={5}
          placeholder="Please describe your project in detail — number of talents needed, specific requirements, deliverables, references, etc."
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
        {loading ? 'Submitting...' : 'Submit Booking Request'}
      </button>
    </form>
  )
}

function HirePage() {
  return (
    <div className="bg-black pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 40% 50%, rgba(201,168,76,0.07) 0%, transparent 60%)',
        }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-gold text-xs font-medium tracking-widest uppercase">Book Talent</span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            Hire Our <span className="gradient-text">Talent</span>
          </h1>
          <p className="text-gray-400 text-xl leading-relaxed">
            Access Ghana's finest models, dancers, influencers, content creators, and performers for your brand, event, or campaign.
          </p>
        </div>
      </section>

      {/* Talent Types */}
      <section className="pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-12">
            {talentTypes.map(talent => (
              <div key={talent.id} className="bg-zinc-950 border border-white/10 rounded-xl p-3 text-center card-hover">
                <div className="text-2xl mb-1">{talent.icon}</div>
                <div className="text-white text-xs font-semibold">{talent.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="pb-12 px-4 sm:px-6 bg-zinc-950/50 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: '✅', title: 'Vetted Talent', desc: 'All our talents are professionally trained and industry-ready.' },
              { icon: '⚡', title: 'Fast Response', desc: 'We respond to all booking requests within 24-48 hours.' },
              { icon: '🤝', title: 'Professional Handling', desc: 'Full contract management and professional on-site coordination.' },
              { icon: '🌍', title: 'Africa-Wide', desc: 'Available for bookings across Ghana and the wider African continent.' },
            ].map(item => (
              <div key={item.title} className="flex gap-4">
                <div className="text-2xl flex-shrink-0">{item.icon}</div>
                <div>
                  <div className="font-semibold text-white text-sm mb-1">{item.title}</div>
                  <div className="text-gray-500 text-xs leading-relaxed">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 pb-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="section-divider mx-auto mb-6" />
            <h2 className="font-display font-bold text-3xl text-white mb-4">
              Submit a <span className="gradient-text">Booking Request</span>
            </h2>
            <p className="text-gray-400">Tell us about your project and we'll match you with the perfect talent.</p>
          </div>
          <div className="bg-zinc-950 border border-white/10 rounded-3xl p-6 sm:p-8">
            <HireForm />
          </div>

          {/* Direct contact */}
          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm mb-3">Prefer to discuss directly? Reach us via:</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="https://wa.me/233261282207" target="_blank" rel="noopener noreferrer" className="btn-gold px-5 py-2.5 rounded-full text-sm flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
              <a href="tel:+233261282207" className="btn-outline-gold px-5 py-2.5 rounded-full text-sm">
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
