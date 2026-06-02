import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const divisions = [
  {
    name: 'Glam Models Africa',
    category: 'Modeling Academy',
    description: 'Professional modeling training, grooming, confidence building, runway training, and talent development.',
    icon: '👗',
    color: 'from-rose-900/30 to-black',
  },
  {
    name: 'Glam Model Management',
    category: 'Talent Management',
    description: 'Connecting developed talents to agencies, scouts, brands, and professional opportunities worldwide.',
    icon: '🌟',
    color: 'from-amber-900/30 to-black',
  },
  {
    name: 'Groove Dance Academy',
    category: 'Dance Training',
    description: 'Dance training and development focused on technique, performance, creativity, and discipline.',
    icon: '💃',
    color: 'from-purple-900/30 to-black',
  },
  {
    name: '4Bent Dance Crew',
    category: 'Performance',
    description: 'A premier performance and entertainment dance collective for events, activations, and collaborations.',
    icon: '🎭',
    color: 'from-blue-900/30 to-black',
  },
  {
    name: 'Glam Creators & Influencers',
    category: 'Digital Content',
    description: 'Digital content creation, brand collaborations, social media influence, and entertainment.',
    icon: '📱',
    color: 'from-green-900/30 to-black',
  },
  {
    name: 'Jaywillz Studios',
    category: 'Media Production',
    description: 'Creative media production: photography, videography, content production, branding, and visual storytelling.',
    icon: '🎬',
    color: 'from-indigo-900/30 to-black',
  },
]

const services = [
  'Talent Development', 'Talent Management', 'Model Training', 'Dance Training',
  'Influencer Marketing', 'Content Creation', 'Event Performances', 'Photography',
  'Videography', 'Brand Activations',
]

const stats = [
  { number: '200+', label: 'Talents Developed' },
  { number: '8', label: 'Divisions & Brands' },
  { number: '50+', label: 'Brand Partnerships' },
  { number: '5+', label: 'Years of Excellence' },
]

const talents = [
  { name: 'Ama Owusu', role: 'Model & Brand Ambassador', division: 'Glam Models Africa' },
  { name: 'Kofi Mensah', role: 'Dancer & Choreographer', division: '4Bent Dance Crew' },
  { name: 'Adwoa Darko', role: 'Content Creator', division: 'Glam Creators' },
  { name: 'Kwame Asante', role: 'Runway Model', division: 'Glam Models Africa' },
  { name: 'Abena Boateng', role: 'Influencer & Host', division: 'The Trendsetters' },
  { name: 'Yaw Frimpong', role: 'Videographer', division: 'Jaywillz Studios' },
]

function AvatarPlaceholder({ name, index }: { name: string; index: number }) {
  const colors = ['#C9A84C', '#8B6914', '#E8C96B', '#A07830', '#D4A850', '#7A5A0A']
  const initials = name.split(' ').map(n => n[0]).join('')
  return (
    <div
      className="w-full h-full flex items-center justify-center text-4xl font-bold font-display"
      style={{ background: `linear-gradient(135deg, ${colors[index % colors.length]}22, ${colors[(index + 2) % colors.length]}44)`, color: colors[index % colors.length] }}
    >
      {initials}
    </div>
  )
}

