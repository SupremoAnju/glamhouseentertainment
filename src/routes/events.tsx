import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/events')({
  component: EventsPage,
})

const events = [
  {
    title: 'Glam Models Africa Annual Showcase',
    type: 'Fashion Show',
    date: 'March 2024',
    location: 'Accra, Ghana',
    desc: 'Our flagship annual runway showcase featuring our top-trained models in collaboration with leading Ghanaian fashion designers.',
    tags: ['Fashion', 'Runway', 'Modeling'],
    featured: true,
  },
  {
    title: '4Bent Dance Crew Concert Performance',
    type: 'Performance',
    date: 'February 2024',
    location: 'Kumasi, Ghana',
    desc: 'An electrifying stage performance at one of Ghana\'s biggest music concerts, showcasing the crew\'s signature Afrofusion style.',
    tags: ['Dance', 'Performance', 'Concert'],
    featured: true,
  },
  {
    title: 'Brand Activation — Telecom Campaign',
    type: 'Brand Activation',
    date: 'January 2024',
    location: 'Multiple Locations, Ghana',
    desc: 'A nationwide brand activation campaign featuring our influencers and models for a major Ghanaian telecom brand.',
    tags: ['Brand', 'Activation', 'Influencer'],
    featured: false,
  },
  {
    title: 'Groove Dance Academy End-of-Term Show',
    type: 'Showcase',
    date: 'December 2023',
    location: 'Accra, Ghana',
    desc: 'Students showcased their term\'s progress with an impressive display of technique, creativity, and performance confidence.',
    tags: ['Dance', 'Academy', 'Showcase'],
    featured: false,
  },
  {
    title: 'Glam Creators Content Summit',
    type: 'Summit',
    date: 'November 2023',
    location: 'Accra, Ghana',
    desc: 'A gathering of our top content creators and influencers for strategy sessions, brand meetings, and creative workshops.',
    tags: ['Content', 'Digital', 'Summit'],
    featured: false,
  },
  {
    title: 'The Trendsetters Fashion Pop-Up',
    type: 'Fashion Event',
    date: 'October 2023',
    location: 'Accra, Ghana',
    desc: 'A vibrant fashion pop-up event celebrating emerging Ghanaian designers, youth culture, and creative expression.',
    tags: ['Fashion', 'Youth', 'Culture'],
    featured: false,
  },
  {
    title: 'Jaywillz Studios Production Campaign',
    type: 'Production',
    date: 'September 2023',
    location: 'Accra, Ghana',
    desc: 'A major brand photography and video campaign produced by our in-house creative studio for a premium lifestyle brand.',
    tags: ['Photography', 'Video', 'Production'],
    featured: false,
  },
  {
    title: 'Royal Touch Model Casting Day',
    type: 'Casting',
    date: 'August 2023',
    location: 'Accra, Ghana',
    desc: 'Open casting day for our Royal Touch Modeling Agency, discovering fresh talent for upcoming campaigns and shows.',
    tags: ['Casting', 'Modeling', 'Agency'],
    featured: false,
  },
]

function EventsPage() {
  const featured = events.filter(e => e.featured)
  const others = events.filter(e => !e.featured)

  return (
    <div className="bg-black pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 40% 60%, rgba(201,168,76,0.06) 0%, transparent 60%)',
        }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-gold text-xs font-medium tracking-widest uppercase">Events & Projects</span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            Events & <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-gray-400 text-xl leading-relaxed">
            Behind the scenes and on the spotlight — our portfolio of productions, performances, campaigns, and collaborations.
          </p>
        </div>
      </section>

      {/* Featured Events */}
      <section className="pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-divider mb-8" />
          <h2 className="font-display font-bold text-2xl text-white mb-8">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((event) => (
              <div key={event.title} className="bg-zinc-950 border border-gold/20 rounded-3xl overflow-hidden card-hover">
                {/* Visual placeholder */}
                <div className="aspect-[16/9] bg-gradient-to-br from-gold/10 to-black flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl mb-2">
                      {event.type === 'Fashion Show' ? '👗' : event.type === 'Performance' ? '🎭' : '⭐'}
                    </div>
                    <div className="text-gold text-xs uppercase tracking-widest">{event.type}</div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-gold text-xs uppercase tracking-widest">{event.date}</span>
                    <span className="text-white/20">•</span>
                    <span className="text-gray-500 text-xs">{event.location}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-white mb-2">{event.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{event.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {event.tags.map(tag => (
                      <span key={tag} className="text-xs px-3 py-1 rounded-full bg-gold/10 text-gold border border-gold/20">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Events */}
      <section className="pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-divider mb-8" />
          <h2 className="font-display font-bold text-2xl text-white mb-8">All Events & Projects</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {others.map((event) => (
              <div key={event.title} className="bg-zinc-950 border border-white/10 rounded-2xl p-6 card-hover">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-gold text-xs uppercase tracking-widest font-medium">{event.type}</span>
                </div>
                <h3 className="font-display font-semibold text-lg text-white mb-2">{event.title}</h3>
                <div className="flex items-center gap-2 text-gray-500 text-xs mb-3">
                  <span>{event.date}</span>
                  <span>•</span>
                  <span>{event.location}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{event.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {event.tags.map(tag => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hire CTA */}
      <section className="py-16 px-4 sm:px-6 bg-zinc-950/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl text-white mb-4">
            Book Us for Your <span className="gradient-text">Event</span>
          </h2>
          <p className="text-gray-400 mb-8">Need models, dancers, or full production for your next event or campaign? We deliver excellence.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/hire" className="btn-gold px-8 py-4 rounded-full text-sm font-semibold">Book Talent Now</Link>
            <Link to="/contact" className="btn-outline-gold px-8 py-4 rounded-full text-sm">Discuss Your Event</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
