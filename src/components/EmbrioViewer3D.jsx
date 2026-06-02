import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, Environment, Stars } from '@react-three/drei'
import { useRef, useMemo, useEffect } from 'react'
import * as THREE from 'three'
import { getStageForWeek } from '../data/embryoStages'

// Blastocisto - Semanas 1-2
function Blastocyst() {
  const ref = useRef()
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.15 })
  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#f5e6d3" transparent opacity={0.55} roughness={0.3} />
      </mesh>
      {Array.from({ length: 12 }).map((_, i) => {
        const phi = Math.acos(-1 + (2 * i) / 12)
        const theta = Math.sqrt(12 * Math.PI) * phi
        return (
          <mesh key={i} position={[
            Math.sin(phi) * Math.cos(theta) * 0.92,
            Math.sin(phi) * Math.sin(theta) * 0.92,
            Math.cos(phi) * 0.92,
          ]}>
            <sphereGeometry args={[0.16, 10, 10]} />
            <meshStandardMaterial color="#e8c4a0" roughness={0.5} />
          </mesh>
        )
      })}
      <mesh position={[0.52, 0.1, 0]}>
        <sphereGeometry args={[0.38, 24, 24]} />
        <meshStandardMaterial color="#d4956a" roughness={0.4} />
      </mesh>
      <Html position={[0, 1.6, 0]} center>
        <div style={labelStyle}>Blastocisto / Mórula</div>
      </Html>
      <Html position={[0.52, 0.1, 0.45]} center>
        <div style={{ ...labelStyle, fontSize: 10, opacity: 0.8 }}>Masa celular interna</div>
      </Html>
    </group>
  )
}

// Disco embrionario - Semanas 3-4
function EmbryonicDisc({ structures }) {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.18, 48]} />
        <meshStandardMaterial color="#f0c0a0" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.12, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.82, 16]} />
        <meshStandardMaterial color="#cc5544" />
      </mesh>
      {structures.tuboNeural && (
        <mesh position={[0, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 1.0, 16]} />
          <meshStandardMaterial color="#7ab8d8" transparent opacity={0.7} />
        </mesh>
      )}
      {structures.corazon && (
        <mesh position={[0, 0.14, 0.5]}>
          <sphereGeometry args={[0.2, 20, 20]} />
          <meshStandardMaterial color="#cc1122" emissive="#220000" roughness={0.3} />
        </mesh>
      )}
      {structures.amnios && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.6, 1.6, 1.5, 48]} />
          <meshStandardMaterial color="#4488aa" transparent opacity={0.08} side={THREE.BackSide} />
        </mesh>
      )}
      <Html position={[0, 0.8, 0]} center>
        <div style={labelStyle}>Disco Embrionario Trilaminar</div>
      </Html>
      <Html position={[0, 0.12, -0.12]} center>
        <div style={{ ...labelStyle, fontSize: 10, opacity: 0.8 }}>Línea primitiva</div>
      </Html>
    </group>
  )
}

