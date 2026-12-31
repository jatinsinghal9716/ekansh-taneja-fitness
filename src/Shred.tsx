import { Btn, PAY, Reveal, Video, img } from './ui'

const clips = [
  ['zKltqnl-gY4', '23 kg lost with this diet plan, with IBS'],
  ['qfZ8Txi6C7o', 'Nitish lost 25 kg: a busy professional\'s diet plan'],
  ['0Lc3YE1QPbY', 'Nikhil\'s 100% natural fat to fit transformation'],
  ['myK8czc_DeA', 'Kartik lost 28 kg in 16 weeks'],
  ['YFqsUm2aGJs', 'How Etty Soni lost 25 kg in 6 months'],
  ['VZ-0l2JU88g', 'Krish lost 40 kg on a pure veg diet'],
  ['m_LBV23HaDU', 'Shivam\'s success story: 40+ kg lost'],
]

const steps = [
  ['Custom "Shred Kickstart" call', 'Within a few days of joining you get a one-on-one call with a coach. We lay out your fitness and nutrition roadmap and find the roadblocks between you and your dream body.'],
  ['Personalised nutrition', 'A sustainable meal plan built around your life, without needless restrictions. We find your "Golden Gap" to speed up fat loss while you keep your favourite foods.'],
  ['Done-together coaching', 'An efficient workout plan of just 3-4 sessions a week. Learn proper form and focus on the areas you want to improve most.'],
  ['Accountability', 'Weekly check-ins, video resources and simple tools to track milestones, with as little as 1 hour per week.'],
  ['Form reviews and progress audits', 'Coaches regularly review your form, your progress and your mindset, then adjust the plan so you keep moving through plateaus.'],
  ['One-on-one access and calls', 'A private channel to your coaches, with replies within 24 hours, five days a week. Plus regular one-on-one calls to solve problems in real time.'],
]

const pics = (name: string, n: number, alt: string) =>
  Array.from({ length: n }, (_, i) => <img key={i} src={img(`${name}-${i + 1}`)} alt={`${alt} ${i + 1}`} loading="lazy" className="w-full rounded-sm" />)

export function Shred() {
  return (
    <>
      <section className="wrap pt-12 pb-24 lg:pt-16">
        <h1>Shredded in <span className="text-flame">90 days</span></h1>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
          <Video source={{ file: 'shred-main' }} poster="shred-main" title="How the 90 Day Shred works" />
          <div className="lg:self-end">
            <p className="text-xl">For busy professionals over 30 who want a lean, strong body while managing a hectic schedule. Watch how flexible nutrition, efficient workouts and expert coaching fit together.</p>
            <div className="mt-7"><Btn href={PAY}>Claim your spot</Btn></div>
            <p className="mt-5 text-base text-ash">Join 1,000+ busy professionals who've transformed their bodies and boosted their confidence.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-ink">
        <div className="wrap">
          <Reveal><h2>Results you can count on</h2></Reveal>
          <p className="mt-6 max-w-2xl text-xl">Visible fat loss and lean muscle within weeks. More energy, more confidence, and a lifestyle you can maintain for years to come.</p>
          <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-3">{pics('shred', 6, 'Client transformation, two photos side by side,')}</div>
        </div>
      </section>

      <section className="py-24">
        <div className="wrap">
          <Reveal><h2>Hear it from them</h2></Reveal>
          <div className="mt-12 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-6">
            {clips.map(([id, t], i) => (
              <div key={id} className={i === 0 ? 'sm:col-span-2 lg:col-span-4 lg:row-span-2' : i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}>
                <Video source={{ yt: id }} poster={`v-${id}`} title={t} />
                <p className="mt-3 font-semibold leading-snug">{t}</p>
              </div>
            ))}
          </div>
          <div className="mt-20 flex snap-x gap-4 overflow-x-auto sm:mx-auto sm:max-w-4xl sm:gap-6">
            {[1, 2, 3].map((i) => <div key={i} className="w-64 shrink-0 snap-start sm:w-auto sm:flex-1"><Video source={{ file: `story-${i}` }} poster={`story-poster-${i}`} title={`Client video message ${i}`} ratio="9 / 16" /></div>)}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">{pics('story', 3, 'Client before and after photo')}</div>
        </div>
      </section>

      <section className="bg-mist py-24 text-ink">
        <div className="wrap">
          <Reveal><h2>Messages from clients</h2></Reveal>
          <div className="mt-12 grid items-start gap-6 md:grid-cols-3">{pics('chat', 3, 'WhatsApp message from a client praising their coach,')}</div>
        </div>
      </section>

      <section className="bg-white py-24 text-ink">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2>What you get</h2>
            <div className="mt-8"><Btn dark href={PAY}>Get started</Btn></div>
          </div>
          <div>
            {steps.map(([t, d]) => (
              <Reveal key={t} className="border-t border-ink/20 py-7">
                <h3 className="text-3xl">{t}</h3>
                <p className="mt-3 max-w-xl">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <img src={img('coach')} alt="Ekansh in front of a wall of client transformation photos" width="760" height="435" loading="lazy" className="w-full rounded-sm" />
          <div>
            <h2>Who will be your coach?</h2>
            <p className="mt-6 text-xl">Ekansh Taneja will not be your personal coach in this programme. You will be allotted a Master Coach from TeamETF, each with at least 100 transformations behind them, and Ekansh oversees the group.</p>
          </div>
        </div>
      </section>

      <section className="bg-flame py-20 text-ink">
        <div className="wrap flex flex-wrap items-end justify-between gap-8">
          <h2 className="max-w-3xl">Take the first step towards your best shape</h2>
          <Btn dark href={PAY}>Claim your spot</Btn>
        </div>
      </section>
    </>
  )
}
