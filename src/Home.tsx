import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Btn, Reveal, Video, img, url } from './ui'

const SHOP = 'https://course.ekanshtanejafitness.in/courses/'

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 90])
  return (
    <section ref={ref} className="overflow-hidden">
      <div className="wrap grid items-end gap-8 lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <motion.div className="pt-10 lg:self-center lg:py-12" initial="off" animate="on" transition={{ staggerChildren: 0.09 }}>
          <h1>
            {['Eat your', 'favourite food.', 'Still get', 'results.'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span className={`block ${i > 1 ? 'text-flame' : ''}`} variants={{ off: { y: '105%' }, on: { y: 0 } }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>{line}</motion.span>
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-md text-xl text-ash">I'm Ekansh. I went from 107 kg to 72 kg with flexible dieting and no bland food. I'm here to help you do it too.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Btn href={url('90-day-shred/')}>See the 90 Day Shred</Btn>
            <a href="#results" className="py-3 font-semibold underline decoration-flame decoration-2 underline-offset-8 hover:text-flame">Client results</a>
          </div>
        </motion.div>
        <div className="relative -mx-5 h-[110vw] max-h-[40rem] overflow-hidden lg:mx-0 lg:h-full lg:max-h-none">
          <motion.img style={{ y }} src={img('hero')} alt="Ekansh flexing both arms behind a table full of breakfast: eggs, toast, cereal and mango" width="992" height="1119" fetchPriority="high" className="absolute inset-0 size-full scale-110 object-cover object-[50%_35%]" />
        </div>
      </div>
    </section>
  )
}

const START = 107, END = 72, KG = 30 // KG = width of one kilo on the ruler, in px

function Story() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const kg = useTransform(scrollYProgress, [0.08, 0.8], [START, END])
  const label = useTransform(kg, (v) => Math.round(v).toString())
  const x = useTransform(kg, (v) => (v - START) * KG)
  const after = useTransform(scrollYProgress, [0.5, 0.72], [0, 1])
  const year = useTransform(after, (v) => (v > 0.5 ? '2025' : '2016') as string)
  return (
    <section id="story" className="bg-white text-ink">
      <div ref={ref} className="wrap grid lg:grid-cols-2 lg:gap-20">
        <div className="sticky top-18 z-10 -mx-5 self-start bg-white px-5 pt-4 pb-3 lg:mx-0 lg:flex lg:h-[calc(100dvh-4.5rem)] lg:flex-col lg:justify-center lg:px-0 lg:py-0">
          <div className="flex items-end gap-4 sm:gap-5 xl:gap-9">
            <div className="w-[22vw] max-w-24 shrink-0 bg-mist p-1.5 pb-1 text-center sm:w-36 sm:max-w-none lg:w-36 xl:w-48 lg:p-2.5 lg:pb-2">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img src={img('me-2016')} alt="Ekansh in 2016, before losing weight" className="size-full object-cover" loading="lazy" />
                <motion.img style={{ opacity: after }} src={img('me-2025')} alt="Ekansh in 2025, lean and muscular" className="absolute inset-0 size-full object-cover" loading="lazy" />
              </div>
              <motion.span className="mt-1 block font-display text-lg font-bold lg:text-2xl" aria-hidden="true">{year}</motion.span>
            </div>
            <p className="font-display font-bold leading-[0.8] whitespace-nowrap">
              <span className="sr-only">From {START} kg to {END} kg</span>
              <motion.span aria-hidden="true" className="inline-block min-w-[1.25em] text-[clamp(4rem,29vw,7.5rem)] tabular-nums sm:text-[10rem] lg:text-[9rem] xl:text-[13rem]">{label}</motion.span>
              <span aria-hidden="true" className="text-3xl lg:text-5xl">kg</span>
            </p>
          </div>
          <div className="relative mt-4 h-12 overflow-hidden border-t-2 border-ink lg:mt-10 lg:h-16" aria-hidden="true">
            <motion.div style={{ x }} className="absolute left-1/2 h-full">
              {Array.from({ length: 56 }, (_, i) => 120 - i).map((n) => (
                <span key={n} className="absolute top-0 w-px bg-ink" style={{ left: (START - n) * KG, height: n % 5 ? 10 : 22 }}>
                  {n % 5 === 0 && <i className="absolute top-6 -translate-x-1/2 text-sm not-italic text-steel lg:text-base">{n}</i>}
                </span>
              ))}
            </motion.div>
            <span className="absolute left-1/2 top-0 h-7 w-1 -translate-x-1/2 bg-flame" />
          </div>
        </div>

        <div className="space-y-[18vh] pt-14 pb-24 text-xl lg:py-[24vh]">
          <div className="space-y-5">
            <h2>The journey of rediscovery</h2>
            <p>Growing up, I struggled with my weight, tipping the scales at a hefty 107 kg for the first 17 years of my life.</p>
            <p>This wasn't just a number. It came with a heavy load of health challenges, lifestyle constraints and soul-crushing bullying. I was ridiculed, teased, and often compared to females because of the male breast I carried.</p>
          </div>
          <div className="space-y-5">
            <h3 className="text-4xl lg:text-5xl">"Ekansh, this ends now!"</h3>
            <p>When I hit 17, something inside me snapped. No longer was I willing to be the punchline to everyone's joke.</p>
            <p>With newfound determination, I dove into a demanding workout routine and drastically changed my diet. It was me against the world, and I was on a mission to show those who'd doubted me what I was truly capable of.</p>
          </div>
          <div className="space-y-5">
            <h3 className="text-4xl lg:text-5xl">Flexible dieting changed everything</h3>
            <p>That was when I discovered a method that let me lose the weight without eating any kind of bland food. I reached my goal weight of 72 kg.</p>
            <p>Beyond the scale, I felt energised, embraced a proactive approach to life, and revelled in outdoor activities that seemed impossible at my previous weight. It was a rebirth of who I was meant to be.</p>
          </div>
          <div className="space-y-5">
            <img src={img('medal')} alt="Ekansh in competition posing, wearing a second place medal" width="296" height="288" loading="lazy" className="w-72 rounded-sm" />
            <h3 className="text-4xl lg:text-5xl">Now it's your turn</h3>
            <p>Through all the highs and lows, I unearthed a powerful truth: transformation is possible for everyone. If you're struggling, feeling trapped by your circumstances or bogged down by your past, know this: I've been there.</p>
            <p>I'm here to help you navigate yours. Together, we can turn your challenges into stepping stones towards an aesthetic and sexier future.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Drag, tap or use arrow keys to slide between the two halves of a side-by-side photo. */
function Compare({ n }: { n: number }) {
  const [at, setAt] = useState(50)
  const half = (side: 'left' | 'right') => (
    <img src={img(`client-${n}`)} alt={side === 'left' ? `Client ${n} before` : `Client ${n} after`} draggable={false}
      className={`absolute top-0 h-auto w-[200%] max-w-none ${side === 'left' ? 'left-0' : '-left-full'}`} />
  )
  return (
    <div className="relative aspect-[4/5] w-full touch-pan-y lg:aspect-[4/7] select-none overflow-hidden rounded-sm bg-coal focus-within:outline-3 focus-within:outline-flame">
      <div className="absolute inset-0 overflow-hidden">{half('right')}</div>
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>{half('left')}</div>
      <span className="absolute top-3 left-3 bg-ink px-3 py-1 text-base font-semibold">Before</span>
      <span className="absolute top-3 right-3 bg-flame px-3 py-1 text-base font-semibold text-ink">After</span>
      <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-flame" style={{ left: `${at}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-sm bg-flame text-ink">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
        </span>
      </div>
      <input type="range" min="0" max="100" value={at} onChange={(e) => setAt(+e.target.value)} aria-label="Slide to compare before and after" className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0" />
    </div>
  )
}

function Results() {
  const [n, setN] = useState(1)
  return (
    <section id="results" className="py-24 lg:py-32">
      <div className="wrap grid items-start gap-x-16 gap-y-8 lg:grid-cols-[1fr_24rem] lg:grid-rows-[auto_1fr]">
        <div>
          <Reveal><h2>Witness the <span className="text-flame">impact</span> of working with us</h2></Reveal>
          <p className="mt-6 max-w-xl text-xl text-ash">Do you feel tired of being average and not achieving your full potential? So did they. Pick a client, then drag the slider.</p>
        </div>
        <div className="mx-auto w-full max-w-sm lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Compare key={n} n={n} />
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {Array.from({ length: 9 }, (_, i) => i + 1).map((i) => (
              <button key={i} onClick={() => setN(i)} aria-pressed={n === i} aria-label={`Compare client ${i}`}
                className={`relative overflow-hidden rounded-sm transition-opacity ${n === i ? 'outline-3 outline-flame' : 'opacity-75 hover:opacity-100'}`}>
                <img src={img(`client-${i}`)} alt={`Client ${i}, before on the left and after on the right`} loading="lazy" className="aspect-square w-full object-cover object-top" />
              </button>
            ))}
        </div>
      </div>
    </section>
  )
}

const questions = ['Have you been scammed before?', 'Do you feel you are running in circles?', 'Do you want to eat your favourite foods and still get results?', 'Do love handles scare you?', 'Are you uncomfortable in your current skin?', 'Are you a busy professional who cannot prepare meals?']

function Remodel() {
  return (
    <section className="bg-white py-24 text-ink lg:py-32">
      <div className="wrap">
        <Reveal><h2 className="max-w-5xl">You don't need just another <s className="decoration-flame decoration-[0.08em]">online coaching plan</s>. You need a lifestyle remodel.</h2></Reveal>
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal>
            {/* Vimeo only lets this video play on ekanshtanejafitness.in. Once this domain is allowed there, swap in an embed. */}
            <a href="https://ekanshtanejafitness.in/" target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-sm bg-ink text-white">
              <img src={img('v-vimeo')} alt="Ekansh talking to camera beside a client's before and after photos" width="1280" height="720" loading="lazy" className="aspect-video w-full object-cover" />
              <span className="flex min-h-14 items-center gap-3 px-5 py-3 font-semibold group-hover:text-flame">
                <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-flame" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
                Watch this video on the official site
              </span>
            </a>
          </Reveal>
          <div>
            <h3 className="text-3xl">Well, let me ask you this</h3>
            <ul className="mt-4 text-xl">
              {questions.map((q) => <li key={q} className="border-t border-ink/20 py-3.5">{q}</li>)}
            </ul>
          </div>
        </div>
        <Reveal className="mt-14 max-w-3xl text-2xl leading-snug">
          <p>Now's the time to end the chase. I won't just deliver diet and workout plans, I'll actually walk the process with you in your shoes. Join this revolution. <strong>5,000 lives have already been changed.</strong></p>
        </Reveal>
      </div>
    </section>
  )
}

const products = [
  { t: 'Recipe Book Vol 1', d: '60+ flexible dieting recipes that fit your macros.', p: '₹499', i: 'p-recipe1', h: 'recipe-book' },
  { t: 'Recipe Book Vol 2', d: '80+ no-oil recipes, with diet plans included.', p: 'Price in store', i: 'p-recipe2', h: 'recipe-book-2-0' },
  { t: 'The Digestion Mechanic Manual', d: 'Four diet plans and a food library for a bloat-free belly.', p: '₹299', i: 'p-gut', h: 'the-digestion-mechanic-manual' },
  { t: 'The DIY Programme', d: 'Learn to plan your own diet and training, step by step.', p: '₹6,999', i: 'p-diy', h: 'the-diy-programme' },
]
const inside = ['plan-1', 'plan-2', 'diy-1', 'plan-3', 'plan-4', 'diy-2', 'p-calories', 'plan-5', 'diy-3', 'plan-6', 'diy-4', 'plan-7', 'diy-5']

function Programmes() {
  return (
    <section id="programmes" className="overflow-hidden bg-mist py-24 text-ink lg:py-32">
      <div className="wrap">
        <Reveal><h2><span className="slashes" aria-hidden="true" />Our offerings</h2></Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <a href={SHOP + 'ultimate-transformation-toolkit'} target="_blank" rel="noreferrer" className="group block">
              <img src={img('p-utt')} alt="Ultimate Transformation Toolkit poster listing recipe book, calorie library, diet plans, gut manual, rehab and workout guides" width="800" height="1131" loading="lazy" className="w-full rounded-sm transition-transform duration-300 group-hover:-translate-y-1.5" />
              <h3 className="mt-6 text-4xl">Ultimate Transformation Toolkit</h3>
              <p className="mt-2">Recipes, diet plans, gut health, pain-free workouts and rehab in one bundle.</p>
              <p className="mt-3 font-semibold"><span className="mr-4 font-display text-3xl font-bold">₹899</span><span className="underline decoration-flame decoration-2 underline-offset-6">Get the toolkit</span></p>
            </a>
          </Reveal>
          <div className="grid content-start gap-x-6 gap-y-10 sm:grid-cols-2">
            {products.map((p, i) => (
              <Reveal key={p.h} delay={(i % 2) * 0.08}>
                <a href={SHOP + p.h} target="_blank" rel="noreferrer" className="group block">
                  <img src={img(p.i)} alt={`${p.t} cover`} loading="lazy" className={`aspect-[4/5] w-full rounded-sm bg-ink transition-transform duration-300 group-hover:-translate-y-1.5 ${p.i === 'p-diy' ? 'object-contain' : 'object-cover object-top'}`} />
                  <h3 className="mt-4 text-2xl">{p.t}</h3>
                  <p className="mt-1.5 text-base leading-snug">{p.d}</p>
                  <p className="mt-2 text-base font-semibold"><span className="mr-3">{p.p}</span><span className="underline decoration-flame decoration-2 underline-offset-6">View</span></p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
        <h3 className="mt-24 text-3xl">A look at the plans and guides inside</h3>
      </div>
      <div className="mt-8 overflow-x-auto motion-safe:overflow-hidden" tabIndex={0} role="group" aria-label="Covers of the diet plans and guides">
        <div className="strip flex w-max">
          {[...inside, ...inside].map((n, i) => (
            <img key={i} src={img(n)} alt={i < inside.length ? 'Diet plan or guide cover' : ''} loading="lazy" className="mr-4 h-72 w-auto rounded-sm" />
          ))}
        </div>
      </div>
    </section>
  )
}

const videos = [
  { id: 'JPZGrP8fU8g', t: 'Lost 60 kg: Abhinav\'s fat to fit transformation' },
  { id: 'CgfsFO1Ef5U', t: 'Full day of eating vegetarian, no whey needed' },
  { id: '8fnadRvEmtU', t: 'How to create your own transformation plan, episode 1' },
]

function Videos() {
  return (
    <section id="videos" className="py-24 lg:py-32">
      <div className="wrap">
        <Reveal><h2>Free resources to get started</h2></Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-[2fr_1fr] lg:grid-rows-2">
          {videos.map((v, i) => (
            <div key={v.id} className={i === 0 ? 'lg:row-span-2' : ''}>
              <Video source={{ yt: v.id }} poster={`v-${v.id}`} title={v.t} />
              <p className={`mt-3 font-semibold leading-snug ${i === 0 ? 'text-2xl' : ''}`}>{v.t}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 grid items-center gap-8 md:grid-cols-2 lg:gap-14">
          <img src={img('p-digestion')} alt="Improve your digestion: Ekansh bloated, then with a flat stomach" width="800" height="455" loading="lazy" className="w-full rounded-sm" />
          <div>
            <h3 className="text-4xl lg:text-5xl">Work out your own numbers</h3>
            <p className="mt-4 max-w-md text-ash">Find out how many calories, and how much protein, carbs and fat, fit your goal.</p>
            <a href={url('macro-calculator/')} className="mt-4 inline-block py-3 font-semibold underline decoration-flame decoration-2 underline-offset-8 hover:text-flame">Open the macro calculator</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <Hero /><Story /><Results /><Remodel /><Programmes /><Videos />
      <section className="bg-flame py-20 text-ink lg:py-28">
        <div className="wrap flex flex-wrap items-end justify-between gap-8">
          <h2 className="max-w-3xl">Ready to get shredded in just 90 days?</h2>
          <Btn dark href={url('90-day-shred/')}>See the 90 Day Shred</Btn>
        </div>
      </section>
    </>
  )
}
