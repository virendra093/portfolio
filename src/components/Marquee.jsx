// Infinite horizontal ticker of technologies. Pauses on hover.
// Each item uses margin-right (not flex gap) so the -50% loop is seamless.
export default function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="marquee-mask overflow-hidden border-y border-line bg-surface/40 py-4">
      <ul className="marquee-track flex w-max" aria-label="Technologies I work with">
        {row.map((t, i) => (
          <li
            key={`${t}-${i}`}
            aria-hidden={i >= items.length}
            className="mr-3 shrink-0 rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-xs text-muted"
          >
            <span className="mr-2 text-accent">◆</span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  )
}
