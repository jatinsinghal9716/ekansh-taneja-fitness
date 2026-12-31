export type Input = { sex: 'male' | 'female'; age: number; height: number; weight: number; activity: number; goal: number }

// Mifflin-St Jeor resting calories x activity x goal, split 40% carbs / 30% protein / 30% fat.
export function macros(i: Input) {
  const ok = i.age >= 18 && i.age <= 90 && i.height >= 120 && i.height <= 230 && i.weight >= 35 && i.weight <= 250
  if (!ok) return null
  const rest = 10 * i.weight + 6.25 * i.height - 5 * i.age + (i.sex === 'male' ? 5 : -161)
  const calories = Math.round((rest * i.activity * i.goal) / 10) * 10
  return {
    calories,
    carbs: Math.round((calories * 0.4) / 4),
    protein: Math.round((calories * 0.3) / 4),
    fat: Math.round((calories * 0.3) / 9),
  }
}
