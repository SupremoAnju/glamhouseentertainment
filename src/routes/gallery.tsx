import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/gallery')({
  component: GalleryPage,
})

const categories = ['All', 'Photography', 'Video', 'Fashion', 'Dance', 'Events', 'Behind the Scenes']

const galleryItems = [
  { type: 'photo', title: 'Annual Runway Show', cat: 'Fashion', icon: '👗', color: '#C9A84C' },
  { type: 'video', title: 'Behind the Scenes — Campaign Shoot', cat: 'Behind the Scenes', icon: '🎬', color: '#E8C96B' },
  { type: 'photo', title: 'Model Portfolio — Ama Owusu', cat: 'Photography', icon: '📸', color: '#A07830' },
  { type: 'video', title: '4Bent Dance Crew Performance', cat: 'Dance', icon: '💃', color: '#D4A850' },
  { type: 'photo', title: 'Brand Activation Campaign', cat: 'Events', icon: '⭐', color: '#C9A84C' },
  { type: 'photo', title: 'Groove Academy Training Session', cat: 'Dance', icon: '🕺', color: '#8B6914' },
  { type: 'video', title: 'Glam Creators Content Day', cat: 'Behind the Scenes', icon: '📱', color: '#E8C96B' },
  { type: 'photo', title: 'Editorial — The Trendsetters', cat: 'Fashion', icon: '✨', color: '#C9A84C' },
  { type: 'photo', title: 'Male Model Portfolio — Kwame', cat: 'Photography', icon: '📸', color: '#A07830' },
  { type: 'video', title: 'Concert Performance Reel', cat: 'Events', icon: '🎭', color: '#D4A850' },
  { type: 'photo', title: 'Studio Day — Jaywillz', cat: 'Photography', icon: '🎞️', color: '#C9A84C' },
  { type: 'video', title: 'Influencer Campaign — Beauty Brand', cat: 'Behind the Scenes', icon: '💄', color: '#E8C96B' },
  { type: 'photo', title: 'Royal Touch Fashion Editorial', cat: 'Fashion', icon: '👑', color: '#8B6914' },
  { type: 'photo', title: 'Group Performance — Dance Showcase', cat: 'Dance', icon: '🎶', color: '#D4A850' },
  { type: 'video', title: 'Music Video Production', cat: 'Video', icon: '🎵', color: '#C9A84C' },
  { type: 'photo', title: 'Casting Day Highlights', cat: 'Events', icon: '🌟', color: '#E8C96B' },
]

function GalleryPage() {
  return (
    <div className="bg-black pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 50% 40%, rgba(201,168,76,0.06) 0%, transparent 60%)',
        }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-gold text-xs font-medium tracking-widest uppercase">Media Gallery</span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            Media <span className="gradient-text">Gallery</span>
          </h1>
          <p className="text-gray-400 text-xl leading-relaxed">
            Photos, videos, campaigns, performances, and behind-the-scenes moments from the world of Glam House Entertainment.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`text-xs px-4 py-2 rounded-full border transition-all ${
                  i === 0
                    ? 'border-gold bg-gold text-black font-semibold'
                    : 'border-white/20 text-gray-400 hover:border-gold hover:text-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
            {galleryItems.map((item, i) => {
              const heights = ['aspect-square', 'aspect-[3/4]', 'aspect-[4/3]', 'aspect-[9/16]']
              const heightClass = heights[i % heights.length]
              return (
                <div key={item.title} className={`${heightClass} break-inside-avoid rounded-xl overflow-hidden card-hover group relative cursor-pointer`}
                  style={{ background: `linear-gradient(135deg, ${item.color}15, #111)` }}>
                  {/* Content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-5xl opacity-30">{item.icon}</div>
                  </div>
                  {/* Video indicator */}
                  {item.type === 'video' && (
                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1 text-xs text-white flex items-center gap-1">
                      <span>▶</span>
                    </div>
                  )}
                  {/* Category badge */}
                  <div className="absolute top-2 left-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm" style={{ color: item.color }}>{item.cat}</span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <div>
                      <div className="text-white font-semibold text-sm">{item.title}</div>
                      <div className="text-gold text-xs mt-1">{item.type === 'video' ? '▶ Watch' : '🔍 View'}</div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Production CTA */}
      <section className="py-16 px-4 sm:px-6 bg-zinc-950/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl text-white mb-4">
            Need Creative <span className="gradient-text">Production?</span>
          </h2>
          <p className="text-gray-400 mb-8">
            Jaywillz Studios delivers world-class photography, videography, and creative production for your brand or campaign.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/hire" className="btn-gold px-8 py-4 rounded-full text-sm font-semibold">Book a Production</Link>
            <Link to="/contact" className="btn-outline-gold px-8 py-4 rounded-full text-sm">Get in Touch</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
