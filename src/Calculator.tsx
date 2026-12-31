import { useState } from 'react'
import { motion } from 'framer-motion'
import { macros } from './macros'
import { Video } from './ui'

const field = 'mt-2 block min-h-13 w-full rounded-sm border border-ink/40 bg-white px-4 text-lg'

function Choice({ legend, options, value, set }: { legend: string; options: [string, string][]; value: string; set: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="font-semibold">{legend}</legend>
      <div className="mt-2 flex gap-2">
        {options.map(([v, t]) => (
          <label key={v} className={`flex min-h-13 flex-1 items-center justify-center rounded-sm border px-3 text-center leading-tight transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-flame ${value === v ? 'border-ink bg-ink text-white' : 'border-ink/40 hover:border-ink'}`}>
            <input type="radio" name={legend} className="sr-only" checked={value === v} onChange={() => set(v)} />{t}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function Calculator() {
  const [f, setF] = useState({ sex: 'male', age: '30', height: '172', weight: '80', activity: '1.375', goal: '0.8' })
  const set = (k: keyof typeof f) => (v: string) => setF({ ...f, [k]: v })
  const r = macros({ sex: f.sex as 'male' | 'female', age: +f.age, height: +f.height, weight: +f.weight, activity: +f.activity, goal: +f.goal })
  const num = (k: 'age' | 'height' | 'weight', label: string, min: number, max: number) => (
    <label className="block font-semibold">{label}
      <input className={field + ' font-normal'} type="number" inputMode="decimal" min={min} max={max} value={f[k]} onChange={(e) => set(k)(e.target.value)} />
    </label>
  )
  return (
    <>
      <section className="wrap pt-12 pb-20 lg:pt-16">
        <h1>Macro calculator</h1>
        <p className="mt-6 max-w-xl text-xl text-ash">Find the calories and macros (protein, carbs and fat) that fit your body and your goal.</p>
      </section>
      <section className="bg-white py-20 text-ink">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <Choice legend="Sex" options={[['male', 'Male'], ['female', 'Female']]} value={f.sex} set={set('sex')} />
            <div className="grid grid-cols-3 gap-3">{num('age', 'Age', 18, 90)}{num('height', 'Height (cm)', 120, 230)}{num('weight', 'Weight (kg)', 35, 250)}</div>
            <label className="block font-semibold">How active are you?
              <select className={field + ' font-normal'} value={f.activity} onChange={(e) => set('activity')(e.target.value)}>
                <option value="1.2">Mostly sitting</option>
                <option value="1.375">Light exercise, 1-3 days a week</option>
                <option value="1.55">Exercise 3-5 days a week</option>
                <option value="1.725">Hard exercise, 6-7 days a week</option>
              </select>
            </label>
            <Choice legend="Your goal" options={[['0.8', 'Lose fat'], ['1', 'Maintain'], ['1.1', 'Gain muscle']]} value={f.goal} set={set('goal')} />
          </form>
          <div aria-live="polite">
            {r ? (
              <>
                <p className="font-semibold">Eat about</p>
                <p className="font-display text-[7rem] leading-[0.9] font-bold tabular-nums sm:text-[10rem]">{r.calories.toLocaleString('en-IN')}</p>
                <p className="mt-5 text-xl">calories a day</p>
                <dl className="mt-9 space-y-5">
                  {([['Carbs', r.carbs, 40], ['Protein', r.protein, 30], ['Fat', r.fat, 30]] as const).map(([t, g, pc]) => (
                    <div key={t}>
                      <div className="flex justify-between font-semibold"><dt>{t}, {pc}%</dt><dd className="tabular-nums">{g} g</dd></div>
                      <div className="mt-2 h-3 bg-mist"><motion.div className="h-full origin-left bg-flame" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ width: `${pc * 2.5}%` }} /></div>
                    </div>
                  ))}
                </dl>
              </>
            ) : (
              <p className="border-l-4 border-flame pl-5 text-xl">Please enter an age from 18 to 90, a height from 120 to 230 cm and a weight from 35 to 250 kg.</p>
            )}
            <p className="mt-9 text-base text-steel">This is an estimate for healthy adults (Mifflin-St Jeor formula), not medical advice. Speak to a doctor first if you are pregnant, unwell or taking medicine.</p>
          </div>
        </div>
      </section>
      <section className="wrap py-24">
        <h2>How to design your own diet plan</h2>
        <div className="mt-10"><Video source={{ yt: 'fg7JChzV4Kk' }} poster="v-fg7JChzV4Kk" title="How to design your own diet plan: macro split for muscle gain and fat loss" /></div>
      </section>
    </>
  )
}
