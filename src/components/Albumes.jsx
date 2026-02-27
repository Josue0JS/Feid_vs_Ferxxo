import { useState } from 'react'
import { albums } from '../data'

function AlbumCard({ album, delay }) {
  const [hovered, setHovered] = useState(false)
  const [imgError, setImgError] = useState(false)

  return (
    <div
      className="album-card reveal"
      style={{ minWidth: 280, position: 'relative', flexShrink: 0, cursor: 'pointer', transitionDelay: delay }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{
        width: '100%', aspectRatio: '1', background: 'var(--gray)',
        position: 'relative', overflow: 'hidden', marginBottom: '1.2rem',
      }}>
        {/* Album cover image */}
        {!imgError ? (
          <img
            src={album.image}
            alt={album.name}
            onError={() => setImgError(true)}
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              position: 'absolute', inset: 0,
              transform: hovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.4s cubic-bezier(.16,1,.3,1)',
              display: 'block',
            }}
          />
        ) : (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Bebas Neue', sans-serif", fontSize: '5rem',
            background: album.color,
            color: album.textColor,
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
            transition: 'transform 0.4s cubic-bezier(.16,1,.3,1)',
          }}>{album.label}</div>
        )}

        {/* Play overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: hovered ? 'rgba(0,255,106,0.85)' : 'rgba(0,255,106,0)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'var(--black)', fontWeight: 700,
          opacity: hovered ? 1 : 0,
          transition: 'all 0.4s',
        }}>▶ ESCUCHAR</div>
      </div>

      <div style={{ fontSize: '0.55rem', letterSpacing: '0.3em', color: 'rgba(0,255,106,0.5)', marginBottom: '0.4rem' }}>
        {album.year}
      </div>
      <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: '1rem', marginBottom: '0.3rem', lineHeight: 1.2 }}>
        {album.name}
      </div>
      <div style={{ fontSize: '0.6rem', color: 'rgba(240,240,240,0.4)', fontStyle: 'italic' }}>
        {album.genre}
      </div>
    </div>
  )
}

export default function Albumes() {
  return (
    <section id="albumes" style={{
      padding: '8rem 4rem', background: 'var(--darker)',
      borderTop: '1px solid var(--gray)', overflow: 'hidden',
    }}>
      <div className="section-label reveal">Sección 03</div>
      <h2 className="section-title reveal">ÁLBUMES</h2>

      <div style={{
        display: 'flex', gap: '2rem', marginTop: '5rem',
        overflowX: 'auto', paddingBottom: '2rem',
        scrollbarWidth: 'thin', scrollbarColor: 'var(--green) var(--gray)',
      }}>
        {albums.map((album, i) => (
          <AlbumCard key={album.year} album={album} delay={`${0.05 + i * 0.05}s`} />
        ))}
      </div>
    </section>
  )
}
