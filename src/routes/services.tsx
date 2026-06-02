import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/services')({
  component: ServicesPage,
})

const serviceCategories = [
  {
    title: 'Talent Development',
    icon: '🌱',
    services: [
      { name: 'Model Training', desc: 'Comprehensive runway, posing, deportment, and grooming training for aspiring models.' },
      { name: 'Dance Training', desc: 'Professional dance classes covering multiple styles from Afrobeats to contemporary.' },
      { name: 'Confidence & Personality Coaching', desc: 'Building the mindset, presence, and professional attitude required in the industry.' },
      { name: 'Portfolio Development', desc: 'Professional portfolio shoots and digital profiles to showcase talent to the industry.' },
    ],
  },
  {
    title: 'Talent Management',
    icon: '🤝',
    services: [
      { name: 'Talent Representation', desc: 'Full career management including bookings, contracts, and professional guidance.' },
      { name: 'Brand Partnerships', desc: 'Connecting our talents with the right brands for authentic, impactful collaborations.' },
      { name: 'Agency Placements', desc: 'Placing our models and talents with top agencies locally and internationally.' },
      { name: 'Career Strategy', desc: 'Long-term career planning and development to ensure sustained professional growth.' },
    ],
  },
  {
    title: 'Digital & Influencer Marketing',
    icon: '📱',
    services: [
      { name: 'Influencer Campaigns', desc: 'Strategic influencer marketing campaigns that connect brands to the right audiences.' },
      { name: 'Content Creation', desc: 'High-quality digital content production for social media platforms and digital channels.' },
      { name: 'Social Media Growth', desc: 'Building and growing authentic social media followings for talents and brands.' },
      { name: 'Brand Activation Campaigns', desc: 'Creative on-ground and digital campaigns that bring brand stories to life.' },
    ],
  },
  {
    title: 'Performance & Events',
    icon: '🎭',
    services: [
      { name: 'Event Performances', desc: 'Our dance crew delivers captivating performances at concerts, events, and shows.' },
      { name: 'Corporate Events', desc: 'Professional entertainment and talent bookings for corporate activations and events.' },
      { name: 'TV & Media Appearances', desc: 'Talent placement for television productions, music videos, and media projects.' },
      { name: 'Fashion Shows', desc: 'Professional runway shows and fashion event coordination with trained models.' },
    ],
  },
  {
    title: 'Media Production',
    icon: '🎬',
    services: [
      { name: 'Photography', desc: 'Professional photography for portfolios, editorials, campaigns, and brand content.' },
      { name: 'Videography', desc: 'High-quality video production for music videos, brand campaigns, and content creation.' },
      { name: 'Brand Identity Design', desc: 'Visual identity, branding, and creative direction for talents and businesses.' },
      { name: 'Creative Production', desc: 'End-to-end creative production management for campaigns, shoots, and projects.' },
    ],
  },
]

function ServicesPage() {
  return (
    <div className="bg-black pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)',
        }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-gold text-xs font-medium tracking-widest uppercase">What We Offer</span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-gray-400 text-xl leading-relaxed">
            From discovery to stardom — comprehensive services that cover every stage of a talent's journey and every need of a brand.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          {serviceCategories.map((cat, i) => (
            <div key={cat.title}>
              <div className="flex items-center gap-4 mb-8">
                <div className="text-4xl">{cat.icon}</div>
                <div>
                  <h2 className="font-display font-bold text-2xl md:text-3xl text-white">{cat.title}</h2>
                  <div className="w-12 h-0.5 bg-gold mt-2" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {cat.services.map((svc) => (
                  <div key={svc.name} className="bg-zinc-950 border border-white/10 rounded-2xl p-6 card-hover group">
                    <div className="w-8 h-0.5 bg-gold mb-4 group-hover:w-12 transition-all duration-300" />
                    <h3 className="font-semibold text-white mb-2">{svc.name}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{svc.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-16 px-4 sm:px-6 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-divider mx-auto mb-6" />
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              How We <span className="gradient-text">Work</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Discovery', desc: 'We identify and assess raw talent, understanding your unique strengths and goals.' },
              { step: '02', title: 'Development', desc: 'Structured training programs and mentorship tailored to your specific talent area.' },
              { step: '03', title: 'Positioning', desc: 'Building your brand, portfolio, and professional profile for market readiness.' },
              { step: '04', title: 'Launch', desc: 'Strategic placement, bookings, and introductions to brands, agencies, and platforms.' },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="font-display font-black text-6xl text-white/5 mb-2">{item.step}</div>
                <div className="w-8 h-0.5 bg-gold mb-3" />
                <h3 className="font-display font-bold text-xl text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl text-white mb-4">
            Ready to Work <span className="gradient-text">Together?</span>
          </h2>
          <p className="text-gray-400 mb-8">Let's discuss how our services can help you achieve your goals.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/hire" className="btn-gold px-8 py-4 rounded-full text-sm font-semibold">Hire Our Talent</Link>
            <Link to="/contact" className="btn-outline-gold px-8 py-4 rounded-full text-sm">Get a Quote</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
