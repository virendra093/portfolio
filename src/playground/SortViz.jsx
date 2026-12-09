import { useEffect, useMemo, useState } from 'react'
import { Pause, Play, RotateCcw, Shuffle, StepForward } from 'lucide-react'
import { Button } from '../components/ui'

const N = 24

const randomArray = () => Array.from({ length: N }, () => 8 + Math.floor(Math.random() * 92))

// Each algorithm returns a list of snapshots: { arr, active: [i, j] }
function bubble(input) {
  const a = [...input]
  const steps = [{ arr: [...a], active: [] }]
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      steps.push({ arr: [...a], active: [j, j + 1] })
      if (a[j] > a[j + 1]) {
        ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
        steps.push({ arr: [...a], active: [j, j + 1] })
      }
    }
  }
  steps.push({ arr: [...a], active: [] })
  return steps
}

function selection(input) {
  const a = [...input]
  const steps = [{ arr: [...a], active: [] }]
  for (let i = 0; i < a.length - 1; i++) {
    let min = i
    for (let j = i + 1; j < a.length; j++) {
      steps.push({ arr: [...a], active: [j, min] })
      if (a[j] < a[min]) min = j
    }
    if (min !== i) {
      ;[a[i], a[min]] = [a[min], a[i]]
      steps.push({ arr: [...a], active: [i, min] })
    }
  }
  steps.push({ arr: [...a], active: [] })
  return steps
}

function insertion(input) {
  const a = [...input]
  const steps = [{ arr: [...a], active: [] }]
  for (let i = 1; i < a.length; i++) {
    const keyVal = a[i]
    let j = i - 1
    while (j >= 0 && a[j] > keyVal) {
      a[j + 1] = a[j]
      steps.push({ arr: [...a], active: [j, j + 1] })
      j--
    }
    a[j + 1] = keyVal
    steps.push({ arr: [...a], active: [j + 1] })
  }
  steps.push({ arr: [...a], active: [] })
  return steps
}

function quick(input) {
  const a = [...input]
  const steps = [{ arr: [...a], active: [] }]
  function sort(lo, hi) {
    if (lo >= hi) return
    const pivot = a[hi]
    let i = lo
    for (let j = lo; j < hi; j++) {
      steps.push({ arr: [...a], active: [j, hi] })
      if (a[j] < pivot) {
        ;[a[i], a[j]] = [a[j], a[i]]
        steps.push({ arr: [...a], active: [i, j] })
        i++
      }
    }
    ;[a[i], a[hi]] = [a[hi], a[i]]
    steps.push({ arr: [...a], active: [i, hi] })
    sort(lo, i - 1)
    sort(i + 1, hi)
  }
  sort(0, a.length - 1)
  steps.push({ arr: [...a], active: [] })
  return steps
}

const algos = {
  'Bubble sort': { fn: bubble, time: 'O(n²)', space: 'O(1)' },
  'Selection sort': { fn: selection, time: 'O(n²)', space: 'O(1)' },
  'Insertion sort': { fn: insertion, time: 'O(n²) worst, O(n) best', space: 'O(1)' },
  'Quick sort': { fn: quick, time: 'O(n log n) average, O(n²) worst', space: 'O(log n)' },
}

export default function SortViz() {
  const [base, setBase] = useState(randomArray)
  const [algo, setAlgo] = useState('Bubble sort')
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [delay, setDelay] = useState(80)

  const steps = useMemo(() => algos[algo].fn(base), [algo, base])
  const done = idx >= steps.length - 1
  const step = steps[Math.min(idx, steps.length - 1)]

  useEffect(() => {
    if (!playing) return undefined
    if (done) {
      const t = setTimeout(() => setPlaying(false), 0)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setIdx((i) => i + 1), delay)
    return () => clearTimeout(t)
  }, [playing, idx, done, delay])

  function reset(nextBase) {
    setPlaying(false)
    setIdx(0)
    if (nextBase) setBase(nextBase)
  }

  return (
    <div>
      <div className="flex flex-wrap items-end gap-3">
        <label className="text-sm">
          <span className="block text-muted">Algorithm</span>
          <select
            value={algo}
            onChange={(e) => {
              setAlgo(e.target.value)
              reset()
            }}
            className="mt-1 rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-accent"
          >
            {Object.keys(algos).map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
        <Button onClick={() => (done ? (reset(), setPlaying(true)) : setPlaying((p) => !p))}>
          {playing ? <Pause size={16} /> : <Play size={16} />} {playing ? 'Pause' : done ? 'Replay' : 'Play'}
        </Button>
        <Button variant="secondary" onClick={() => !done && setIdx((i) => i + 1)} disabled={done}>
          <StepForward size={16} /> Step
        </Button>
        <Button variant="secondary" onClick={() => reset(randomArray())}>
          <Shuffle size={16} /> Shuffle
        </Button>
        <Button variant="ghost" onClick={() => reset()}>
          <RotateCcw size={16} /> Reset
        </Button>
        <label className="text-sm">
          <span className="block text-muted">Speed</span>
          <input
            type="range"
            min={10}
            max={400}
            step={10}
            value={410 - delay}
            onChange={(e) => setDelay(410 - Number(e.target.value))}
            aria-label="Animation speed"
            className="mt-2 accent-[var(--accent)]"
          />
        </label>
      </div>

      <div className="mt-6 flex h-56 items-end gap-1 rounded-xl border border-line bg-bg p-3" role="img" aria-label={`${algo} visualization, step ${idx + 1} of ${steps.length}`}>
        {step.arr.map((v, i) => (
          <div
            key={i}
            style={{ height: `${v}%` }}
            className={`flex-1 rounded-t transition-colors ${
              done ? 'bg-emerald-500' : step.active.includes(i) ? 'bg-accent2' : 'bg-accent/60'
            }`}
          />
        ))}
      </div>

      <p className="mt-3 font-mono text-xs text-muted">
        step {Math.min(idx + 1, steps.length)} / {steps.length} · time: {algos[algo].time} · space: {algos[algo].space}
      </p>
    </div>
  )
}
