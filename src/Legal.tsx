import { docs } from './legal-text'

const mail = 'support@ekanshtanejafitness.in'

export function Legal({ doc }: { doc: keyof typeof docs }) {
  const [title, ...lines] = docs[doc].trim().split('\n').filter(Boolean)
  return (
    <article className="bg-white py-16 text-ink lg:py-24">
      <div className="mx-auto w-[min(100%-2.5rem,46rem)]">
        <h1 className="!text-[clamp(2.8rem,7vw,5rem)]">{title}</h1>
        <div className="mt-10 space-y-4">
          {lines.map((l, i) =>
            l.startsWith('# ') ? <h2 key={i} className="!text-3xl pt-6">{l.slice(2)}</h2>
              : l.startsWith('- ') ? <p key={i} className="relative pl-6 before:absolute before:left-0 before:top-[0.65em] before:size-2 before:bg-flame">{l.slice(2)}</p>
                : <p key={i}>{l}</p>)}
        </div>
      </div>
    </article>
  )
}

export function Contact() {
  return (
    <section className="wrap py-20 lg:py-32">
      <h1>Contact us</h1>
      <p className="mt-8 max-w-md text-xl text-ash">Questions about a programme, or trouble opening a course you bought? Send us an email.</p>
      <a href={`mailto:${mail}`} className="mt-6 inline-block py-3 text-xl font-semibold break-all underline decoration-flame decoration-2 underline-offset-8 hover:text-flame sm:text-3xl">{mail}</a>
    </section>
  )
}
