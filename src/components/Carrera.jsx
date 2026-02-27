import { milestones } from '../data'

export default function Carrera() {
  return (
    <section id="carrera" style={{
      padding: '8rem 4rem', background: 'var(--darker)',
      borderTop: '1px solid var(--gray)', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', bottom: '-2rem', right: '-1rem',
        fontFamily: "'Bebas Neue', sans-serif", fontSize: '12rem',
        color: 'rgba(0,255,106,0.03)', pointerEvents: 'none', letterSpacing: '-0.05em',
      }}>FERXXO</div>

      <div className="section-label reveal">Sección 01</div>
      <h2 className="section-title reveal">CARRERA</h2>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '6rem', marginTop: '5rem', alignItems: 'start',
      }}>
        <div className="reveal-left" style={{
          fontSize: '1rem', lineHeight: 1.8,
          color: 'rgba(240,240,240,0.7)',
          borderLeft: '2px solid var(--green)',
          paddingLeft: '2rem',
          transitionDelay: '0.1s',
        }}>
          <p><strong style={{ color: 'var(--green)' }}>Salomón Villada Hoyos</strong> nació el 19 de agosto de 1992 en Medellín, Colombia. Hijo de un profesor de arte y una maestra de preescolar, creció rodeado de creatividad. Desde pequeño recibió clases de piano y canto, sembrando la semilla de lo que se convertiría en una carrera extraordinaria.</p>
          <p style={{ marginTop: '1.5rem' }}>Antes de brillar como solista, Feid construyó su nombre como <strong style={{ color: 'var(--green)' }}>compositor de élite</strong>: coescribió "Ginza" de J Balvin — número 1 durante 22 semanas en el Billboard Hot Latin Songs, récord Guinness — y éxitos como "Mamita" de CNCO, "Secretos" de Reykon y "Sigo extrañándote" de J Balvin.</p>
          <p style={{ marginTop: '1.5rem' }}>Su transición a artista solista fue gradual pero implacable. Firmó con <strong style={{ color: 'var(--green)' }}>Universal Music Latino</strong> en 2016, lanzó su debut en 2017, y para 2022 había conquistado el Top Latin Albums de Billboard, el Madison Square Garden y la apertura de la <strong style={{ color: 'var(--green)' }}>Copa América 2024</strong>.</p>
        </div>

        <ul style={{ listStyle: 'none' }}>
          {milestones.map((m, i) => (
            <li key={m.year} className="reveal"
              style={{
                display: 'flex', gap: '2rem', padding: '1.5rem 0',
                borderBottom: '1px solid var(--gray)',
                transition: 'border-color 0.3s',
                transitionDelay: `${0.05 + i * 0.05}s`,
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,255,106,0.3)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray)' }}
            >
              <span style={{
                fontFamily: "'Bebas Neue', sans-serif", fontSize: '2rem',
                color: 'rgba(0,255,106,0.4)', minWidth: 70, lineHeight: 1,
                transition: 'color 0.3s',
              }}>{m.year}</span>
              <div>
                <h3 style={{ fontSize: '0.85rem', letterSpacing: '0.05em', marginBottom: '0.3rem', fontFamily: "'Archivo Black', sans-serif" }}>{m.title}</h3>
                <p style={{ fontSize: '0.7rem', color: 'rgba(240,240,240,0.45)', lineHeight: 1.5 }}>{m.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
