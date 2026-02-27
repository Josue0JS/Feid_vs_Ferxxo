import { marqueeItems } from '../data'

export default function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems]
  return (
    <div style={{
      overflow: 'hidden',
      borderTop: '1px solid rgba(0,255,106,0.1)',
      borderBottom: '1px solid rgba(0,255,106,0.1)',
      padding: '1rem 0',
      background: 'rgba(0,255,106,0.02)',
    }}>
      <div style={{
        display: 'flex', gap: '3rem',
        animation: 'marquee 18s linear infinite',
        width: 'max-content',
      }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '1rem', letterSpacing: '0.2em',
            color: 'rgba(0,255,106,0.4)', whiteSpace: 'nowrap', flexShrink: 0,
          }}>
            {item}
            <span style={{ color: 'rgba(0,255,106,0.2)', fontSize: '0.4rem', margin: '0 1.5rem' }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
