import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Btn, Reveal, WatchLink, img, url } from './ui'
import { lessons } from './lessons'

const STORE = 'https://course.ekanshtanejafitness.in/courses/'
const buy = {
  recipe1: STORE + 'recipe-book/buy/plan/141018',
  recipe2: STORE + 'recipe-book-2-0/buy',
  utt: STORE + 'ultimate-transformation-toolkit/buy',
  gut: STORE + 'the-digestion-mechanic-manual/buy',
  diy: STORE + 'the-diy-programme/buy',
}

const tones = { ink: 'bg-ink text-white', white: 'bg-white text-ink', mist: 'bg-mist text-ink', flame: 'bg-flame text-ink' }
type Tone = keyof typeof tones

function Section({ tone, title, intro, children }: { tone: Tone; title: ReactNode; intro?: string; children: ReactNode }) {
  return (
    <section className={`${tones[tone]} py-20 lg:py-28`}>
      <div className="wrap">
        <Reveal><h2 className="max-w-4xl">{title}</h2></Reveal>
        {intro && <p className="mt-5 max-w-2xl text-xl">{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

function Hero({ tone, name, title, text, price, was, cta, href, cover, coverAlt }: {
  tone: Tone; name: string; title: ReactNode; text: string; price?: string; was?: string; cta: string; href: string; cover: string; coverAlt: string
}) {
  return (
    <section className={`${tones[tone]} overflow-hidden`}>
      <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <p className="text-xl font-semibold">{name}</p>
          <h1 className="mt-4 !text-[clamp(3rem,6.4vw,6.5rem)]">{title}</h1>
          <p className="mt-6 max-w-xl text-xl">{text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            {price && <p className="font-display text-6xl leading-none font-bold">{price}{was && <s className="ml-3 text-3xl font-bold opacity-70"><span className="sr-only">normally </span>{was}</s>}</p>}
            <Btn dark={tone !== 'ink'} href={href}>{cta}</Btn>
          </div>
        </div>
        <motion.img initial={{ opacity: 0, y: 50, rotate: 3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          src={img(cover)} alt={coverAlt} fetchPriority="high" className="mx-auto max-h-[38rem] w-auto max-w-full rounded-sm" />
      </div>
    </section>
  )
}

/** Each item: picture name, title. */
function Included({ items, cols = 'lg:grid-cols-3' }: { items: [string, string][]; cols?: string }) {
  return (
    <ul className={`grid grid-cols-2 items-start gap-x-4 gap-y-9 sm:gap-x-6 ${cols}`}>
      {items.map(([i, t]) => (
        <li key={i}>
          <img src={img(i)} alt="" loading="lazy" className="w-full rounded-sm" />
          <p className="mt-3 font-semibold leading-snug">{t}</p>
        </li>
      ))}
    </ul>
  )
}

function Proof({ names, tone = 'ink' }: { names: string[]; tone?: Tone }) {
  return (
    <Section tone={tone} title="Need proof? See their results">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {names.map((n, i) => <img key={n} src={img(n)} alt={`Client transformation ${i + 1}, two photos side by side`} loading="lazy" className="aspect-square w-full rounded-sm object-cover object-top" />)}
      </div>
    </Section>
  )
}

function Meals({ tone }: { tone: Tone }) {
  const names = ['Grilled sandwich breakfast with a mango shake', 'A day of meals from the plan', 'Salad with toasted sandwiches', 'Peanut butter honey toast', 'Home-cooked snack plate', 'Oats with seeds, cocoa and banana', 'Fresh fruit bowl', 'French toast with fruit', 'Cereal bowl']
  return (
    <section className={`${tones[tone]} py-20 lg:py-28`}>
      <div className="wrap"><Reveal><h2 className="max-w-4xl">Some of the recipes you get</h2></Reveal></div>
      <div className="mt-12 flex snap-x gap-4 overflow-x-auto px-5 pb-4 lg:px-[max(1.25rem,calc((100vw-80rem)/2))]" tabIndex={0} role="group" aria-label="Recipe photos, scroll sideways">
        {names.map((n, i) => <img key={n} src={img(`meal-${i + 1}`)} alt={n} loading="lazy" className="aspect-[9/16] w-56 shrink-0 snap-center rounded-sm object-cover sm:w-64" />)}
      </div>
    </section>
  )
}

function Lessons({ id, tone, title = 'Everything inside' }: { id: string; tone: Tone; title?: string }) {
  const mods = lessons[id]
  const total = mods.reduce((n, [, l]) => n + l.length, 0)
  return (
    <section className={`${tones[tone]} py-20 lg:py-28`}>
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2>{title}</h2>
          <p className="mt-5 text-xl">{mods.length > 1 ? `${mods.length} modules, ${total} lessons.` : `${total} lessons.`}</p>
        </div>
        <div className="border-b border-current/25">
          {mods.map(([t, list], i) => (
            <details key={t} open={i === 0} className="group border-t border-current/25">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 outline-offset-4 focus-visible:outline-3 focus-visible:outline-flame [&::-webkit-details-marker]:hidden">
                <h3 className="text-2xl lg:text-3xl">{t}</h3>
                <span className="flex shrink-0 items-center gap-3 text-base">{list.length} {list.length === 1 ? 'lesson' : 'lessons'}
                  <svg viewBox="0 0 24 24" className="size-5 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
                </span>
              </summary>
              <ul className="space-y-2 pb-6">{list.map((l) => <li key={l} className="relative pl-6 before:absolute before:top-[0.6em] before:left-0 before:size-2 before:bg-flame">{l}</li>)}</ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stuck({ tone }: { tone: Tone }) {
  return (
    <section className={`${tones[tone]} py-20 lg:py-28`}>
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <img src={img('eating')} alt="Ekansh enjoying a plate of food" width="900" height="823" loading="lazy" className="w-full rounded-sm" />
        <div>
          <Reveal><h2>Have you been stuck in this loop?</h2></Reveal>
          <ul className="mt-8 text-xl">
            {["You tried everything, hundreds of times, but never reached your goal.", 'You made some progress, but regained the weight.', 'Your health, skin, hair and energy got worse, and your confidence was crushed.'].map((t) => <li key={t} className="border-t border-current/25 py-4">{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Options({ tone, third, one }: { tone: Tone; third: ReactNode; one: string }) {
  return (
    <Section tone={tone} title="Usually you get two options">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr_1.4fr] lg:gap-8">
        <div><h3 className="text-3xl">Hire a coach for ₹20,000+</h3><p className="mt-3">{one}</p></div>
        <div><h3 className="text-3xl">Do it yourself and hope</h3><p className="mt-3">When things fail, you don't know why they failed, or how to fix the problem.</p></div>
        <Reveal className="bg-flame p-7 text-ink lg:p-9"><h3 className="text-4xl">This gives you the best of both</h3><p className="mt-4 text-xl">{third}</p></Reveal>
      </div>
    </Section>
  )
}

function Worth({ tone, rows, total }: { tone: Tone; rows: [string, string][]; total?: string }) {
  return (
    <section className={`${tones[tone]} py-20 lg:py-28`}>
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <img src={img('wall')} alt="Ekansh in front of a wall of client photos" width="552" height="505" loading="lazy" className="w-full rounded-sm" />
        <div>
          <Reveal><h2>What each part is worth</h2></Reveal>
          <dl className="mt-8 text-lg">
            {rows.map(([t, v]) => <div key={t} className="flex justify-between gap-6 border-t border-current/25 py-3"><dt>{t}</dt><dd className="shrink-0 font-semibold">{v}</dd></div>)}
            {total && <div className="flex justify-between gap-6 border-t-3 border-current py-4 text-xl font-bold"><dt>Total value</dt><dd>{total}</dd></div>}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Journey({ tone }: { tone: Tone }) {
  return (
    <section className={`${tones[tone]} py-20 lg:py-28`}>
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="rounded-sm bg-white p-4"><img src={img('journey-2022')} alt="Ekansh in 2018 before losing weight, and in 2022 after" width="900" height="519" loading="lazy" className="w-full" /></div>
        <div>
          <h2>The journey of rediscovery</h2>
          <p className="mt-6 text-xl">Ekansh weighed 107 kg for the first 17 years of his life. Flexible dieting took him to 72 kg, without eating any kind of bland food.</p>
          <a href={url('#story')} className="mt-4 inline-block py-3 font-semibold underline decoration-flame decoration-2 underline-offset-8">Read his full story</a>
        </div>
      </div>
    </section>
  )
}

function Buy({ title, text, price, href, cta, guarantee }: { title: string; text: string; price?: string; href: string; cta: string; guarantee?: string }) {
  return (
    <section className="bg-flame py-20 text-ink lg:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h2>{title}</h2>
          <p className="mt-5 max-w-2xl text-xl">{text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            {price && <p className="font-display text-7xl leading-none font-bold">{price}</p>}
            <Btn dark href={href}>{cta}</Btn>
          </div>
          <img src={img('cards')} alt="Pay with PayPal, Visa, Mastercard or American Express" width="900" height="139" loading="lazy" className="mt-8 w-64 rounded-sm" />
        </div>
        {guarantee && (
          <div className="flex items-center gap-6 bg-white p-6 lg:flex-col lg:items-start">
            <img src={img('guarantee')} alt="100% satisfaction guaranteed" width="900" height="900" loading="lazy" className="w-28 shrink-0 lg:w-44" />
            <p className="text-base">{guarantee}</p>
          </div>
        )}
      </div>
    </section>
  )
}

function Film({ tone, id, page, title, length }: { tone: Tone; id: string; page: string; title: string; length: string }) {
  return (
    <section className={`${tones[tone]} py-16 lg:py-24`}>
      <div className="wrap max-w-5xl"><WatchLink poster={`v-${id}`} href={STORE + page} title={title} length={length} /></div>
    </section>
  )
}

const plans: [string, string][] = [
  ['plan-1', '1,600 calories, 190 g protein'], ['plan-2', '2,400 calories, 190 g protein'], ['plan-3', 'Pure vegetarian cookbook'], ['plan-4', 'Whey-free meal plans'],
  ['plan-5', 'No-soy high protein plan'], ['plan-6', 'Pure veg full day plan'], ['plan-7', 'Complete budget protein plan'],
]

export function RecipeBook1() {
  return (
    <>
      <Hero tone="ink" name="Recipe Book Vol 1" title={<>Mouth-watering meals. <span className="text-flame">Still lose weight.</span></>} text="60+ flexible dieting recipes to copy and paste into your current diet. Enjoy all your favourite meals without guilt."
        price="₹499" cta="Get the recipe book" href={buy.recipe1} cover="p-recipe1" coverAlt="ETF Flexible Dieting recipe book cover, 60+ recipes" />
      <Film tone="white" id="929887020" page="recipe-book" title="See what's in the Flexible Dieting Recipe Book" length="3:13" />
      <Meals tone="mist" />
      <Section tone="white" title="All of this is included">
        <Included cols="sm:grid-cols-3 lg:grid-cols-5" items={[['r-strategies', 'Aesthetic Transformation Strategies'], ['r-cookbook', 'ETF Cook Book'], ['r-bonus', 'Bonus diet plan'], ['p-calories', 'Guide to Calories'], ['r-foods', 'And more']]} />
      </Section>
      <Proof names={['shred-3', 'shred-2', 'shred-1', 'proof-2', 'proof-5', 'proof-3']} />
      <Stuck tone="white" />
      <Options tone="ink" one="This is an option if you have money to spend. You'll likely eat bland food, and you're at the mercy of the agency." third="Flexible, flavourful food set up by professionals, plus coaching on how to fit the recipes into your daily life." />
      <Worth tone="mist" total="₹33,000" rows={[['ETF Flexible Dieting Recipe Book', '₹10,000'], ['Bonus Diet Plan', '₹5,000'], ['Strategy for Fat Loss and Aesthetic Body', '₹5,000'], ['The How-To Manual', '₹5,000'], ['Macros Guide', '₹5,000'], ['ETF Cookbook', '₹3,000']]} />
      <Journey tone="white" />
      <Buy title="Bored of bland food?" text="Cook them, taste them, enjoy them. Buy now and get instant access." price="₹499" cta="Get the recipe book" href={buy.recipe1}
        guarantee="If you don't find 60 distinct, delicious dishes within 30 days of trying the recipes, ask for a full refund of ₹499." />
    </>
  )
}

export function RecipeBook2() {
  return (
    <>
      <Hero tone="white" name="Recipe Book Vol 2" title="Craving tasty meals while losing weight?" text="Meet Recipe Book 2.0, the ultimate guide to delicious, guilt-free living. 80+ no-oil recipes."
        cta="See price and get access" href={buy.recipe2} cover="p-recipe2" coverAlt="Recipe Book Vol 2 cover: Ekansh in a chef's hat, 80+ no-oil recipes" />
      <Film tone="ink" id="1040281101" page="recipe-book-2-0" title="Watch the Recipe Book 2.0 introduction" length="5:27" />
      <Section tone="mist" title="7 diet plans included" intro="All of these come with the book, at no extra cost.">
        <Included cols="sm:grid-cols-3 lg:grid-cols-4" items={plans} />
      </Section>
      <Proof names={['shred-3', 'shred-2', 'shred-1', 'proof-2', 'proof-5', 'proof-3']} />
      <Buy title="Taste the upgrade" text="Get Recipe Book Vol 2 with all seven diet plans, and start cooking today." cta="Get instant access" href={buy.recipe2} />
    </>
  )
}

export function Toolkit() {
  return (
    <>
      <Hero tone="flame" name="Ultimate Transformation Toolkit (UTT)" title="Transform your body. Keep the taste." text="Flexible dieting, gut health, pain-free workouts and personalised nutrition in one toolkit. No compromise on taste, comfort or mobility."
        price="₹899" was="₹33,000" cta="Get the toolkit" href={buy.utt} cover="p-utt" coverAlt="Ultimate Transformation Toolkit poster with all six guides" />
      <Film tone="white" id="1010472035" page="ultimate-transformation-toolkit" title="How the Ultimate Transformation Toolkit works" length="6:51" />
      <Section tone="mist" title="All of this is included">
        <Included cols="sm:grid-cols-3 lg:grid-cols-4" items={[['u-recipes', 'Flexible Dieting Recipe Book'], ['u-calories', 'Guide to Calories'], ['u-diets', '5 diet plans'], ['u-workout', 'Workout Prototype'], ['p-gut', 'Gut Mechanic Manual'], ['u-rehab', 'Rehab and Pain Management'], ['p-recipe2', 'Recipe Book Vol 2'], ...plans.slice(0, 4)]} />
      </Section>
      <Lessons id="utt" tone="white" />
      <Proof names={['client-1', 'client-7', 'client-3', 'proof-2', 'proof-5', 'proof-3']} />
      <Meals tone="white" />
      <Stuck tone="mist" />
      <Options tone="ink" one="Great if you have the money, but you're still restricted by someone else's schedule and a generic plan." third="A toolkit made by professionals for your health, nutrition and fitness, with guidance on fitting it into your daily life." />
      <Journey tone="white" />
      <Buy title="The full toolkit for ₹899" text="Instant, lifetime access. Use it at your own pace and come back to it anytime." price="₹899" cta="Get the toolkit" href={buy.utt}
        guarantee="Enjoy your favourite meals, gain a stronger body and get your life back, or your money is refunded." />
    </>
  )
}

export function Digestion() {
  return (
    <>
      <Hero tone="mist" name="The Digestion Mechanic Manual" title="Say goodbye to bloat and discomfort" text="Master your gut health with the elimination-reintroduction strategy: take problem foods out, then bring them back one at a time."
        price="₹299" cta="Get the manual" href={buy.gut} cover="p-gut" coverAlt="Gut Mechanic Manual poster: bloat-free living" />
      <Film tone="ink" id="931718711" page="the-digestion-mechanic-manual" title="Meet the Digestion Mechanic method" length="1:39" />
      <Section tone="white" title="Four diet plans for four kinds of gut">
        <dl className="grid gap-x-14 sm:grid-cols-2">
          {[['Low FODMAP', 'Limits certain carbs that ferment in the gut, then brings them back slowly. Often used by people with IBS (irritable bowel syndrome).'],
            ['Lactose-free', 'Swaps dairy for lactose-free alternatives, for people who cannot digest lactose.'],
            ['Gluten-free', 'Replaces wheat, barley and rye with foods like rice, quinoa and corn. Crucial for people with celiac disease.'],
            ['pH-balanced', 'Built around fruits and vegetables, with less processed food and meat.']].map(([t, d]) => (
            <div key={t} className="border-t border-ink/20 py-7"><dt className="font-display text-4xl font-bold uppercase">{t}</dt><dd className="mt-3">{d}</dd></div>
          ))}
        </dl>
      </Section>
      <Section tone="mist" title="All of this is included">
        <div className="grid gap-6 md:grid-cols-2">
          {[['p-digestion', 'The Gut Mechanic Manual'], ['g-foods', 'No Bloat Food Library'], ['g-supplements', 'Secret Supplement Guide']].map(([i, t], n) => (
            <div key={i} className={n === 0 ? 'md:col-span-2' : ''}><img src={img(i)} alt="" loading="lazy" className="w-full rounded-sm" /><p className="mt-3 text-xl font-semibold">{t}</p></div>
          ))}
        </div>
      </Section>
      <Proof names={['gut-1', 'gut-2', 'gut-3', 'shred-4', 'shred-6', 'shred-5']} />
      <Section tone="white" title="Karan Satya's story" intro="A case study on how his life changed after following these protocols for IBS, GERD and acid reflux.">
        <div className="max-w-4xl"><WatchLink poster="v-931447653" href={STORE + 'the-digestion-mechanic-manual'} title="Watch Karan's case study" length="15:19" /></div>
      </Section>
      <Section tone="ink" title="Ask yourself these questions">
        <ul className="grid gap-x-14 text-xl sm:grid-cols-2">
          {['Do you wish to never think about your digestion the whole day again?', 'Do you want back the hours that go down the drain solving gut issues?', 'Do you want to learn how your digestion adapts?', 'Do you want a list of supplements that support a flat belly?', 'Do you want Ekansh by your side, in the form of this manual, whenever you face an issue?', 'Do you want the Calorie Library included for free?'].map((q) => <li key={q} className="border-t border-white/25 py-5">{q}</li>)}
        </ul>
      </Section>
      <Stuck tone="mist" />
      <Lessons id="gut" tone="white" title="What you'll go through" />
      <Worth tone="mist" rows={[['The Gut Mechanic Manual', '₹25,999'], ['No Bloat Food Library', '₹4,999'], ['Secret Supplements To Fix Your Gut', '₹4,999'], ['Low FODMAP diet plan', '₹7,500'], ['Lactose-free diet plan', '₹7,500'], ['Gluten-free diet plan', '₹7,500'], ['pH-balanced diet plan', '₹7,500'], ['Calorie Library', '₹4,999']]} />
      <Buy title="If you said yes, start with your gut" text="Simple strategies to follow over the next 8-12 weeks, with four diet plans and the Calorie Library as a bonus." price="₹299" cta="Get the manual" href={buy.gut}
        guarantee="100% money-back satisfaction. This manual is for education and doesn't replace medical advice. See a doctor about lasting gut problems." />
    </>
  )
}

export function Diy() {
  const wins: [string, string, string][] = [['930979013', '0:54', 'A student on the course modules'], ['930978839', '0:17', 'A student on the first 2 months'], ['930978825', '0:26', 'A student who just joined'], ['930978771', '0:18', 'Students after a Zoom call']]
  return (
    <>
      <Hero tone="ink" name="The DIY Programme" title={<>Learn it once. <span className="text-flame">Never look elsewhere.</span></>} text="The 4 Pillar Integration Method gives you the tools to transform yourself, and others around you too. You practise and see results as you learn."
        price="₹6,999" was="₹33,000" cta="Join the DIY Programme" href={buy.diy} cover="p-diy" coverAlt="DIY Programme: the only nutritionist guide you need" />
      <Film tone="white" id="930193535" page="the-diy-programme" title="Watch the free DIY masterclass" length="20:00" />
      <Section tone="mist" title="Six guides in one programme">
        <Included items={[['p-diy', 'The only nutritionist guide you need'], ['diy-1', 'Build muscle and lose fat at the same time'], ['diy-3', 'Exercise programming and periodisation'], ['diy-5', 'Fatigue management'], ['diy-2', 'Digestion and gut health management'], ['diy-4', 'Bonus: personal branding and business secrets']]} />
      </Section>
      <Lessons id="diy" tone="white" title="The full curriculum" />
      <Section tone="ink" title="Wins from DIY students">
        <div className="max-w-4xl"><WatchLink poster="v-930978497" href={STORE + 'the-diy-programme'} title="A DIY student shares their experience" length="1:41" /></div>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {wins.map(([id, l, t]) => <WatchLink key={id} poster={`v-${id}`} href={STORE + 'the-diy-programme'} title={t} length={l} ratio="9 / 16" />)}
        </div>
      </Section>
      <Proof tone="white" names={['shred-3', 'client-1', 'shred-1', 'client-7', 'proof-5', 'client-3']} />
      <Stuck tone="mist" />
      <Options tone="ink" one="This is an option if you have money to spend. You'll likely eat bland food, and you're at the mercy of the agency." third="Expert knowledge that you own for life, so you can plan your own food and training the right way." />
      <Worth tone="white" rows={[['Only Nutrition Guide', '₹20,000'], ['Build Muscle and Lose Fat Guide', '₹20,000'], ['Exercise Programming and Periodisation Guide', '₹10,000'], ['Fatigue Management', '₹10,000'], ['Digestion and Gut Health Management', '₹10,000'], ['Bonus: Personal Branding and Business Secrets', '₹10,000']]} />
      <Buy title="Become the master of your diet and workouts" text="Get instant access to every module, the recipe book and the diet plans." price="₹6,999" cta="Join the DIY Programme" href={buy.diy}
        guarantee="Transform your body, or get your money back." />
    </>
  )
}
