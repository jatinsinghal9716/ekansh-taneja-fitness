import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import '@fontsource/barlow/latin-400.css'
import '@fontsource/barlow/latin-600.css'
import '@fontsource/barlow-condensed/latin-700.css'
import './index.css'
import { Footer, Nav } from './ui'
import { Home } from './Home'
import { Shred } from './Shred'
import { Calculator } from './Calculator'
import { Contact, Legal } from './Legal'

const slug = location.pathname.slice(import.meta.env.BASE_URL.length).replace(/\/$/, '')

function Page() {
  // The page is drawn after load, so the browser needs help reaching #links from other pages.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])
  switch (slug) {
    case '': return <Home />
    case '90-day-shred': return <Shred />
    case 'macro-calculator': return <Calculator />
    case 'contact': return <Contact />
    case 'terms': case 'privacy': case 'refund': return <Legal doc={slug} />
    default: return (
      <section className="wrap py-32">
        <h1>Page not found</h1>
        <a className="mt-8 inline-block underline" href={import.meta.env.BASE_URL}>Go to the home page</a>
      </section>
    )
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main"><Page /></main>
      <Footer />
    </MotionConfig>
  </StrictMode>,
)
