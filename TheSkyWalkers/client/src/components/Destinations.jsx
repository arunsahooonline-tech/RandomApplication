import React from 'react'

const sample = [
  {
    id: 'fj-1',
    title: 'Himalayan Skywalk',
    location: 'Nepal',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=60',
    desc: 'Experience the thin-air trails and panoramic vistas along the high Himalayan ridges.'
  },
  {
    id: 'fj-2',
    title: 'Patagonia Ridge',
    location: 'Chile',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=60&fit=crop',
    desc: 'Wind-swept plateaus and giant glaciers create a dramatic backdrop for skywalk adventures.'
  },
  {
    id: 'fj-3',
    title: 'Alpine Promenade',
    location: 'Switzerland',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=60&crop=entropy',
    desc: 'Crisp air, glass bridges and cozy mountain villages — perfect for experienced walkers.'
  }
]

export default function Destinations() {
  return (
    <section id="destinations" className="destinations-section">
      <div className="destinations-inner">
        <h2>Top Destinations</h2>
        <p className="destro-sub">Hand-picked skywalks and elevated experiences from around the world.</p>

        <div className="dest-grid">
          {sample.map(d => (
            <article key={d.id} className="dest-card">
              <div className="dest-image" style={{backgroundImage:`url(${d.image})`}} aria-hidden></div>
              <div className="dest-body">
                <h3>{d.title}</h3>
                <div className="muted">{d.location}</div>
                <p>{d.desc}</p>
                <div style={{marginTop:8}}>
                  <button className="cta-button">Learn more</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
