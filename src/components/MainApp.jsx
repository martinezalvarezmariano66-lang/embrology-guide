import { useState, useCallback } from 'react'
import EmbrioViewer3D from './EmbrioViewer3D'
import Timeline from './Timeline'
import StructurePanel from './StructurePanel'
import FlashcardPanel from './FlashcardPanel'
import { STRUCTURES_INFO } from '../data/embryoStages'

const DEFAULT_STRUCTURES = Object.fromEntries(
  Object.keys(STRUCTURES_INFO).map(k => [k, true])
)

export default function MainApp() {
  const [week, setWeek] = useState(6)
  const [structures, setStructures] = useState(DEFAULT_STRUCTURES)

  const toggleStructure = useCallback((key) => {
    setStructures(prev => ({ ...prev, [key]: !prev[key] }))
  }, [])

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: '#040d1a',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      fontFamily: "'SF Pro Display', 'Segoe UI', system-ui, sans-serif",
    }}>
      {/* Top bar */}
      <div style={{
        height: 48,
        background: '#071428',
        borderBottom: '1px solid #1a3558',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        gap: 16,
        flexShrink: 0,
        WebkitAppRegion: 'drag',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="22" height="22" viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
            <ellipse cx="50" cy="50" rx="22" ry="28" fill="#f0b090" />
            <ellipse cx="50" cy="30" rx="14" ry="14" fill="#f5c4a8" />
            <circle cx="44" cy="27" r="2.5" fill="#335577" />
            <circle cx="56" cy="27" r="2.5" fill="#335577" />
            <circle cx="50" cy="46" r="4" fill="#cc1122" opacity="0.85" />
          </svg>
          <div>
            <div style={{ fontSize: 13, fontWeight: '700', color: '#00b4d8', letterSpacing: '0.1em' }}>
              EMBROLOGY GUIDE
            </div>
            <div style={{ fontSize: 10, color: '#4a6a8a' }}>Atlas 3D Virtual · UBA Embriología</div>
          </div>
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 20, WebkitAppRegion: 'no-drag' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: '#4a6a8a' }}>Semana</div>
            <div style={{ fontSize: 18, fontWeight: '700', color: '#00b4d8', lineHeight: 1 }}>{week}</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: '#4a6a8a' }}>Versión</div>
            <div style={{ fontSize: 13, fontWeight: '600', color: '#4a6a8a' }}>v1.0</div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <StructurePanel week={week} structures={structures} onToggle={toggleStructure} />

        {/* Center: 3D viewer */}
        <div style={{
          flex: 1,
          background: `radial-gradient(ellipse at center, #0a1a2e 0%, #040d1a 100%)`,
          position: 'relative',
          overflow: 'hidden',
        }}>
          <EmbrioViewer3D week={week} structures={structures} />

          {/* Grid overlay for scientific look */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(0, 180, 216, 0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 180, 216, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            pointerEvents: 'none',
          }} />

          {/* Scanning line */}
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: 2,
            background: 'linear-gradient(90deg, transparent, rgba(0, 180, 216, 0.4), transparent)',
            animation: 'scanline 4s linear infinite',
            pointerEvents: 'none',
          }} />
        </div>

        <FlashcardPanel week={week} structures={structures} />
      </div>

      {/* Timeline bottom */}
      <Timeline week={week} onWeekChange={setWeek} />

      <style>{`
        @keyframes scanline {
          0% { top: 0 }
          100% { top: 100% }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #040d1a; }
        ::-webkit-scrollbar-thumb { background: #1a3558; border-radius: 2px; }
        button:hover { opacity: 0.85; }
      `}</style>
    </div>
  )
}
