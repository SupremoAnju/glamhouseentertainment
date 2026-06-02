import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/talents')({
  component: TalentsPage,
})

const talents = [
  { name: 'Ama Owusu', role: 'Runway Model', division: 'Glam Models Africa', specialty: 'Fashion & Editorial', tags: ['Runway', 'Editorial', 'Commercial'] },
  { name: 'Kofi Mensah', role: 'Dancer & Choreographer', division: '4Bent Dance Crew', specialty: 'Afrobeats & Contemporary', tags: ['Afrobeats', 'Contemporary', 'Choreography'] },
  { name: 'Adwoa Darko', role: 'Content Creator', division: 'Glam Creators', specialty: 'Lifestyle & Fashion Content', tags: ['Lifestyle', 'Fashion', 'Vlogs'] },
  { name: 'Kwame Asante', role: 'Model & Brand Ambassador', division: 'Royal Touch Agency', specialty: 'Brand Campaigns', tags: ['Commercial', 'Brand Ambassador', 'Print'] },
  { name: 'Abena Boateng', role: 'Influencer & Host', division: 'The Trendsetters', specialty: 'Fashion & Entertainment', tags: ['Fashion', 'Entertainment', 'Hosting'] },
  { name: 'Yaw Frimpong', role: 'Videographer', division: 'Jaywillz Studios', specialty: 'Fashion & Music Videos', tags: ['Video', 'Creative Director', 'Music'] },
  { name: 'Efua Asare', role: 'Fashion Model', division: 'Glam Models Africa', specialty: 'Haute Couture', tags: ['Haute Couture', 'Runway', 'Print'] },
  { name: 'Nana Mensah', role: 'Afrobeats Dancer', division: 'Groove Dance Academy', specialty: 'Afrofusion', tags: ['Afrobeats', 'Afrofusion', 'Performer'] },
  { name: 'Akosua Frimpong', role: 'Social Media Influencer', division: 'Glam Creators', specialty: 'Beauty & Lifestyle', tags: ['Beauty', 'Lifestyle', 'Brand Deals'] },
  { name: 'Kojo Appiah', role: 'Photographer', division: 'Jaywillz Studios', specialty: 'Portrait & Fashion', tags: ['Photography', 'Fashion', 'Portrait'] },
  { name: 'Maame Serwaa', role: 'Model & Presenter', division: 'Royal Touch Agency', specialty: 'TV & Events', tags: ['Presenting', 'Events', 'TV'] },
  { name: 'Fiifi Osei', role: 'Street Dancer', division: '4Bent Dance Crew', specialty: 'Hip-Hop & Locking', tags: ['Hip-Hop', 'Street Dance', 'Battle'] },
]

const divisions = ['All', 'Glam Models Africa', '4Bent Dance Crew', 'Glam Creators', 'Groove Dance Academy', 'Royal Touch Agency', 'Jaywillz Studios', 'The Trendsetters']

const accentColors = ['#C9A84C', '#E8C96B', '#A07830', '#D4A850', '#8B6914', '#B8952A']

function TalentCard({ talent, index }: { talent: typeof talents[0]; index: number }) {
  const initials = talent.name.split(' ').map(n => n[0]).join('')
  const color = accentColors[index % accentColors.length]
  return (
    <div className="bg-zinc-950 border border-white/10 rounded-2xl overflow-hidden card-hover group">
      {/* Avatar area */}
      <div className="aspect-[3/4] relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${color}15, #111)` }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display font-black text-7xl" style={{ color: `${color}40` }}>{initials}</span>
        </div>
        <div className="absolute inset-0 flex items-end p-4">
          <div className="flex flex-wrap gap-1">
            {talent.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-black/60 text-white/70 backdrop-blur-sm">{tag}</span>
            ))}
          </div>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <Link to="/hire" className="btn-gold px-4 py-2 rounded-full text-xs">Book</Link>
          <Link to="/contact" className="btn-outline-gold px-4 py-2 rounded-full text-xs">Enquire</Link>
        </div>
      </div>
      <div className="p-4">
        <div className="font-display font-bold text-white">{talent.name}</div>
        <div className="text-sm mt-0.5" style={{ color }}>{talent.role}</div>
        <div className="text-gray-500 text-xs mt-1">{talent.division}</div>
        <div className="text-gray-600 text-xs mt-1 italic">{talent.specialty}</div>
      </div>
    </div>
  )
}

function TalentsPage() {
  return (
    <div className="bg-black pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 60% 50%, rgba(201,168,76,0.06) 0%, transparent 60%)',
        }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-gold text-xs font-medium tracking-widest uppercase">Talent Directory</span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            Our <span className="gradient-text">Talents</span>
          </h1>
          <p className="text-gray-400 text-xl leading-relaxed">
            Discover Ghana's finest models, dancers, creators, influencers, and performers — all managed and developed by Glam House Entertainment.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            {divisions.map((d) => (
              <button
                key={d}
                className={`text-xs px-4 py-2 rounded-full border transition-all ${
                  d === 'All'
                    ? 'border-gold bg-gold text-black font-semibold'
                    : 'border-white/20 text-gray-400 hover:border-gold hover:text-gold'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Talent Grid */}
      <section className="pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {talents.map((talent, i) => (
              <TalentCard key={talent.name} talent={talent} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Hire CTA */}
      <section className="py-16 px-4 sm:px-6 bg-zinc-950/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl text-white mb-4">
            Find the Perfect <span className="gradient-text">Talent</span> for Your Brand
          </h2>
          <p className="text-gray-400 mb-8">
            Looking for a specific type of talent? We have models, dancers, influencers, creators, and performers ready to elevate your brand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/hire" className="btn-gold px-8 py-4 rounded-full text-sm font-semibold">Book a Talent</Link>
            <Link to="/contact" className="btn-outline-gold px-8 py-4 rounded-full text-sm">Enquire Now</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
