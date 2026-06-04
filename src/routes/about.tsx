import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

const values = [
  { icon: '🎯', title: 'Excellence', desc: 'We pursue the highest standards in everything we do — from training to representation.' },
  { icon: '💡', title: 'Innovation', desc: 'We embrace creativity, new ideas, and forward-thinking approaches to talent development.' },
  { icon: '🤝', title: 'Integrity', desc: 'We build trust through honesty, transparency, and respect for every talent we serve.' },
  { icon: '🌍', title: 'Community', desc: 'We uplift individuals while building a vibrant, supportive creative ecosystem in Africa.' },
  { icon: '📚', title: 'Discipline', desc: 'We believe greatness is built through consistent effort, structure, and professional standards.' },
  { icon: '🚀', title: 'Opportunity', desc: 'We open doors — connecting talent with brands, agencies, and platforms to grow.' },
]

const team = [
  {
    name: 'McPherson Anju Nelson',
    role: 'Talent & Team Manager',
    division: 'Glam House Entertainment',
    photo: '/images/leadership/mcpherson-anju-nelson.jpg',
    desc: 'Oversees talent development, team operations, talent coordination, and strategic growth across all divisions under Glam House Entertainment.',
  },
  {
    name: 'Abdul-Rauf Sulleymana',
    role: 'Project & Corporate Manager',
    division: 'Glam House Entertainment',
    photo: '/images/leadership/abdulrauf-sulleymana.jpg',
    desc: 'Leads project execution, strategic partnerships, corporate relations, business development, and organizational growth initiatives.',
  },
  {
    name: 'Abu Safian Kafaba',
    role: 'Project & Corporate Assistant Manager',
    division: 'Glam House Entertainment',
    photo: '/images/leadership/abu-safian-kafaba.jpg',
    desc: 'Supports project management, administrative operations, stakeholder engagement, and internal coordination across all divisions.',
  },
  {
    name: 'Godson Francis Ajay Junior',
    role: 'Lead Studio Manager',
    division: 'Jaywillz Studios | Glam House Entertainment',
    photo: '/images/leadership/godson-francis-ajay-junior.jpg',
    desc: 'Oversees studio operations, creative production, photography, videography, media development, and content production services.',
  },
]

function AboutPage() {
  return (
    <div className="bg-black pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(201,168,76,0.06) 0%, transparent 60%)',
        }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-gold text-xs font-medium tracking-widest uppercase">Our Story</span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6">
            About <span className="gradient-text">Glam House</span>
          </h1>
          <p className="text-gray-400 text-xl leading-relaxed">
            A story of passion, purpose, and the relentless pursuit of Africa's creative potential.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="section-divider mb-6" />
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-6">
                Where It All Began
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Glam House Entertainment was founded with a singular vision: to transform Ghana's creative landscape by building a world-class talent development ecosystem. We saw untapped potential in Ghana's youth — models, dancers, creators, and performers who lacked the platform, training, and representation they deserved.
                </p>
                <p>
                  From humble beginnings, we grew into a multi-division entertainment company that spans modeling, dance, content creation, influencer marketing, media production, and youth culture. Each division was born from a real need — a gap in the market that our team was uniquely positioned to fill.
                </p>
                <p>
                  Today, Glam House Entertainment stands as one of Ghana's most dynamic and forward-thinking talent companies, with a reputation built on discipline, excellence, and genuine care for our talents' long-term growth.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-zinc-950 border border-white/10 rounded-3xl p-8 space-y-6">
                <div className="border-l-2 border-gold pl-4">
                  <div className="text-gold text-xs uppercase tracking-widest mb-1">Founded</div>
                  <div className="text-white font-semibold">Ghana, West Africa</div>
                </div>
                <div className="border-l-2 border-gold pl-4">
                  <div className="text-gold text-xs uppercase tracking-widest mb-1">Focus</div>
                  <div className="text-white font-semibold">Talent Development & Entertainment</div>
                </div>
                <div className="border-l-2 border-gold pl-4">
                  <div className="text-gold text-xs uppercase tracking-widest mb-1">Divisions</div>
                  <div className="text-white font-semibold">8 Specialized Creative Brands</div>
                </div>
                <div className="border-l-2 border-gold pl-4">
                  <div className="text-gold text-xs uppercase tracking-widest mb-1">Mission</div>
                  <div className="text-white font-semibold">Developing Africa's Creative Future</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 px-4 sm:px-6 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-gold/10 to-black border border-gold/20 rounded-3xl p-8">
              <div className="w-12 h-12 bg-gold-gradient rounded-full flex items-center justify-center mb-6">
                <span className="text-black text-xl">👁</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-4">Our Vision</h3>
              <p className="text-gray-300 leading-relaxed">
                To become Africa's most recognized and respected talent development, management, and entertainment company — a beacon of excellence that showcases Africa's creative genius to the world.
              </p>
            </div>
            <div className="bg-zinc-950 border border-white/10 rounded-3xl p-8">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-gold text-xl">🎯</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-4">Our Mission</h3>
              <p className="text-gray-300 leading-relaxed">
                To develop disciplined, creative, confident, and industry-ready talents while creating sustainable opportunities for growth, visibility, and professional success across Africa and the global stage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-divider mx-auto mb-6" />
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Our Core <span className="gradient-text">Values</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((val) => (
              <div key={val.title} className="bg-zinc-950 border border-white/10 rounded-2xl p-6 card-hover">
                <div className="text-3xl mb-4">{val.icon}</div>
                <h3 className="font-display font-bold text-xl text-white mb-2">{val.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 px-4 sm:px-6 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="section-divider mx-auto mb-6" />
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Leadership <span className="gradient-text">Team</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-base">
              The executive team guiding the vision, growth, and development of talent across every division of Glam House Entertainment.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="group relative bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden transition-all duration-500 hover:border-gold/40 hover:shadow-[0_0_40px_rgba(201,168,76,0.12)]"
              >
                {/* Photo */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                  {/* Gold accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display font-bold text-white text-lg leading-snug mb-1 group-hover:text-gold transition-colors duration-300">
                    {member.name}
                  </h3>
                  <div className="text-gold text-xs font-semibold uppercase tracking-wider mb-1">
                    {member.role}
                  </div>
                  <div className="text-gray-500 text-xs mb-4 pb-4 border-b border-white/5">
                    {member.division}
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {member.desc}
                  </p>
                </div>

                {/* Subtle corner accent */}
                <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'radial-gradient(circle at top right, rgba(201,168,76,0.15), transparent 70%)' }}
                />
              </div>
            ))}
          </div>

          {/* Footer statement */}
          <p className="text-center text-gray-500 text-sm mt-10 max-w-2xl mx-auto italic">
            Together, the leadership team oversees and supports all divisions operating under Glam House Entertainment.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl text-white mb-6">
            Be Part of the <span className="gradient-text">Story</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/join" className="btn-gold px-8 py-4 rounded-full text-sm font-semibold">Apply to Join</Link>
            <Link to="/contact" className="btn-outline-gold px-8 py-4 rounded-full text-sm">Partner With Us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
