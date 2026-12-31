import assert from 'node:assert/strict'
import { macros } from './macros.ts'

const base = { sex: 'male', age: 30, height: 180, weight: 80, activity: 1.2, goal: 1 } as const
// 800 + 1125 - 150 + 5 = 1780, x1.2 = 2136
assert.deepEqual(macros(base), { calories: 2140, carbs: 214, protein: 161, fat: 71 })
assert.equal(macros({ ...base, sex: 'female' })?.calories, 1940)
assert.equal(macros({ ...base, age: 12 }), null)
assert.equal(macros({ ...base, weight: NaN }), null)
console.log('macros ok')
