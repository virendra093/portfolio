import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../components/ui'

import { indexFor, javaStringHash, spread } from './javaHash'

const SAMPLES = ['apple', 'banana', 'cherry', 'date', 'elder', 'fig', 'grape', 'honey', 'iris', 'jade', 'kiwi', 'lemon', 'mango', 'nectar']

export default function HashMapViz() {
  const [cap, setCap] = useState(16)
  const [entries, setEntries] = useState([])
  const [key, setKey] = useState('')
  const [value, setValue] = useState('')
  const [last, setLast] = useState(null)
  const [message, setMessage] = useState('Add a key to see where it lands. Try keys like "Aa" and "BB", which famously collide.')

  const threshold = Math.floor(cap * 0.75)

  function putOne(state, k, v) {
    let { cap: c, entries: list } = state
    const hash = javaStringHash(k)
    const existing = list.find((e) => e.key === k)
    if (existing) {
      return { cap: c, entries: list.map((e) => (e.key === k ? { ...e, value: v } : e)), msg: `Key "${k}" already exists, so its value was replaced.`, k }
    }
    list = [...list, { key: k, value: v, hash }]
    let msg = `hash("${k}") = ${hash}, spread = ${spread(hash)}, index = ${indexFor(hash, c)}.`
    const bucketCount = list.filter((e) => indexFor(e.hash, c) === indexFor(hash, c)).length
    if (bucketCount > 1) msg += ' Collision! The entry is chained in the same bucket.'
    if (list.length > Math.floor(c * 0.75)) {
      c *= 2
      msg += ` Size exceeded the threshold, so capacity doubled to ${c} and every entry was rehashed.`
    }
    return { cap: c, entries: list, msg, k }
  }

  function put(k, v) {
    const r = putOne({ cap, entries }, k, v)
    setCap(r.cap)
    setEntries(r.entries)
    setLast(r.k)
    setMessage(r.msg)
  }

  function submit(e) {
    e.preventDefault()
    if (!key.trim()) return
    put(key.trim(), value.trim() || String(entries.length + 1))
    setKey('')
    setValue('')
  }

  function addSamples() {
    let state = { cap, entries }
    let lastKey = null
    let msg = ''
    SAMPLES.slice(0, 5).forEach((s, i) => {
      const r = putOne(state, s, String(state.entries.length + i + 1))
      state = r
      lastKey = r.k
      msg = r.msg
    })
    setCap(state.cap)
    setEntries(state.entries)
    setLast(lastKey)
    setMessage(msg)
  }

  function remove() {
    if (!key.trim()) return setMessage('Type the key you want to remove.')
    const k = key.trim()
    if (!entries.some((e) => e.key === k)) return setMessage(`Key "${k}" is not in the map.`)
    setEntries(entries.filter((e) => e.key !== k))
    setMessage(`Removed "${k}". Note: HashMap never shrinks its table automatically.`)
    setKey('')
  }

  function clear() {
    setEntries([])
    setCap(16)
    setLast(null)
    setMessage('Map cleared. Default capacity is 16 with load factor 0.75.')
  }

  const buckets = Array.from({ length: cap }, (_, i) => entries.filter((e) => indexFor(e.hash, cap) === i))

  return (
    <div>
      <form onSubmit={submit} className="flex flex-wrap items-end gap-3">
        <label className="text-sm">
          <span className="block text-muted">Key</span>
          <input value={key} onChange={(e) => setKey(e.target.value)} className="mt-1 w-36 rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-accent" />
        </label>
        <label className="text-sm">
          <span className="block text-muted">Value</span>
          <input value={value} onChange={(e) => setValue(e.target.value)} className="mt-1 w-28 rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-accent" />
        </label>
        <Button type="submit">put()</Button>
        <Button type="button" variant="secondary" onClick={remove}>remove()</Button>
        <Button type="button" variant="secondary" onClick={addSamples}>Add 5 samples</Button>
        <Button type="button" variant="ghost" onClick={clear}>Clear</Button>
      </form>

      <p className="mt-4 rounded-lg border border-line bg-bg p-3 font-mono text-xs text-muted" role="status" aria-live="polite">{message}</p>

      <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-muted">
        <span>capacity: <b className="text-fg">{cap}</b></span>
        <span>size: <b className="text-fg">{entries.length}</b></span>
        <span>threshold (0.75): <b className="text-fg">{threshold}</b></span>
      </div>

      <div className="mt-3 max-h-96 overflow-y-auto rounded-xl border border-line">
        {buckets.map((chain, i) => (
          <div key={i} className="flex items-center gap-3 border-b border-line px-3 py-1.5 last:border-b-0">
            <span className="w-8 shrink-0 font-mono text-xs text-muted">[{i}]</span>
            <div className="flex min-h-7 flex-wrap items-center gap-1.5">
              {chain.map((e, j) => (
                <motion.span
                  key={e.key}
                  layout
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-xs ${
                    last === e.key ? 'border-accent bg-accent/15 text-accent' : 'border-line bg-surface'
                  }`}
                >
                  {j > 0 && <span className="text-muted">→</span>}
                  {e.key}: {e.value}
                </motion.span>
              ))}
              {chain.length > 1 && <span className="rounded bg-amber-500/15 px-1.5 text-[10px] text-amber-500">collision</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
