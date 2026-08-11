import { useId, useState, type FormEvent, useEffect } from 'react'

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function BulbIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.8c.7.5 1.1 1.2 1.2 2.2h4.6c.1-1 .5-1.7 1.2-2.2A6 6 0 0 0 12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m4.497 20.835 16.51-7.363c1.324-.59 1.324-2.354 0-2.944L4.497 3.164c-1.495-.667-3.047.814-2.306 2.202l3.152 5.904c.245.459.245 1 0 1.458l-3.152 5.904c-.74 1.388.81 2.87 2.306 2.202Z" />
    </svg>
  )
}

function FigmaIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#F24E1E" d="M8 24a4 4 0 0 0 4-4v-4H8a4 4 0 0 0 0 8Z" />
      <path fill="#A259FF" d="M4 16a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4Z" />
      <path fill="#1ABCFE" d="M12 12h4a4 4 0 1 1 0 8h-4v-8Z" />
      <path fill="#0ACF83" d="M4 8a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4Z" />
      <path fill="#FF7262" d="M12 0h4a4 4 0 1 1 0 8h-4V0Z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.32.1-2.75 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 7.5c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.43.2 2.49.1 2.75.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .26.18.58.69.48A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

export function Hero() {
  const id = useId()
  const [prompt, setPrompt] = useState('')
  const canSend = prompt.trim().length > 0

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const heroElement = document.querySelector('.hero')
      if (!heroElement) return

      const rect = heroElement.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const mouseX = e.clientX - centerX
      const mouseY = e.clientY - centerY

      const maxMovement = 4
      const parallaxX = (mouseX / window.innerWidth) * maxMovement
      const parallaxY = (mouseY / window.innerHeight) * maxMovement

      heroElement.style.transform = `translate3d(${parallaxX}px, ${parallaxY}px, 0)`
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!canSend) return
  }

  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>Build the next great app.</h1>
        <p>Create stunning apps &amp; websites by chatting with AI.</p>
      </div>

      <form className="prompt-wrap" onSubmit={onSubmit}>
        <div className="prompt-shell">
          <div className="prompt-border" aria-hidden="true" />
          <div className="prompt-card">
            <label className="sr-only" htmlFor={id}>
              Describe what to build
            </label>
            <textarea
              id={id}
              className="prompt-input"
              rows={2}
              placeholder="Let's build a prototype..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />

            <div className="prompt-toolbar">
              <div className="prompt-tools">
                <button
                  type="button"
                  className="tool-btn"
                  aria-label="Add context, enhance your prompt, and more"
                >
                  <PlusIcon />
                </button>
                <button type="button" className="tool-btn plan-btn" aria-label="Plan">
                  <BulbIcon />
                  <span>Plan</span>
                </button>
              </div>

              <button
                type="submit"
                className="build-btn"
                disabled={!canSend}
                aria-label="Send message"
              >
                <span className="build-label">Build now</span>
                <SendIcon />
              </button>
            </div>
          </div>
        </div>
      </form>

      <div className="import-row">
        <p>or import from</p>
        <div className="import-actions">
          <button type="button" className="import-btn">
            <FigmaIcon />
            <span>Figma</span>
          </button>
          <button type="button" className="import-btn">
            <GitHubIcon />
            <span>GitHub</span>
          </button>
        </div>
      </div>
    </section>
  )
}
