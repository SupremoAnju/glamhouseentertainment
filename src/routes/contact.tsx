import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

const phones = [
  { number: '+233 26 128 2207', label: 'Main Office' },
  { number: '+233 59 723 7970', label: 'Bookings' },
  { number: '+233 54 390 2348', label: 'Talent Management' },
  { number: '+233 26 750 3495', label: 'Creative Studio' },
]

function ContactForm() {
  const [fields, setFields] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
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
        body: encode({ 'form-name': 'contact', ...fields }),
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
      <div className="text-center py-10">
        <div className="w-14 h-14 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-4 text-xl">✓</div>
        <h3 className="font-display font-bold text-xl text-white mb-2">Message Sent!</h3>
        <p className="text-gray-400">We'll get back to you within 24 hours.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="hidden" name="form-name" value="contact" />
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-300 text-sm mb-1.5">Full Name *</label>
          <input type="text" name="name" value={fields.name} onChange={handleChange} required placeholder="Your name" className="input-dark w-full px-4 py-3 rounded-xl text-sm" />
        </div>
        <div>
          <label className="block text-gray-300 text-sm mb-1.5">Email *</label>
          <input type="email" name="email" value={fields.email} onChange={handleChange} required placeholder="your@email.com" className="input-dark w-full px-4 py-3 rounded-xl text-sm" />
        </div>
      </div>
      <div>
        <label className="block text-gray-300 text-sm mb-1.5">Phone</label>
        <input type="tel" name="phone" value={fields.phone} onChange={handleChange} placeholder="+233 XX XXX XXXX" className="input-dark w-full px-4 py-3 rounded-xl text-sm" />
      </div>
      <div>
        <label className="block text-gray-300 text-sm mb-1.5">Subject *</label>
        <select name="subject" value={fields.subject} onChange={handleChange} required className="input-dark w-full px-4 py-3 rounded-xl text-sm">
          <option value="">Select a subject</option>
          <option value="general">General Enquiry</option>
          <option value="talent">Talent Booking</option>
          <option value="partnership">Partnership / Collaboration</option>
          <option value="media">Media / Press</option>
          <option value="training">Training Programs</option>
          <option value="production">Creative Production</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label className="block text-gray-300 text-sm mb-1.5">Message *</label>
        <textarea name="message" value={fields.message} onChange={handleChange} required rows={5} placeholder="Tell us how we can help you..." className="input-dark w-full px-4 py-3 rounded-xl text-sm resize-none" />
      </div>
      <div style={{ display: 'none' }}>
        <input type="text" name="bot-field" tabIndex={-1} />
      </div>
      <button type="submit" disabled={loading} className="btn-gold w-full py-4 rounded-xl text-base font-semibold disabled:opacity-50">
        {loading ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}

function ContactPage() {
  return (
    <div className="bg-black pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 60%)',
        }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-gold text-xs font-medium tracking-widest uppercase">Get in Touch</span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p className="text-gray-400 text-xl leading-relaxed">
            Ready to collaborate, partner, or simply learn more? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left — Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Phone Numbers */}
              <div>
                <div className="section-divider mb-5" />
                <h3 className="font-display font-bold text-xl text-white mb-5">Phone Numbers</h3>
                <div className="space-y-3">
                  {phones.map(p => (
                    <a key={p.number} href={`tel:${p.number.replace(/\s/g, '')}`} className="flex items-center gap-3 group">
                      <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                        <span className="text-gold text-xs">📞</span>
                      </div>
                      <div>
                        <div className="text-white text-sm font-medium group-hover:text-gold transition-colors">{p.number}</div>
                        <div className="text-gray-500 text-xs">{p.label}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div>
                <h3 className="font-display font-bold text-xl text-white mb-4">Email</h3>
                <a href="mailto:info@glamhouseentertainment.com" className="text-gold hover:text-gold-light transition-colors text-sm">
                  info@glamhouseentertainment.com
                </a>
              </div>

              {/* Location */}
              <div>
                <h3 className="font-display font-bold text-xl text-white mb-4">Location</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Accra, Ghana<br />West Africa
                </p>
              </div>

              {/* WhatsApp */}
              <div>
                <h3 className="font-display font-bold text-xl text-white mb-4">WhatsApp</h3>
                <a
                  href="https://wa.me/233261282207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 btn-gold px-5 py-3 rounded-full text-sm"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>

              {/* Social */}
              <div>
                <h3 className="font-display font-bold text-xl text-white mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {[
                    { name: 'Instagram', icon: 'IG' },
                    { name: 'Facebook', icon: 'FB' },
                    { name: 'TikTok', icon: 'TK' },
                    { name: 'YouTube', icon: 'YT' },
                    { name: 'Twitter', icon: 'TW' },
                  ].map(s => (
                    <a key={s.name} href="#" title={s.name} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:border-gold hover:text-gold transition-all text-xs font-bold">
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-3">
              <div className="bg-zinc-950 border border-white/10 rounded-3xl p-6 sm:p-8">
                <div className="mb-6">
                  <h3 className="font-display font-bold text-2xl text-white mb-1">Send Us a Message</h3>
                  <p className="text-gray-400 text-sm">We typically respond within 24 hours.</p>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Boxes */}
      <section className="pb-16 px-4 sm:px-6 bg-zinc-950/50 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { icon: '🎓', title: 'Apply to Join', desc: 'Ready to start your talent journey?', link: '/join', cta: 'Apply Now' },
              { icon: '🌟', title: 'Book Talent', desc: 'Find the perfect talent for your brand or event.', link: '/hire', cta: 'Book Now' },
              { icon: '🤝', title: 'Partner With Us', desc: 'Explore agency and business collaboration opportunities.', link: '/contact', cta: 'Let\'s Talk' },
            ].map(item => (
              <div key={item.title} className="bg-black border border-white/10 rounded-2xl p-6 text-center card-hover">
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="font-display font-bold text-lg text-white mb-2">{item.title}</div>
                <div className="text-gray-400 text-sm mb-4">{item.desc}</div>
                <a href={item.link} className="btn-gold px-5 py-2 rounded-full text-sm inline-block">{item.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
