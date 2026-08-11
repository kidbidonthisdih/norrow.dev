import { useEffect } from 'react'
import { Hero } from '../components/Hero'
import { BelowFold } from '../components/BelowFold'

export function HomePage() {
  useEffect(() => {
    document.title = 'NORROW.DEV'
  }, [])

  return (
    <>
      <section className="stage">
        <Hero />
      </section>
      <BelowFold />
    </>
  )
}
