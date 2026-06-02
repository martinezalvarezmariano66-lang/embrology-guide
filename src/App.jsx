import { useState } from 'react'
import Onboarding from './components/Onboarding'
import MainApp from './components/MainApp'

export default function App() {
  const [started, setStarted] = useState(false)

  if (!started) {
    return <Onboarding onStart={() => setStarted(true)} />
  }

  return <MainApp />
}
