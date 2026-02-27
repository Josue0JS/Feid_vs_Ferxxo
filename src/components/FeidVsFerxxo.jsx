export default function FeidVsFerxxo() {
  return (
    <section id="vs" style={{
      padding: '8rem 4rem', background: 'var(--black)',
      borderTop: '1px solid var(--gray)', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 50% 70% at 25% 50%, rgba(0,255,106,0.04) 0%, transparent 70%), radial-gradient(ellipse 50% 70% at 75% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)',
      }} />

      <div style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-label reveal">Sección 04</div>
        <h2 className="section-title reveal">LA NUEVA ETAPA</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '4rem', alignItems: 'center', marginTop: '5rem' }}>
          {/* FEID */}
          <div className="reveal-left" style={{
            padding: '3rem', border: '1px solid rgba(0,255,106,0.3)', position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '5rem', letterSpacing: '0.05em', marginBottom: '1rem', color: '#1dfd08', lineHeight: 1 }}>FEID</div>
            <p style={{ fontSize: '0.75rem', lineHeight: 1.8, color: 'rgba(240,240,240,0.6)', marginBottom: '2rem' }}>
              La cara pública: el artista pulido, carismático y accesible. El hombre que llena estadios, que protagonizó la Copa América, que conquistó el Madison Square Garden. Feid es la imagen, la marca, el fenómeno pop que Colombia le dio al mundo.
            </p>
            <ul style={{ listStyle: 'none' }}>
              {['Pop urbano accesible','Shows sold out globales','Imagen cuidada y auténtica','Colaboraciones estratégicas','Conectado con su audiencia en TikTok'].map(t => (
                <li key={t} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.5rem 0', fontSize: '0.7rem', color: 'rgba(240,240,240,0.5)', borderBottom: '1px solid var(--gray)' }}>
                  <span style={{ color: 'var(--green)' }}>—</span>{t}
                </li>
              ))}
            </ul>
          </div>

          {/* Divider */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: 1, height: 100, background: 'linear-gradient(180deg, var(--green), var(--gold))' }} />
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '5rem', background: 'linear-gradient(65deg, var(--green), var(--purple))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1 }}>VS</div>
            <div style={{ width: 1, height: 100, background: 'linear-gradient(180deg, var(--green), var(--gold))' }} />
          </div>

          {/* FERXXO */}
          <div className="reveal-right" style={{
            padding: '3rem', border: '1px solid rgba(201,168,76,0.2)', position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '5rem', letterSpacing: '0.05em', marginBottom: '1rem', color: '#555046', lineHeight: 1 }}>FERXXO</div>
            <p style={{ fontSize: '0.75rem', lineHeight: 1.8, color: 'rgba(240,240,240,0.6)', marginBottom: '2rem' }}>
              El alter ego: crudo, introspectivo, experimental. Ferxxo es la sombra creativa donde Feid se permite explorar sin filtros. Es el productor, el compositor de madrugada, el que escribe desde las entrañas. La dualidad que define su evolución más reciente.
            </p>
            <ul style={{ listStyle: 'none' }}>
              {['Trap experimental y oscuro','Producción propia y arriesgada','Letras sin filtro, crudas y honestas','Identidad underground','El artista que cuestiona todo'].map(t => (
                <li key={t} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.5rem 0', fontSize: '0.7rem', color: 'rgba(240,240,240,0.5)', borderBottom: '1px solid var(--gray)' }}>
                  <span style={{ color: 'var(--gold)' }}>—</span>{t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sagrado banner */}
        <div className="reveal" style={{
          marginTop: '5rem', padding: '3rem 4rem',
          background: 'linear-gradient(135deg, rgba(0,255,106,0.05), rgba(201,168,76,0.05))',
          border: '1px solid rgba(0,255,106,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2rem',
        }}>
          <div>
            <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '3.5rem', color: 'var(--green)', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
              FERXXO VOL X: SAGRADO — 2025
            </h3>
            <p style={{ fontSize: '0.7rem', color: 'rgba(240,240,240,0.5)', lineHeight: 1.6, maxWidth: 500 }}>
              La síntesis de ambos mundos. Su séptimo álbum es la celebración de una década de trayectoria: introspectivo y profundo, explora sus raíces y su esencia artística. Sagrado no es el fin de la dualidad — es su reconciliación.
            </p>
            <img src="https://i.scdn.co/image/ab67616d0000b273333b871cdeba0a80ae5282e0" alt="Sagrado" style={{ width: '70%', height: '70%', objectFit: 'cover' }} />
          </div>
          <div style={{ display: 'flex', gap: '3rem' }}>
            {[['7','Álbum de estudio','var(--white)'],['10','Años de carrera','var(--green)'],['∞','Impacto global','var(--white)']].map(([num, label, color]) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', textAlign: 'center', flexShrink: 0 }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '4rem', color: color === 'var(--white)' ? 'var(--gold)' : color, lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: '0.5rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(240,240,240,0.35)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
