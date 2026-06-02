import { getStageForWeek } from '../data/embryoStages'

const TRIMESTRES = [
  { label: '1er Trimestre', weeks: [1, 13], color: '#00b4d8' },
  { label: '2do Trimestre', weeks: [14, 27], color: '#06d6a0' },
  { label: '3er Trimestre', weeks: [28, 40], color: '#f4a261' },
]

export default function Timeline({ week, onWeekChange }) {
  const stage = getStageForWeek(week)
  const progress = ((week - 1) / 39) * 100

  function getTrimesterColor(w) {
    if (w <= 13) return '#00b4d8'
    if (w <= 27) return '#06d6a0'
    return '#f4a261'
  }

  const color = getTrimesterColor(week)

  return (
    <div style={{
      background: '#071428',
      borderTop: '1px solid #1a3558',
      padding: '14px 24px 12px',
      userSelect: 'none',
    }}>
      {/* Trimester labels */}
      <div style={{ display: 'flex', marginBottom: 6, position: 'relative' }}>
        {TRIMESTRES.map(t => (
          <div key={t.label} style={{
            flex: t.weeks[1] - t.weeks[0] + 1,
            textAlign: 'center',
            fontSize: 10,
            color: t.color,
            fontWeight: '600',
            letterSpacing: '0.05em',
          }}>
            {t.label}
          </div>
        ))}
      </div>

      {/* Main slider */}
      <div style={{ position: 'relative', height: 28 }}>
        {/* Track background */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: 0,
          right: 0,
          height: 6,
          transform: 'translateY(-50%)',
          background: '#1a3558',
          borderRadius: 3,
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${progress}%`,
            background: `linear-gradient(90deg, #00b4d8, ${color})`,
            borderRadius: 3,
            transition: 'width 0.2s ease, background 0.4s ease',
          }} />
        </div>

        {/* Week markers at key stages */}
        {[1, 4, 8, 12, 20, 28, 36, 40].map(w => (
          <div key={w} style={{
            position: 'absolute',
            top: '50%',
            left: `${((w - 1) / 39) * 100}%`,
            transform: 'translate(-50%, -50%)',
            width: 2,
            height: 10,
            background: '#2a4565',
            borderRadius: 1,
          }} />
        ))}

        {/* Slider input */}
        <input
          type="range"
          min={1}
          max={40}
          value={week}
          onChange={e => onWeekChange(Number(e.target.value))}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100%',
            height: '100%',
            opacity: 0,
            cursor: 'pointer',
            margin: 0,
          }}
        />

        {/* Thumb indicator */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: `${progress}%`,
          transform: 'translate(-50%, -50%)',
          width: 20,
          height: 20,
          borderRadius: '50%',
          background: color,
          border: '3px solid #040d1a',
          boxShadow: `0 0 10px ${color}88`,
          transition: 'left 0.1s ease, background 0.4s ease',
          pointerEvents: 'none',
        }} />
      </div>

      {/* Week info row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 22, fontWeight: '700', color: color, fontVariantNumeric: 'tabular-nums' }}>
            Semana {week}
          </span>
          <span style={{ fontSize: 13, color: '#8ab4c7' }}>/ 40</span>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 12, color: '#8ab4c7' }}>Etapa</div>
          <div style={{ fontSize: 13, color: '#e8f4fd', fontWeight: '600' }}>{stage.name}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 12, color: '#8ab4c7' }}>Tamaño (LCC)</div>
          <div style={{ fontSize: 13, color: '#e8f4fd', fontWeight: '600' }}>{stage.size}</div>
        </div>
      </div>

      {/* Quick week buttons */}
      <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
        {[1, 4, 6, 8, 12, 20, 28, 38, 40].map(w => (
          <button key={w} onClick={() => onWeekChange(w)} style={{
            background: week === w ? color : 'transparent',
            border: `1px solid ${week === w ? color : '#1a3558'}`,
            color: week === w ? '#040d1a' : '#8ab4c7',
            borderRadius: 4,
            padding: '3px 10px',
            fontSize: 11,
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}>
            S{w}
          </button>
        ))}
      </div>
    </div>
  )
}