// Embrión en C - Semanas 5-8
function CShapedEmbryo({ week, structures }) {
  const cFactor = week <= 6 ? 0.55 : 0.7
  const scale = week <= 6 ? 0.85 : 1.0

  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.1, 0),
    new THREE.Vector3(cFactor * 0.8, 1.5, 0),
    new THREE.Vector3(cFactor * 1.2, 0.7, 0),
    new THREE.Vector3(cFactor * 1.1, -0.1, 0),
    new THREE.Vector3(cFactor * 0.8, -0.8, 0),
    new THREE.Vector3(0.1, -1.4, 0),
  ]), [cFactor])

  const tubeGeo = useMemo(() => new THREE.TubeGeometry(curve, 48, 0.26, 12, false), [curve])

  const spinalCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.9, 0.25),
    new THREE.Vector3(cFactor * 0.6, 0.7, 0.28),
    new THREE.Vector3(0.1, -1.1, 0.25),
  ]), [cFactor])

  const spinalGeo = useMemo(() => new THREE.TubeGeometry(spinalCurve, 24, 0.08, 8, false), [spinalCurve])

  const cordCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(cFactor * 1.1, -0.1, 0),
    new THREE.Vector3(-0.4, -0.1, 0),
    new THREE.Vector3(-1.4, 0.2, 0),
  ]), [cFactor])

  const cordGeo = useMemo(() => new THREE.TubeGeometry(cordCurve, 20, 0.06, 8, false), [cordCurve])

  return (
    <group scale={scale}>
      <mesh geometry={tubeGeo}>
        <meshStandardMaterial color="#f0b090" roughness={0.5} />
      </mesh>
      <mesh position={[0, 2.1, 0]}>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial color="#f5c4a8" roughness={0.4} />
      </mesh>
      <mesh position={[0.02, 2.28, 0.38]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#335577" roughness={0.2} />
      </mesh>
      <mesh position={[-0.02, 2.28, -0.38]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#335577" roughness={0.2} />
      </mesh>

      {structures.tuboNeural && (
        <mesh geometry={spinalGeo}>
          <meshStandardMaterial color="#7ab8d8" transparent opacity={0.8} roughness={0.3} />
        </mesh>
      )}

      {structures.corazon && (
        <mesh position={[cFactor * 0.7, 1.2, 0.22]}>
          <sphereGeometry args={[0.2, 20, 20]} />
          <meshStandardMaterial color="#cc1122" emissive="#330000" roughness={0.2} />
        </mesh>
      )}

      {structures.extremidadesSuperiores && week >= 5 && (
        <>
          <mesh position={[cFactor * 0.95, 0.9, 0.28]}>
            <sphereGeometry args={[week <= 6 ? 0.12 : 0.18, 14, 14]} />
            <meshStandardMaterial color="#f4a070" />
          </mesh>
          <mesh position={[cFactor * 0.95, 0.9, -0.28]}>
            <sphereGeometry args={[week <= 6 ? 0.12 : 0.18, 14, 14]} />
            <meshStandardMaterial color="#f4a070" />
          </mesh>
        </>
      )}

      {structures.extremidadesInferiores && week >= 6 && (
        <>
          <mesh position={[cFactor * 0.85, 0.1, 0.25]}>
            <sphereGeometry args={[week <= 7 ? 0.1 : 0.16, 14, 14]} />
            <meshStandardMaterial color="#e89060" />
          </mesh>
          <mesh position={[cFactor * 0.85, 0.1, -0.25]}>
            <sphereGeometry args={[week <= 7 ? 0.1 : 0.16, 14, 14]} />
            <meshStandardMaterial color="#e89060" />
          </mesh>
        </>
      )}

      {structures.placenta && (
        <group position={[-1.6, 0.2, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.65, 0.65, 0.22, 32]} />
            <meshStandardMaterial color="#7a1818" roughness={0.7} />
          </mesh>
          <Html position={[0, 0.5, 0]} center>
            <div style={{ ...labelStyle, fontSize: 10 }}>Placenta</div>
          </Html>
        </group>
      )}

      {structures.cordonUmbilical && (
        <mesh geometry={cordGeo}>
          <meshStandardMaterial color="#cc5588" roughness={0.5} />
        </mesh>
      )}

      {structures.amnios && (
        <mesh>
          <sphereGeometry args={[2.8, 32, 32]} />
          <meshStandardMaterial color="#4488aa" transparent opacity={0.07} side={THREE.BackSide} />
        </mesh>
      )}

      <Html position={[0, 3.0, 0]} center>
        <div style={labelStyle}>Embrión Sem. {week}</div>
      </Html>
      {structures.corazon && (
        <Html position={[cFactor * 0.7, 1.2, 0.5]} center>
          <div style={{ ...labelStyle, color: '#ff6666', fontSize: 10 }}>Corazón</div>
        </Html>
      )}
    </group>
  )
}

// Feto - Semanas 9-40
function FetalStage({ week, structures }) {
  const headSize = week <= 12 ? 0.75 : week <= 20 ? 0.68 : week <= 30 ? 0.62 : 0.58
  const bodyRadius = week <= 12 ? 0.28 : week <= 20 ? 0.32 : week <= 30 ? 0.38 : 0.44
  const totalScale = week <= 12 ? 0.9 : week <= 20 ? 1.1 : week <= 30 ? 1.3 : 1.5
  const flex = week <= 20 ? 0.12 : 0.06

  const bodyCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.3, 0),
    new THREE.Vector3(flex, 1.5, 0),
    new THREE.Vector3(flex, 0.5, 0),
    new THREE.Vector3(flex * 0.6, -0.5, 0),
    new THREE.Vector3(0, -1.6, 0),
  ]), [flex])

  const bodyGeo = useMemo(() => new THREE.TubeGeometry(bodyCurve, 48, bodyRadius, 14, false), [bodyCurve, bodyRadius])

  const cordCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.1, 0, 0),
    new THREE.Vector3(-0.9, 0.3, 0),
    new THREE.Vector3(-1.8, 0.5, 0),
  ]), [])

  const cordGeo = useMemo(() => new THREE.TubeGeometry(cordCurve, 20, 0.07, 8, false), [cordCurve])

  const amnioRadius = week <= 12 ? 3.0 : week <= 20 ? 3.5 : week <= 30 ? 4.0 : 4.2

  return (
    <group scale={totalScale}>
      <mesh geometry={bodyGeo}>
        <meshStandardMaterial color="#f5b89a" roughness={0.5} />
      </mesh>
      <mesh position={[0, 2.3, 0]}>
        <sphereGeometry args={[headSize, 36, 36]} />
        <meshStandardMaterial color="#f5c4b0" roughness={0.4} />
      </mesh>
      {week >= 9 && (
        <>
          <mesh position={[headSize * 0.42, 2.38, headSize * 0.72]}>
            <sphereGeometry args={[week <= 12 ? 0.08 : 0.07, 16, 16]} />
            <meshStandardMaterial color="#224466" />
          </mesh>
          <mesh position={[-headSize * 0.42, 2.38, headSize * 0.72]}>
            <sphereGeometry args={[week <= 12 ? 0.08 : 0.07, 16, 16]} />
            <meshStandardMaterial color="#224466" />
          </mesh>
        </>
      )}

      {structures.corazon && (
        <mesh position={[0, 1.3, bodyRadius * 0.9]}>
          <sphereGeometry args={[0.22, 20, 20]} />
          <meshStandardMaterial color="#cc1122" emissive="#330000" roughness={0.2} />
        </mesh>
      )}

      {structures.snc && (
        <mesh position={[0, 2.3, 0]}>
          <sphereGeometry args={[headSize * 0.85, 32, 32]} />
          <meshStandardMaterial color="#a0c8e8" transparent opacity={0.25} side={THREE.FrontSide} />
        </mesh>
      )}

      {structures.higado && (
        <mesh position={[0, 0.5, bodyRadius * 0.7]} scale={[0.9, 0.55, 0.4]}>
          <sphereGeometry args={[bodyRadius * 1.1, 20, 20]} />
          <meshStandardMaterial color="#7a3a10" roughness={0.7} />
        </mesh>
      )}

      {structures.extremidadesSuperiores && (
        <>
          <group position={[0, 1.2, 0]} rotation={[0, 0, -0.7]}>
            <mesh position={[bodyRadius + 0.5, 0, 0]}>
              <capsuleGeometry args={[0.1, 0.55, 4, 8]} />
              <meshStandardMaterial color="#f0a882" />
            </mesh>
            <mesh position={[bodyRadius + 1.1, -0.15, 0]} rotation={[0, 0, 0.3]}>
              <capsuleGeometry args={[0.09, 0.45, 4, 8]} />
              <meshStandardMaterial color="#f0a882" />
            </mesh>
          </group>
          <group position={[0, 1.2, 0]} rotation={[0, Math.PI, -0.7]}>
            <mesh position={[bodyRadius + 0.5, 0, 0]}>
              <capsuleGeometry args={[0.1, 0.55, 4, 8]} />
              <meshStandardMaterial color="#f0a882" />
            </mesh>
            <mesh position={[bodyRadius + 1.1, -0.15, 0]} rotation={[0, 0, 0.3]}>
              <capsuleGeometry args={[0.09, 0.45, 4, 8]} />
              <meshStandardMaterial color="#f0a882" />
            </mesh>
          </group>
        </>
      )}

      {structures.extremidadesInferiores && (
        <>
          <group position={[bodyRadius * 0.5, -1.0, 0.25]} rotation={[0.3, 0, -0.2]}>
            <mesh>
              <capsuleGeometry args={[0.13, 0.65, 4, 8]} />
              <meshStandardMaterial color="#f0a882" />
            </mesh>
            <mesh position={[0, -0.6, 0.1]} rotation={[0.3, 0, 0]}>
              <capsuleGeometry args={[0.11, 0.55, 4, 8]} />
              <meshStandardMaterial color="#f0a882" />
            </mesh>
          </group>
          <group position={[bodyRadius * 0.5, -1.0, -0.25]} rotation={[-0.3, 0, -0.2]}>
            <mesh>
              <capsuleGeometry args={[0.13, 0.65, 4, 8]} />
              <meshStandardMaterial color="#f0a882" />
            </mesh>
            <mesh position={[0, -0.6, -0.1]} rotation={[-0.3, 0, 0]}>
              <capsuleGeometry args={[0.11, 0.55, 4, 8]} />
              <meshStandardMaterial color="#f0a882" />
            </mesh>
          </group>
        </>
      )}

      {structures.placenta && (
        <group position={[-2.0, 0.5, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.75, 0.75, 0.28, 32]} />
            <meshStandardMaterial color="#7a1818" roughness={0.7} />
          </mesh>
          <Html position={[0, 0.6, 0]} center>
            <div style={{ ...labelStyle, fontSize: 10 }}>Placenta</div>
          </Html>
        </group>
      )}

      {structures.cordonUmbilical && (
        <mesh geometry={cordGeo}>
          <meshStandardMaterial color="#cc5588" roughness={0.5} />
        </mesh>
      )}

      {structures.amnios && (
        <mesh>
          <sphereGeometry args={[amnioRadius, 36, 36]} />
          <meshStandardMaterial color="#4488aa" transparent opacity={0.065} side={THREE.BackSide} />
        </mesh>
      )}

      <Html position={[0, 2.3 + headSize + 0.3, 0]} center>
        <div style={labelStyle}>Feto — Semana {week}</div>
      </Html>
    </group>
  )
}

