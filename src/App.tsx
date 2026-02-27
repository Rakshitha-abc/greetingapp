import './App.css'
import { useEffect, useRef, useState } from 'react'
import { AnimationLayer, type AnimationType } from './animations/AnimationLayer'

const ANIMATION_TYPES: AnimationType[] = ['confetti', 'partyPopper', 'glowingBurst']

function pickRandomAnimation(rng: () => number = Math.random): AnimationType {
  const idx = Math.floor(rng() * ANIMATION_TYPES.length)
  return ANIMATION_TYPES[Math.min(Math.max(idx, 0), ANIMATION_TYPES.length - 1)]
}

const ANIMATION_DURATION_MS: Record<AnimationType, number> = {
  confetti: 1800,
  partyPopper: 1600,
  glowingBurst: 1200,
}

function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState<string | null>(null)
  const [activeAnimation, setActiveAnimation] = useState<AnimationType | null>(null)
  const [animationRunId, setAnimationRunId] = useState(0)
  const clearAnimationTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (clearAnimationTimeoutRef.current != null) {
        window.clearTimeout(clearAnimationTimeoutRef.current)
      }
    }
  }, [])

  function triggerRandomAnimation() {
    if (clearAnimationTimeoutRef.current != null) {
      window.clearTimeout(clearAnimationTimeoutRef.current)
      clearAnimationTimeoutRef.current = null
    }

    const next = pickRandomAnimation()
    setAnimationRunId((v) => v + 1)
    setActiveAnimation(next)

    clearAnimationTimeoutRef.current = window.setTimeout(() => {
      setActiveAnimation(null)
      clearAnimationTimeoutRef.current = null
    }, ANIMATION_DURATION_MS[next])
  }

  function onGreet() {
    setGreeting(`Hello ${name.trim()}`)
    triggerRandomAnimation()
  }

  return (
    <div className="appShell">
      <div className="bg" aria-hidden="true" />
      <AnimationLayer type={activeAnimation} runId={animationRunId} />

      <div className="stage">
        <main className="card" aria-label="Greeting card">
          <h1 className="title">Greeting</h1>

          <div className="field">
            <label className="label" htmlFor="nameInput">
              Enter Your Name
            </label>
            <input
              id="nameInput"
              className="input"
              placeholder="Type your name here"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </div>

          <button className="button" type="button" onClick={onGreet}>
            Greet
          </button>

          <div className="greeting" aria-live="polite">
            {greeting ?? <span className="greetingPlaceholder"> </span>}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
