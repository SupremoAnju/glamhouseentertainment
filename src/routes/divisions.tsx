import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/divisions')({
  component: DivisionsPage,
})

const divisions = [
  {
    id: 'glam-models-africa',
    name: 'Glam Models Africa',
    category: 'Modeling Academy',
    tagline: 'Training Tomorrow\'s Supermodels',
    description: 'Glam Models Africa is a professional modeling academy that provides comprehensive training for aspiring models. Our programs cover runway techniques, posing, confidence building, grooming, deportment, and the business of modeling.',
    features: ['Runway Training', 'Posing & Expression', 'Grooming & Deportment', 'Confidence Building', 'Industry Knowledge', 'Portfolio Development'],
    icon: '👗',
    accent: '#C9A84C',
    bg: 'from-rose-950/40 via-zinc-950 to-black',
  },
  {
    id: 'glam-model-management',
    name: 'Glam Model Management',
    category: 'Talent Management',
    tagline: 'Your Career, Our Commitment',
    description: 'Our talent management division connects developed talents to premium opportunities. We represent models, negotiate contracts, and build long-term careers through strategic brand partnerships, agency collaborations, and professional placements.',
    features: ['Talent Representation', 'Contract Negotiation', 'Brand Partnerships', 'Agency Connections', 'Career Strategy', 'Professional Bookings'],
    icon: '🌟',
    accent: '#E8C96B',
    bg: 'from-amber-950/40 via-zinc-950 to-black',
  },
  {
    id: '4bg-academy',
    name: '4BG Academy',
    category: 'Dance Training',
    tagline: 'Move with Purpose. Perform with Power.',
    description: '4BG Academy, formerly Groove Dance Academy, is the dance training and talent development division of Glam House Entertainment. The academy focuses on dance education, performance development, discipline, creativity, choreography, and professional growth for aspiring dancers.',
    features: ['Contemporary Dance', 'Afrobeats & Afrofusion', 'Hip-Hop & Street Dance', 'Performance Training', 'Choreography', 'Stage Craft'],
    icon: '💃',
    accent: '#A07830',
    bg: 'from-purple-950/40 via-zinc-950 to-black',
  },
  {
    id: '4bent-dance-crew',
    name: '4Bent Dance Crew',
    category: 'Performance Collective',
    tagline: 'Performance That Moves the Crowd',
    description: '4Bent Dance Crew is a dynamic performance and entertainment collective that brings electrifying energy to every stage. Available for events, concerts, brand activations, TV productions, and creative collaborations.',
    features: ['Event Performances', 'Brand Activations', 'TV & Media', 'Concert Appearances', 'Corporate Events', 'Creative Collaborations'],
    icon: '🎭',
    accent: '#C9A84C',
    bg: 'from-blue-950/40 via-zinc-950 to-black',
  },
  {
    id: 'glam-creators',
    name: 'Glam Creators & Influencers',
    category: 'Digital Content',
    tagline: 'Creating Content That Connects',
    description: 'Our digital division develops and manages content creators and social media influencers who drive authentic engagement. We handle brand collaborations, content strategy, and monetization for Africa\'s most creative digital personalities.',
    features: ['Content Strategy', 'Brand Collaborations', 'Social Media Growth', 'Influencer Campaigns', 'Content Production', 'Monetization'],
    icon: '📱',
    accent: '#E8C96B',
    bg: 'from-green-950/40 via-zinc-950 to-black',
  },
  {
    id: 'the-trendsetters',
    name: 'The Trendsetters',
    category: 'Youth Culture',
    tagline: 'Setting the Standard for Africa\'s Youth',
    description: 'The Trendsetters is a vibrant youth culture, fashion, and lifestyle community. We celebrate creativity, promote emerging trends, and provide a platform for young innovators to express themselves and build their personal brands.',
    features: ['Fashion & Style', 'Youth Culture', 'Lifestyle Content', 'Trend Curation', 'Community Building', 'Brand Activations'],
    icon: '✨',
    accent: '#D4A850',
    bg: 'from-pink-950/40 via-zinc-950 to-black',
  },
  {
    id: 'jaywillz-studios',
    name: 'Jaywillz Studios',
    category: 'Creative Media Production',
    tagline: 'Telling Stories Through the Lens',
    description: 'Jaywillz Studios is our in-house creative production powerhouse. We deliver professional photography, videography, branding, and visual storytelling for talents, brands, campaigns, and entertainment productions.',
    features: ['Professional Photography', 'Videography', 'Brand Identity', 'Visual Storytelling', 'Campaign Production', 'Content Creation'],
    icon: '🎬',
    accent: '#C9A84C',
    bg: 'from-indigo-950/40 via-zinc-950 to-black',
  },
  {
    id: 'royal-touch',
    name: 'Royal Touch Modeling Agency',
    category: 'Modeling Agency',
    tagline: 'Royalty in Every Step',
    description: 'Royal Touch Modeling Agency represents the elite of our modeling talent. A premium agency dedicated to placing top models with luxury brands, high-fashion editorials, and international opportunities.',
    features: ['Luxury Brand Representation', 'Fashion Editorial', 'International Placement', 'Commercial Modeling', 'Brand Ambassadorships', 'Print & Digital'],
    icon: '👑',
    accent: '#E8C96B',
    bg: 'from-yellow-950/40 via-zinc-950 to-black',
  },
]

