import { useState } from 'react'
import { collabs } from '../data'

function CollabCard({ collab, delay }) {
  const [hovered, setHovered] = useState(false)
  const [imgError, setImgError] = useState(false)

  // Artist initials as fallback
  const initials = collab.artist.split(' ').map(w => w[0]).join('').slice(0, 2)

  return (
    <div
      className="collab-card reveal"
      style={{
        background: hovered ? '#111' : 'var(--dark)',
        padding: '2.5rem',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        border: hovered ? '1px solid rgba(0,255,106,0.2)' : '1px solid transparent',
        transition: 'background 0.4s, border-color 0.4s',
        transitionDelay: delay,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Green gradient overlay on hover */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(0,255,106,0.05) 0%, transparent 60%)',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.4s',
        pointerEvents: 'none',
      }} />

      {/* Artist image area */}
      <div style={{
        width: '105%', height: 320, marginBottom: '1.5rem',
        position: 'relative', overflow: 'hidden',
        background: 'var(--gray)',
      }}>
        {!imgError ? (
          <img
            src={collab.image}
            alt={collab.artist}
            onError={() => setImgError(true)}
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              position: 'absolute', inset: 0,
              filter: 'grayscale(30%) contrast(1.1)',
              transform: hovered ? 'scale(1.08)' : 'scale(1)',
              transition: 'transform 0.5s cubic-bezier(.16,1,.3,1)',
            }}
          />
        ) : (
          <div style={{
            width: '100%', height: '100%', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Bebas Neue', sans-serif", fontSize: '4rem',
            color: 'rgba(0,255,106,0.3)',
            background: 'linear-gradient(135deg, var(--gray), var(--gray-light))',
          }}>{initials}</div>
        )}
        {/* Green tint overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: hovered ? 'rgba(0,255,106,0.1)' : 'transparent',
          transition: 'background 0.4s',
        }} />
      </div>

      <div style={{ fontSize: '0.55rem', letterSpacing: '0.3em', color: 'rgba(0,255,106,0.4)', marginBottom: '1rem' }}>
        {collab.num}
      </div>
      <div style={{
        fontFamily: "'Archivo Black', sans-serif", fontSize: '1.3rem', marginBottom: '0.4rem',
        color: hovered ? 'var(--green)' : 'var(--white)',
        transition: 'color 0.3s',
      }}>{collab.artist}</div>
      <div style={{ fontSize: '0.7rem', color: 'rgba(240,240,240,0.45)', marginBottom: '1rem', fontStyle: 'italic' }}>
        {collab.song}
      </div>
      <span style={{
        display: 'inline-block', fontSize: '0.5rem', letterSpacing: '0.2em',
        textTransform: 'uppercase', border: '1px solid rgba(0,255,106,0.3)',
        color: 'rgba(0,255,106,0.7)', padding: '0.25rem 0.6rem',
      }}>{collab.tag}</span>

      <span style={{
        position: 'absolute', bottom: '2.5rem', right: '2.5rem',
        fontSize: '1.2rem',
        color: hovered ? 'var(--green)' : 'transparent',
        transform: hovered ? 'rotate(0deg)' : 'rotate(-45deg)',
        transition: 'all 0.3s',
      }}>→</span>
    </div>
  )
}

export default function Collabs() {
  return (
    <section id="collabs" style={{
      padding: '8rem 4rem', background: 'var(--black)',
      borderTop: '1px solid var(--gray)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '5rem' }}>
        <div>
          <div className="section-label reveal">Sección 02</div>
          <h2 className="section-title reveal">COLLABS</h2>
        </div>
        <p className="reveal" style={{
          fontSize: '0.65rem', color: 'rgba(240,240,240,0.35)',
          maxWidth: 280, textAlign: 'right', lineHeight: 1.6, transitionDelay: '0.2s',
        }}>
          El paisa que logra que todos quieran estar en su mundo
        </p>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1.5px',
      }}>
        {collabs.map((c, i) => (
          <CollabCard key={c.num} collab={c} delay={`${0.05 + i * 0.05}s`} />
        ))}
      </div>
    </section>
  )
}
