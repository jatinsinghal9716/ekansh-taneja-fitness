import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export const url = (path = '') => import.meta.env.BASE_URL + path
export const img = (name: string) => url(`img/${name}.webp`)
export const PAY = 'https://pages.razorpay.com/pl_MzxWgsV3iSpESB/view'

// Same pages, same order as the menu on ekanshtanejafitness.in.
const links = [
  ['Home', ''],
  ['Recipe Book Vol 1', 'recipe-book/'],
  ['Recipe Book Vol 2', 'recipe-book-2-0/'],
  ['UTT', 'ultimate-transformation-toolkit/'],
  ['The Digestion Mechanic Manual', 'the-digestion-mechanic-manual/'],
  ['DIY', 'the-diy-programme/'],
  ['90 Day Shred', '90-day-shred/'],
  ['Macro Calculator', 'macro-calculator/'],
]
const here = (path: string) => (location.pathname.replace(/\/?$/, '/') === url(path) ? ('page' as const) : undefined)

export function Btn({ href, children, dark }: { href: string; children: ReactNode; dark?: boolean }) {
  const external = href.startsWith('http')
  return (
    <motion.a
      href={href}
      whileTap={{ scale: 0.97 }}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      className={`inline-flex min-h-13 items-center rounded-sm px-7 py-3 font-semibold leading-tight transition-colors ${dark ? 'bg-ink text-white hover:bg-coal' : 'bg-flame text-ink hover:bg-white'}`}
    >
      {children}
    </motion.a>
  )
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-ink text-white" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <nav className="wrap flex h-18 items-center justify-between gap-6" aria-label="Main">
        <a href={url()} className="shrink-0"><img src={img('logo')} alt="Ekansh Taneja Fitness, home" width="470" height="340" className="h-12 w-auto" /></a>
        <div className="hidden items-center gap-5 text-base xl:flex">
          {links.map(([t, h]) => <a key={h} href={url(h)} aria-current={here(h)} className="border-b-3 border-transparent py-2 transition-colors hover:text-flame aria-[current=page]:border-flame">{t}</a>)}
        </div>
        <button className="min-h-11 px-2 font-semibold xl:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-auto bg-ink xl:hidden"
          >
            <div className="wrap flex flex-col py-4 font-display text-3xl font-bold uppercase">
              {[...links, ['Contact', 'contact/']].map(([t, h]) => (
                <a key={h} href={url(h)} aria-current={here(h)} className="border-b border-white/15 py-3 aria-[current=page]:text-flame">{t}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

type Source = { yt: string } | { file: string }

/** Shows a picture first; the player only loads when someone presses play. */
export function Video({ source, poster, title, ratio = '16 / 9' }: { source: Source; poster: string; title: string; ratio?: string }) {
  const [on, setOn] = useState(false)
  return (
    <div className="relative overflow-hidden rounded-sm bg-black" style={{ aspectRatio: ratio }}>
      {!on ? (
        <button onClick={() => setOn(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 -outline-offset-4">
          <img src={img(poster)} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          <span className="absolute bottom-3 left-3 grid size-14 place-items-center rounded-sm bg-flame text-ink transition-colors group-hover:bg-white">
            <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
          </span>
        </button>
      ) : 'yt' in source ? (
        <iframe className="absolute inset-0 size-full" src={`https://www.youtube-nocookie.com/embed/${source.yt}?autoplay=1&rel=0`} title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      ) : (
        <video className="absolute inset-0 size-full" src={url(`video/${source.file}.mp4`)} controls autoPlay playsInline aria-label={title} />
      )}
    </div>
  )
}

/** For Vimeo videos that are locked to the official site: shows the picture and links to where it plays. */
export function WatchLink({ poster, href, title, length, ratio = '16 / 9' }: { poster: string; href: string; title: string; length?: string; ratio?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group flex h-full flex-col overflow-hidden rounded-sm bg-coal text-white">
      <span className="block overflow-hidden" style={{ aspectRatio: ratio }}>
        <img src={img(poster)} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      </span>
      <span className="flex grow items-start gap-3 p-4">
        <svg viewBox="0 0 24 24" className="mt-0.5 size-6 shrink-0 text-flame" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
        <span className="leading-snug"><span className="block font-semibold group-hover:text-flame">{title}</span><span className="mt-1 block text-base text-ash">{length && `${length}, `}plays on the official site</span></span>
      </span>
    </a>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink py-16 text-base text-ash">
      <div className="wrap grid gap-10 md:grid-cols-[1fr_auto_auto] md:gap-16">
        <div className="max-w-xl">
          <img src={img('logo')} alt="Ekansh Taneja Fitness" width="470" height="340" loading="lazy" className="h-20 w-auto" />
          <p className="mt-6">© ekanshtanejafitness. This site is not a part of the Facebook website or Facebook Inc. Additionally, this site is NOT endorsed by Facebook in any way. FACEBOOK is a trademark of META, Inc.</p>
          <p className="mt-4">This is a redesign preview. The official site is <a className="text-white underline" href="https://ekanshtanejafitness.in/">ekanshtanejafitness.in</a>.</p>
        </div>
        <nav aria-label="Programmes" className="flex flex-col text-white">
          {links.slice(1).map(([t, h]) => <a key={h} href={url(h)} className="py-2.5 hover:text-flame">{t}</a>)}
        </nav>
        <nav aria-label="Footer" className="flex flex-col text-white">
          {[['Contact us', 'contact/'], ['Terms & conditions', 'terms/'], ['Privacy policy', 'privacy/'], ['Refund policy', 'refund/']].map(([t, h]) => (
            <a key={h} href={url(h)} className="py-2.5 hover:text-flame">{t}</a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
