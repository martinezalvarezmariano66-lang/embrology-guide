import { STRUCTURES_INFO } from '../data/embryoStages'

export default function StructurePanel({ week, structures, onToggle }) {
  const available = Object.entries(STRUCTURES_INFO).filter(
    ([, info]) => week >= info.availableFrom && week <= info.availableTo
  )
  const unavailable = Object.entries(STRUCTURES_INFO).filter(
    ([, info]) => week < info.availableFrom || week > info.availableTo
  )

  return (
    <div style={{
      width: 200,
      background: '#071428',
      borderRight: '1px solid #1a3558',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      <div style={{
        padding: '14px 14px 10px',
        borderBottom: '1px solid #1a3558',
      }}>
        <div style={{ fontSize: 11, fontWeight: '700', color: '#00b4d8', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Estructuras
        </div>
        <div style={{ fontSize: 10, color: '#4a6a8a', marginTop: 2 }}>
          Semana {week} — Togglables
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 10px' }}>
        {available.map(([key, info]) => {
          const isOn = structures[key]
          return (
            <button
              key={key}
              onClick={() => onToggle(key)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: isOn ? `${info.color}18` : 'transparent',
                border: `1px solid ${isOn ? info.color + '88' : '#1a3558'}`,
                borderRadius: 6,
                padding: '7px 10px',
                marginBottom: 5,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.2s',
              }}
            >
              <div style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: isOn ? info.color : 'transparent',
                border: `2px solid ${info.color}`,
                flexShrink: 0,
                transition: 'background 0.2s',
              }} />
              <span style={{
                fontSize: 12,
                color: isOn ? '#e8f4fd' : '#4a6a8a',
                fontWeight: isOn ? '600' : '400',
                transition: 'color 0.2s',
              }}>
                {info.label}
              </span>
            </button>
          )
        })}

        {unavailable.length > 0 && (
          <>
            <div style={{
              fontSize: 10,
              color: '#2a4565',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              margin: '10px 0 6px',
            }}>
              No disponible aún
            </div>
            {unavailable.map(([key, info]) => (
              <div key={key} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 10px',
                marginBottom: 4,
                borderRadius: 6,
                border: '1px solid #0d1f38',
              }}>
                <div style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  border: '2px solid #1a3558',
                  flexShrink: 0,
                }} />
                <span style={{ fontSize: 11, color: '#2a4565' }}>{info.label}</span>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Legend */}
      <div style={{
        padding: '10px 12px',
        borderTop: '1px solid #1a3558',
        fontSize: 10,
        color: '#2a4565',
        lineHeight: 1.4,
      }}>
        Las estructuras disponibles varían según la semana de gestación seleccionada.
      </div>
    </div>
  )
}
