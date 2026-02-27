export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'flex-end',
      padding: '0 4rem 6rem', position: 'relative', overflow: 'hidden',
      background: 'var(--black)',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 80% at 65% 40%, rgba(0,255,106,0.07) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 20% 80%, rgba(0,255,106,0.04) 0%, transparent 60%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(0,255,106,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,106,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="hero-content" style={{ position: 'relative', zIndex: 10, maxWidth: 900 }}>
        <div style={{
          display: 'inline-block', fontSize: '0.6rem', letterSpacing: '0.3em',
          textTransform: 'uppercase', color: 'var(--green)',
          border: '1px solid rgba(0,255,106,0.3)', padding: '0.4rem 1rem', marginBottom: '2rem',
          opacity: 0, animation: 'fadeUp 0.8s forwards 0.3s',
        }}>Medellín, Colombia · 1992</div>

        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(6rem, 15vw, 14rem)',
          lineHeight: 0.88, letterSpacing: '-0.02em',
          opacity: 0, animation: 'fadeUp 1s forwards 0.5s',
        }}>
          FEID<br />
          <span style={{ display: 'block', color: 'var(--green)', textShadow: '0 0 80px rgba(0,255,106,0.3)' }}>
            FERXXO
          </span>
        </h1>

        <p style={{
          marginTop: '2rem', fontSize: '0.7rem', letterSpacing: '0.15em',
          color: 'rgba(240,240,240,0.5)', textTransform: 'uppercase',
          opacity: 0, animation: 'fadeUp 0.8s forwards 0.9s',
        }}>
          Cantante · Compositor · Productor · <b style={{ color: 'var(--green)' }}>El paisa que conquista el mundo</b>
        </p>
      </div>

      <div style={{
        position: 'absolute', top: '50%', right: '4rem',
        transform: 'translateY(-50%) rotate(90deg)',
        fontSize: '0.55rem', letterSpacing: '0.4em',
        color: 'rgba(240,240,240,0.2)',
        opacity: 0, animation: 'fadeIn 1s forwards 1.2s',
      }}>SALOMÓN VILLADA HOYOS · EST. 2015</div>

      <div style={{
        position: 'absolute', bottom: '2rem', right: '4rem',
        display: 'flex', alignItems: 'center', gap: '0.8rem',
        fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase',
        color: 'rgba(240,240,240,0.35)',
        opacity: 0, animation: 'fadeIn 1s forwards 1.5s',
      }}>
        <div style={{
          width: 50, height: 1,
          background: 'linear-gradient(90deg, transparent, var(--green))',
          animation: 'expandLine 2s ease-in-out infinite',
        }} />
        Scroll
      </div>

      <style>{`
        @keyframes expandLine {
          0% { transform: scaleX(0); transform-origin: left; }
          50% { transform: scaleX(1); transform-origin: left; }
          51% { transform: scaleX(1); transform-origin: right; }
          100% { transform: scaleX(0); transform-origin: right; }
        }
      `}</style>
    </section>
  )
}
