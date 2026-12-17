import type { CSSProperties } from 'react'

type MarqueeItem = { name: string; role?: string }

type MarqueeProps = {
  items: MarqueeItem[]
  /** Move left-to-right instead of right-to-left. */
  reverse?: boolean
  /** Seconds for one full loop; longer lists should move at the same speed, so scale it. */
  seconds?: number
  variant?: 'cards' | 'names'
  label: string
}

/**
 * A continuously scrolling row. The list is rendered twice and the track slides by exactly
 * one copy, so the loop is seamless. It pauses on hover or keyboard focus and stands still
 * (wrapping normally) for visitors who prefer reduced motion.
 */
export default function Marquee({ items, reverse = false, seconds, variant = 'cards', label }: MarqueeProps) {
  // Each copy must be wider than the screen for a gap-free loop, so short lists repeat.
  const loop = items.length < 6 ? [...items, ...items] : items
  const duration = seconds ?? Math.max(20, loop.length * 5)
  const style = { '--marquee-duration': `${duration}s` } as CSSProperties

  const renderList = (copy: number) => (
    <ul className="marquee-list" aria-hidden={copy === 1 ? true : undefined}>
      {loop.map((item, index) => (
        <li key={`${item.name}-${index}`} className={variant === 'cards' ? 'marquee-card' : 'marquee-name'}>
          <strong>{item.name}</strong>
          {variant === 'cards' && item.role ? <span>{item.role}</span> : null}
        </li>
      ))}
    </ul>
  )

  return (
    <div
      className={`marquee marquee-${variant}${reverse ? ' is-reverse' : ''}`}
      style={style}
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <div className="marquee-track">
        {renderList(0)}
        {renderList(1)}
      </div>
    </div>
  )
}