function DivisionsPage() {
  return (
    <div className="bg-black pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 70% 50%, rgba(201,168,76,0.06) 0%, transparent 60%)',
        }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-gold text-xs font-medium tracking-widest uppercase">Our Ecosystem</span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            Our <span className="gradient-text">Divisions</span>
          </h1>
          <p className="text-gray-400 text-xl leading-relaxed">
            Eight specialized divisions. One unified vision. Creating Africa's premier talent and entertainment ecosystem.
          </p>
        </div>
      </section>

      {/* Divisions Grid */}
      <section className="pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {divisions.map((div, index) => (
            <div
              key={div.id}
              className={`bg-gradient-to-br ${div.bg} border border-white/10 rounded-3xl overflow-hidden card-hover`}
            >
              <div className={`grid md:grid-cols-5 ${index % 2 === 1 ? 'md:grid-flow-dense' : ''}`}>
                {/* Icon/Visual Side */}
                <div className={`md:col-span-2 ${index % 2 === 1 ? 'md:order-2' : ''} p-8 flex items-center justify-center`}>
                  <div className="text-center">
                    <div className="text-8xl mb-4">{div.icon}</div>
                    <div className="inline-block border rounded-full px-3 py-1 text-xs uppercase tracking-widest" style={{ borderColor: div.accent, color: div.accent }}>
                      {div.category}
                    </div>
                  </div>
                </div>
                {/* Content Side */}
                <div className={`md:col-span-3 ${index % 2 === 1 ? 'md:order-1' : ''} p-8 md:p-10 flex flex-col justify-center`}>
                  <h2 className="font-display font-black text-3xl md:text-4xl text-white mb-2">{div.name}</h2>
                  <p className="font-display italic mb-4" style={{ color: div.accent }}>{div.tagline}</p>
                  <p className="text-gray-400 leading-relaxed mb-6">{div.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {div.features.map((f) => (
                      <span key={f} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Link to="/contact" className="btn-gold px-5 py-2.5 rounded-full text-sm">
                      Partner with Us
                    </Link>
                    <Link to="/hire" className="btn-outline-gold px-5 py-2.5 rounded-full text-sm">
                      Book Talent
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 bg-zinc-950/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl text-white mb-4">
            Which Division Is <span className="gradient-text">Right for You?</span>
          </h2>
          <p className="text-gray-400 mb-8">Whether you're a talent ready to grow or a brand seeking creative power — we have a division for you.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/join" className="btn-gold px-8 py-4 rounded-full text-sm font-semibold">Apply to Join</Link>
            <Link to="/contact" className="btn-outline-gold px-8 py-4 rounded-full text-sm">Get in Touch</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
