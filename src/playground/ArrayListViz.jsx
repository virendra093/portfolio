import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../components/ui'

// Models java.util.ArrayList growth: lazy default capacity 10, then newCap = old + (old >> 1)
export default function ArrayListViz() {
  const [cap, setCap] = useState(0)
  const [items, setItems] = useState([])
  const [message, setMessage] = useState('new ArrayList<>() starts with an empty array. Capacity 10 is allocated on the first add().')

  function addMany(count) {
    let c = cap
    let list = [...items]
    let msg = ''
    for (let i = 0; i < count; i++) {
      if (list.length === c) {
        const next = c === 0 ? 10 : c + (c >> 1)
        msg = c === 0 ? `First add(): allocated capacity ${next}.` : `Full at ${c}. Grew to ${next} (old + old/2) and copied ${list.length} elements.`
        c = next
      }
      list = [...list, list.length + 1]
    }
    setCap(c)
    setItems(list)
    setMessage(msg || `Added without resizing. size = ${list.length}, capacity = ${c}.`)
  }

  function removeLast() {
    if (!items.length) return setMessage('The list is empty.')
    setItems(items.slice(0, -1))
    setMessage('Removed the last element, which is O(1). Capacity stays the same. Use trimToSize() to shrink.')
  }

  function clear() {
    setItems([])
    setMessage('clear() empties the list but keeps the underlying capacity.')
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => addMany(1)}>add()</Button>
        <Button variant="secondary" onClick={() => addMany(5)}>Add 5</Button>
        <Button variant="secondary" onClick={removeLast}>remove last</Button>
        <Button variant="ghost" onClick={clear}>clear()</Button>
      </div>
      <p className="mt-4 rounded-lg border border-line bg-bg p-3 font-mono text-xs text-muted" role="status" aria-live="polite">{message}</p>
      <p className="mt-3 font-mono text-xs text-muted">
        size: <b className="text-fg">{items.length}</b> · capacity: <b className="text-fg">{cap}</b>
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {Array.from({ length: cap }, (_, i) => (
          <motion.div
            key={i}
            layout
            className={`grid h-10 w-10 place-items-center rounded-md border font-mono text-xs ${
              i < items.length ? 'border-accent bg-accent/15 text-accent' : 'border-dashed border-line text-muted'
            }`}
          >
            {i < items.length ? items[i] : ''}
          </motion.div>
        ))}
        {cap === 0 && <p className="text-sm text-muted">Empty backing array (length 0).</p>}
      </div>
    </div>
  )
}
