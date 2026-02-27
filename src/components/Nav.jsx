export default function Nav() {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '1.2rem 4rem',
      borderBottom: '1px solid rgba(0,255,106,0.1)',
      background: 'rgba(5,5,5,0.85)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
    }}>
      <a href="#hero" style={{
        fontFamily: "'Bebas Neue', sans-serif", fontSize: '2rem',
        letterSpacing: '0.2em', color: 'var(--green)', textDecoration: 'none',
      }}>FEID</a>

      <ul className="nav-links" style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }}>
        {[['#carrera','Carrera'],['#collabs','Collabs'],['#albumes','Álbumes'],['#vs','Feid vs Ferxxo']].map(([href, label]) => (
          <li key={href}>
            <a href={href} style={{
              color: 'rgba(240,240,240,0.6)', textDecoration: 'none',
              fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase',
              transition: 'color 0.3s',
            }}
            onMouseEnter={e => e.target.style.color = 'var(--green)'}
            onMouseLeave={e => e.target.style.color = 'rgba(240,240,240,0.6)'}
            >{label}</a>
          </li>
        ))}
      </ul>

      <div style={{
        width: 8, height: 8, borderRadius: '50%', background: 'var(--green)',
        boxShadow: '0 0 12px var(--green)', animation: 'pulse 2s infinite',
      }} />
    </nav>
  )
}
