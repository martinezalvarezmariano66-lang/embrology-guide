import { useState } from 'react'

const FEATURES = [
  { icon: '🧬', title: 'Embrión 3D Interactivo', desc: 'Rotá y explorá el embrión/feto en tres dimensiones. Agregá o quitá estructuras anatómicas en tiempo real.' },
  { icon: '📅', title: '40 Semanas de Gestación', desc: 'Navegá semana a semana el desarrollo embrionario y fetal completo, desde el cigoto hasta el término.' },
  { icon: '📚', title: 'Flashcards con Bibliografía', desc: 'Fichas basadas en Moore & Persaud, Sadler-Langman y Carlson. Ideal para preparar parciales y finales UBA.' },
]

export default function Onboarding({ onStart }) {
  const [phase, setPhase] = useState('splash') // 'splash' | 'info'

  if (phase === 'info') {
    return (
      <div style={containerStyle}>
        <div style={glowStyle('#00b4d8')} />
        <div style={glowStyle('#06d6a0', 'right')} />

        <div style={{ maxWidth: 680, width: '100%', zIndex: 1 }}>
          {/* Logo small */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 40 }}>
            <EmbryoIcon size={36} />
            <span style={{ fontSize: 16, fontWeight: '700', color: '#00b4d8', letterSpacing: '0.1em' }}>
              EMBROLOGY GUIDE
            </span>
          </div>

          <h2 style={{ fontSize: 28, fontWeight: '300', color: '#e8f4fd', marginBottom: 8, lineHeight: 1.2 }}>
            ¿Para qué sirve esta aplicación?
          </h2>
          <p style={{ fontSize: 15, color: '#8ab4c7', lineHeight: 1.7, marginBottom: 36 }}>
            Embrology Guide es un <strong style={{ color: '#00b4d8' }}>atlas virtual 3D de embriología</strong> diseñado
            para estudiantes de la cátedra de Embriología de la <strong style={{ color: '#00b4d8' }}>Universidad de Buenos Aires (UBA)</strong>.
            Complementa el atlas de maquetas 2D de la Facultad de Medicina con una herramienta interactiva y con respaldo bibliográfico.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 40 }}>
            {FEATURES.map(f => (
              <div key={f.title} style={{
                background: '#0d1f38',
                border: '1px solid #1a3558',
                borderRadius: 12,
                padding: '20px 16px',
              }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{f.icon}</div>
                <div style={{ fontSize: 13, fontWeight: '700', color: '#e8f4fd', marginBottom: 6 }}>{f.title}</div>
                <div style={{ fontSize: 12, color: '#8ab4c7', lineHeight: 1.5 }}>{f.desc}</div>
              </div>
            ))}
          </div>

          <div style={{
            background: '#0d1f38',
            border: '1px solid #1a3558',
            borderRadius: 10,
            padding: '14px 18px',
            marginBottom: 36,
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>📖</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: '700', color: '#f4a261', marginBottom: 3 }}>BIBLIOGRAFÍA</div>
              <div style={{ fontSize: 12, color: '#8ab4c7', lineHeight: 1.5 }}>
                Moore & Persaud "Embriología Clínica" 10ª ed. · Sadler "Langman Embriología Médica" 14ª ed. · Carlson "Embriología Humana" 5ª ed.
              </div>
            </div>
          </div>

          <button onClick={onStart} style={{
            width: '100%',
            padding: '18px',
            background: 'linear-gradient(135deg, #0077b6, #00b4d8)',
            border: 'none',
            borderRadius: 10,
            color: '#ffffff',
            fontSize: 17,
            fontWeight: '700',
            cursor: 'pointer',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            boxShadow: '0 0 30px rgba(0, 180, 216, 0.4)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
            onMouseEnter={e => { e.target.style.transform = 'scale(1.02)'; e.target.style.boxShadow = '0 0 40px rgba(0, 180, 216, 0.6)' }}
            onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 0 30px rgba(0, 180, 216, 0.4)' }}
          >
            🧬 INICIAR GESTACIÓN DE EMBRIÓN
          </button>

          <div style={{ textAlign: 'center', marginTop: 16, fontSize: 11, color: '#2a4565' }}>
            v1.0 · Embrology Guide · UBA Embriología
          </div>
        </div>
      </div>
    )
  }

  // Splash screen
  return (
    <div style={containerStyle}>
      <div style={glowStyle('#00b4d8')} />
      <div style={glowStyle('#0077b6', 'right')} />

      {/* Background ECG line */}
      <svg style={{ position: 'absolute', top: '50%', left: 0, right: 0, opacity: 0.06, pointerEvents: 'none' }}
        viewBox="0 0 1200 80" preserveAspectRatio="none" width="100%" height="80">
        <polyline points="0,40 200,40 220,40 230,10 250,70 270,40 300,40 320,40 340,40 350,5 360,75 370,40 400,40 600,40 800,40 820,40 830,10 850,70 870,40 900,40 1200,40"
          stroke="#00b4d8" strokeWidth="2" fill="none" />
      </svg>

      <div style={{ zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
        {/* Animated embryo icon */}
        <div style={{ marginBottom: 32, animation: 'pulse 2.5s ease-in-out infinite' }}>
          <EmbryoIcon size={110} glow />
        </div>

        <div style={{ textAlign: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 11, fontWeight: '600', letterSpacing: '0.35em', color: '#4a6a8a', marginBottom: 12 }}>
            FACULTAD DE MEDICINA · UBA
          </div>
          <h1 style={{
            fontSize: 52,
            fontWeight: '800',
            letterSpacing: '0.06em',
            margin: 0,
            background: 'linear-gradient(135deg, #e8f4fd, #00b4d8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            EMBROLOGY
          </h1>
          <h1 style={{
            fontSize: 52,
            fontWeight: '300',
            letterSpacing: '0.22em',
            margin: '0 0 4px',
            color: '#4a6a8a',
          }}>
            GUIDE
          </h1>
          <div style={{
            width: 80,
            height: 2,
            background: 'linear-gradient(90deg, transparent, #00b4d8, transparent)',
            margin: '12px auto 0',
          }} />
        </div>

        <p style={{
          fontSize: 15,
          color: '#8ab4c7',
          textAlign: 'center',
          maxWidth: 400,
          lineHeight: 1.6,
          margin: '16px 0 40px',
        }}>
          Atlas Virtual 3D de Embriología<br />
          <span style={{ fontSize: 13, color: '#4a6a8a' }}>Basado en bibliografía de referencia UBA</span>
        </p>

        {/* Vital signs decoration */}
        <div style={{ display: 'flex', gap: 24, marginBottom: 44 }}>
          {[
            { label: 'SEMANAS', value: '40', unit: 'gestación' },
            { label: 'ESTRUCTURAS', value: '9', unit: 'anatómicas' },
            { label: 'FLASHCARDS', value: '30', unit: 'con biblio' },
          ].map(s => (
            <div key={s.label} style={{
              textAlign: 'center',
              borderLeft: '2px solid #1a3558',
              paddingLeft: 20,
            }}>
              <div style={{ fontSize: 10, color: '#4a6a8a', letterSpacing: '0.1em' }}>{s.label}</div>
              <div style={{ fontSize: 28, fontWeight: '700', color: '#00b4d8', lineHeight: 1.1 }}>{s.value}</div>
              <div style={{ fontSize: 10, color: '#2a4565' }}>{s.unit}</div>
            </div>
          ))}
        </div>

        <button
          onClick={() => setPhase('info')}
          style={{
            padding: '16px 60px',
            background: 'transparent',
            border: '2px solid #00b4d8',
            borderRadius: 8,
            color: '#00b4d8',
            fontSize: 16,
            fontWeight: '700',
            cursor: 'pointer',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            boxShadow: '0 0 20px rgba(0, 180, 216, 0.2)',
            transition: 'all 0.3s',
          }}
          onMouseEnter={e => {
            e.target.style.background = '#00b4d8'
            e.target.style.color = '#040d1a'
            e.target.style.boxShadow = '0 0 35px rgba(0, 180, 216, 0.5)'
          }}
          onMouseLeave={e => {
            e.target.style.background = 'transparent'
            e.target.style.color = '#00b4d8'
            e.target.style.boxShadow = '0 0 20px rgba(0, 180, 216, 0.2)'
          }}
        >
          COMENZAR
        </button>

        <div style={{ marginTop: 20, fontSize: 11, color: '#1a3558' }}>
          Embrology Guide v1.0 · 2026
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 12px rgba(0, 180, 216, 0.4)); }
          50% { transform: scale(1.04); filter: drop-shadow(0 0 24px rgba(0, 180, 216, 0.7)); }
        }
      `}</style>
    </div>
  )
}

function EmbryoIcon({ size = 80, glow = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100"
      style={glow ? { filter: 'drop-shadow(0 0 14px rgba(0, 180, 216, 0.5))' } : {}}>
      <defs>
        <radialGradient id="bg2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0d2a4a" />
          <stop offset="100%" stopColor="#040d1a" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#bg2)" stroke="#00b4d8" strokeWidth="1.5" strokeOpacity="0.4" />
      <ellipse cx="50" cy="52" rx="20" ry="26" fill="#f0b090" />
      <ellipse cx="50" cy="32" rx="14" ry="13" fill="#f5c4a8" />
      <circle cx="44" cy="29" r="2.2" fill="#335577" />
      <circle cx="56" cy="29" r="2.2" fill="#335577" />
      <circle cx="50" cy="47" r="4" fill="#cc1122" opacity="0.9" />
      <path d="M38 46 Q30 54 33 63" stroke="#f0a080" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M62 46 Q70 54 67 63" stroke="#f0a080" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <line x1="50" y1="32" x2="50" y2="70" stroke="#7ab8d8" strokeWidth="1.5" strokeOpacity="0.4" />
    </svg>
  )
}

const containerStyle = {
  width: '100vw',
  height: '100vh',
  background: '#040d1a',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: "'SF Pro Display', 'Segoe UI', system-ui, sans-serif",
  position: 'relative',
  overflow: 'hidden',
}

function glowStyle(color, side = 'left') {
  return {
    position: 'absolute',
    [side]: '10%',
    top: '20%',
    width: 400,
    height: 400,
    borderRadius: '50%',
    background: `radial-gradient(circle, ${color}18 0%, transparent 70%)`,
    pointerEvents: 'none',
  }
}