const labelStyle = {
  color: '#7ec8e3',
  fontSize: 11,
  whiteSpace: 'nowrap',
  background: 'rgba(4, 13, 26, 0.75)',
  padding: '2px 8px',
  borderRadius: '4px',
  border: '1px solid rgba(0, 180, 216, 0.3)',
  pointerEvents: 'none',
  userSelect: 'none',
}

function EmbryoScene({ week, structures }) {
  const stage = getStageForWeek(week)

  const content = useMemo(() => {
    if (week <= 2) return <Blastocyst />
    if (week <= 4) return <EmbryonicDisc structures={structures} />
    if (week <= 8) return <CShapedEmbryo week={week} structures={structures} />
    return <FetalStage week={week} structures={structures} />
  }, [week, structures])

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
      <directionalLight position={[-5, 3, -5]} intensity={0.4} color="#4488cc" />
      <pointLight position={[0, 0, 4]} intensity={0.5} color="#ffffff" />
      <Stars radius={80} depth={30} count={400} factor={2} fade />
      <group>
        {content}
      </group>
      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={14}
        autoRotate={false}
        enableDamping
        dampingFactor={0.08}
      />
    </>
  )
}

export default function EmbrioViewer3D({ week, structures }) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: false }}
        style={{ background: 'transparent' }}
      >
        <EmbryoScene week={week} structures={structures} />
      </Canvas>
      <div style={{
        position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)',
        color: 'rgba(0, 180, 216, 0.5)', fontSize: 11, userSelect: 'none',
      }}>
        Arrastrá para rotar · Scroll para zoom
      </div>
    </div>
  )
}