function HomePage() {
  return (
    <div className="bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-black" />
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(201,168,76,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(201,168,76,0.05) 0%, transparent 50%)',
          }} />
          {/* Decorative lines */}
          <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
          <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-gold/30 rounded-full px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-gold text-xs font-medium tracking-widest uppercase">Ghana's Premier Talent Company</span>
          </div>

          <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none mb-6">
            <span className="block text-white">Developing Talent.</span>
            <span className="block gradient-text">Creating Opportunities.</span>
            <span className="block text-white">Building the Future.</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Glam House Entertainment — Ghana's leading talent development, management, and entertainment company.
            We discover, train, and elevate Africa's finest creative minds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link to="/join" className="btn-gold px-8 py-4 rounded-full text-base font-semibold w-full sm:w-auto">
              Join Our Family
            </Link>
            <Link to="/hire" className="btn-outline-gold px-8 py-4 rounded-full text-base w-full sm:w-auto">
              Hire Talent
            </Link>
            <Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm underline underline-offset-4">
              Learn Our Story
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-black text-3xl md:text-4xl gradient-text">{stat.number}</div>
                <div className="text-gray-500 text-xs uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gold/30 rounded-full flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-gold rounded-full" />
          </div>
        </div>
      </section>

      {/* Tagline Banner */}
      <section className="bg-gold-gradient py-4 overflow-hidden">
        <div className="flex gap-12 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          {Array(6).fill(null).map((_, i) => (
            <span key={i} className="text-black font-bold text-sm uppercase tracking-widest flex-shrink-0">
              ✦ Where Talent Meets Opportunity ✦ Glam House Entertainment ✦ Ghana, West Africa
            </span>
          ))}
        </div>
      </section>

      {/* About Intro */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="section-divider mb-6" />
              <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6 leading-tight">
                Africa's Rising<br /><span className="gradient-text">Talent Empire</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Founded in Ghana, Glam House Entertainment is more than a company — it's a movement. We exist to discover raw potential, nurture it with world-class training, and unleash it onto the global stage.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Across modeling, dance, content creation, media production, and influencer marketing, we are building the next generation of African creative powerhouses — disciplined, confident, and industry-ready.
              </p>
              <Link to="/about" className="btn-gold px-6 py-3 rounded-full text-sm inline-block">
                Discover Our Story
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {['🎯 Vision-Driven', '💪 Discipline First', '🌍 Africa-Focused', '⭐ Excellence Always'].map((val) => (
                <div key={val} className="bg-zinc-950 border border-white/10 rounded-2xl p-6 card-hover">
                  <div className="text-2xl mb-3">{val.split(' ')[0]}</div>
                  <div className="text-white font-medium text-sm">{val.split(' ').slice(1).join(' ')}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="py-24 px-4 sm:px-6 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="section-divider mx-auto mb-6" />
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
              Our <span className="gradient-text">Divisions</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Eight specialized divisions working together to create the ultimate talent ecosystem in Africa.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.map((div, i) => (
              <Link
                key={div.name}
                to="/divisions"
                className={`group relative bg-gradient-to-br ${div.color} border border-white/10 rounded-2xl p-6 card-hover block overflow-hidden`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-gold/10 transition-colors" />
                <div className="text-4xl mb-4">{div.icon}</div>
                <div className="text-gold text-xs uppercase tracking-widest mb-2 font-medium">{div.category}</div>
                <h3 className="font-display font-bold text-xl text-white mb-3">{div.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{div.description}</p>
                <div className="mt-4 text-gold text-sm font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn more <span>→</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/divisions" className="btn-outline-gold px-8 py-3 rounded-full text-sm inline-block">
              View All Divisions
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Talents */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="section-divider mx-auto mb-6" />
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
              Featured <span className="gradient-text">Talents</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Meet some of the incredible talents we've developed and continue to represent.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {talents.map((talent, i) => (
              <Link key={talent.name} to="/talents" className="group text-center block card-hover">
                <div className="aspect-square rounded-2xl overflow-hidden mb-3 border border-white/10 group-hover:border-gold/30 transition-colors">
                  <AvatarPlaceholder name={talent.name} index={i} />
                </div>
                <div className="font-semibold text-white text-sm">{talent.name}</div>
                <div className="text-gold text-xs mt-0.5">{talent.role}</div>
                <div className="text-gray-500 text-xs mt-0.5">{talent.division}</div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/talents" className="btn-gold px-8 py-3 rounded-full text-sm inline-block">
              View All Talents
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-4 sm:px-6 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="section-divider mx-auto mb-6" />
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
              What We <span className="gradient-text">Offer</span>
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {services.map((s) => (
              <span key={s} className="border border-gold/30 text-gold text-sm px-5 py-2 rounded-full hover:bg-gold/10 transition-colors cursor-default">
                {s}
              </span>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="btn-outline-gold px-8 py-3 rounded-full text-sm inline-block">
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative border border-gold/20 rounded-3xl p-12 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent" />
            <div className="relative z-10">
              <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-4">
                Ready to Make Your <span className="gradient-text">Move?</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                Whether you're a talent looking to grow or a brand seeking Africa's best — we're the bridge.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/join" className="btn-gold px-8 py-4 rounded-full text-base font-semibold w-full sm:w-auto">
                  Apply to Join Us
                </Link>
                <Link to="/hire" className="btn-outline-gold px-8 py-4 rounded-full text-base w-full sm:w-auto">
                  Hire Our Talents
                </Link>
                <Link to="/contact" className="btn-outline-gold px-8 py-4 rounded-full text-base w-full sm:w-auto">
                  Partner With Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
