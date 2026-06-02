import { useState, useEffect } from 'react'
import { getFlashcardsForWeek, getAllFlashcards } from '../data/flashcards'
import { STRUCTURES_INFO, WEEK_FACTS } from '../data/embryoStages'

const DIFF_COLOR = { básica: '#06d6a0', intermedia: '#f4a261', avanzada: '#ef233c' }
const DIFF_LABEL = { básica: 'Básica', intermedia: 'Intermedia', avanzada: 'Avanzada' }

export default function FlashcardPanel({ week, structures }) {
  const [cards, setCards] = useState([])
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [mode, setMode] = useState('week') // 'week' | 'all'
  const [activeStructure, setActiveStructure] = useState(null)
  const fact = WEEK_FACTS[week] || WEEK_FACTS[40]

  useEffect(() => {
    const newCards = mode === 'week' ? getFlashcardsForWeek(week) : getAllFlashcards()
    setCards(newCards.length > 0 ? newCards : getAllFlashcards().slice(0, 5))
    setIndex(0)
    setFlipped(false)
    setActiveStructure(null)
  }, [week, mode])

  const card = cards[index]

  function next() { setIndex(i => (i + 1) % cards.length); setFlipped(false) }
  function prev() { setIndex(i => (i - 1 + cards.length) % cards.length); setFlipped(false) }
  function flip() { setFlipped(f => !f) }

  return (
    <div style={{
      width: 300,
      background: '#071428',
      borderLeft: '1px solid #1a3558',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '14px 14px 10px', borderBottom: '1px solid #1a3558' }}>
        <div style={{ fontSize: 11, fontWeight: '700', color: '#00b4d8', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Flashcards
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
          <button onClick={() => setMode('week')} style={tabStyle(mode === 'week')}>Semana {week}</button>
          <button onClick={() => setMode('all')} style={tabStyle(mode === 'all')}>Todas</button>
        </div>
      </div>

      {/* Dato de la semana */}
      <div style={{
        margin: '10px 12px',
        background: '#0d1f38',
        border: '1px solid #1a3558',
        borderRadius: 8,
        padding: '10px 12px',
      }}>
        <div style={{ fontSize: 10, color: '#00b4d8', fontWeight: '700', letterSpacing: '0.08em', marginBottom: 4 }}>
          SEMANA {week} — DATO CLAVE
        </div>
        <div style={{ fontSize: 12, color: '#e8f4fd', lineHeight: 1.5 }}>
          {fact.icon} {fact.text}
        </div>
      </div>

      {/* Estructuras info */}
      {Object.entries(STRUCTURES_INFO)
        .filter(([k]) => structures[k])
        .slice(0, 2)
        .map(([key, info]) => (
          <div key={key} style={{
            margin: '0 12px 8px',
            background: `${info.color}12`,
            border: `1px solid ${info.color}44`,
            borderRadius: 8,
            padding: '8px 12px',
          }}>
            <div style={{ fontSize: 11, color: info.color, fontWeight: '700' }}>{info.label}</div>
            <div style={{ fontSize: 11, color: '#8ab4c7', marginTop: 2, lineHeight: 1.4 }}>{info.description}</div>
          </div>
        ))
      }

      {/* Flashcard */}
      {card && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 12px 12px', overflow: 'hidden' }}>
          {/* Card count + difficulty */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 11, color: '#4a6a8a' }}>{index + 1} / {cards.length}</span>
            <span style={{
              fontSize: 10, fontWeight: '700',
              color: DIFF_COLOR[card.dificultad],
              background: `${DIFF_COLOR[card.dificultad]}18`,
              padding: '2px 8px', borderRadius: 10,
              border: `1px solid ${DIFF_COLOR[card.dificultad]}44`,
            }}>
              {DIFF_LABEL[card.dificultad]}
            </span>
          </div>

          {/* Card face */}
          <div
            onClick={flip}
            style={{
              flex: 1,
              background: flipped ? '#0d2a4a' : '#0d1f38',
              border: `1px solid ${flipped ? '#00b4d8' : '#1a3558'}`,
              borderRadius: 10,
              padding: '14px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.3s ease',
              overflow: 'auto',
            }}
          >
            <div style={{ fontSize: 10, color: '#00b4d8', fontWeight: '700', letterSpacing: '0.08em', marginBottom: 6 }}>
              {flipped ? 'RESPUESTA' : `PREGUNTA — ${card.categoria.toUpperCase()}`}
            </div>
            <div style={{ fontSize: 13, color: '#e8f4fd', lineHeight: 1.6, flex: 1 }}>
              {flipped ? card.respuesta : card.pregunta}
            </div>
            {flipped && (
              <div style={{ marginTop: 10, fontSize: 10, color: '#4a6a8a', borderTop: '1px solid #1a3558', paddingTop: 8 }}>
                📚 {card.referencia}
              </div>
            )}
            {!flipped && (
              <div style={{ marginTop: 8, fontSize: 10, color: '#2a4565', textAlign: 'center' }}>
                Tocá para ver la respuesta
              </div>
            )}
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <button onClick={prev} style={navBtnStyle}>← Anterior</button>
            <button onClick={flip} style={{ ...navBtnStyle, flex: 2, background: '#0d2a4a', borderColor: '#00b4d8', color: '#00b4d8' }}>
              {flipped ? 'Ver Pregunta' : 'Ver Respuesta'}
            </button>
            <button onClick={next} style={navBtnStyle}>Siguiente →</button>
          </div>
        </div>
      )}
    </div>
  )
}

const tabStyle = (active) => ({
  background: active ? '#00b4d8' : 'transparent',
  border: `1px solid ${active ? '#00b4d8' : '#1a3558'}`,
  color: active ? '#040d1a' : '#4a6a8a',
  borderRadius: 5,
  padding: '4px 10px',
  fontSize: 11,
  fontWeight: '600',
  cursor: 'pointer',
})

const navBtnStyle = {
  flex: 1,
  background: 'transparent',
  border: '1px solid #1a3558',
  color: '#4a6a8a',
  borderRadius: 6,
  padding: '6px 4px',
  fontSize: 11,
  cursor: 'pointer',
}
