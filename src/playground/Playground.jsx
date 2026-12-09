import { useState } from 'react'
import { Card } from '../components/ui'
import ArrayListViz from './ArrayListViz'
import HashMapViz from './HashMapViz'
import SortViz from './SortViz'

const tabs = [
  { id: 'hashmap', label: 'HashMap', Component: HashMapViz },
  { id: 'arraylist', label: 'ArrayList', Component: ArrayListViz },
  { id: 'sorting', label: 'Sorting', Component: SortViz },
]

export default function Playground() {
  const [active, setActive] = useState('hashmap')
  const Current = tabs.find((t) => t.id === active).Component

  return (
    <Card className="p-4 sm:p-6">
      <div role="tablist" aria-label="Visualizers" className="mb-6 flex gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={active === t.id}
            onClick={() => setActive(t.id)}
            className={`rounded-lg px-4 py-2 text-sm transition ${
              active === t.id ? 'bg-accent text-on-accent' : 'border border-line text-muted hover:text-fg'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel">
        <Current />
      </div>
    </Card>
  )
}
