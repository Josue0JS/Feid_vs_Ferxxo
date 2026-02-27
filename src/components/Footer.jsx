export default function Footer() {
  return (
    <footer style={{
      padding: '4rem', borderTop: '1px solid var(--gray)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: 'var(--darker)',
    }}>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '3rem', color: 'rgba(0,255,106,0.2)', letterSpacing: '0.1em' }}>
        FEID
      </div>
      <div style={{ fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(240,240,240,0.25)', textTransform: 'uppercase', textAlign: 'right', lineHeight: 1.8 }}>
        Salomón Villada Hoyos · Medellín, Colombia<br />
        "Nunca olvides por qué empezaste"<br />
        © 2025 FERXXO. Todos los derechos reservados.
      </div>
    </footer>
  )
}
