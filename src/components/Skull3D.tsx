import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { atlasRegions, fullView, rotateOnJaw } from '../data/atlas'
import Atlas from './Atlas'

const [VX, VY, VW, VH] = fullView

const LIMIT_Y = 40
const LIMIT_X = 24
const HOVER_Y = 14
const HOVER_X = 9
const JAW_MAX = 22
const TMJ_DEMO_ANGLE = 15

type Angles = { x: number; y: number }

type Skull3DProps = {
  procedures: { slug: string; title: string }[]
  active: string
  onSelect: (slug: string) => void
  drawing: boolean
  labels: { stage: string; dragHint: string; jaw: string; reset: string }
}

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value))

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * The atlas skull as a tiltable 3D object: its layers sit at different depths inside a
 * CSS perspective, so dragging (or moving the mouse) turns it. The lower jaw opens at the TMJ.
 */
export default function Skull3D({ procedures, active, onSelect, drawing, labels }: Skull3DProps) {
  const [jaw, setJaw] = useState(0)
  const objectRef = useRef<HTMLDivElement>(null)
  const target = useRef<Angles>({ x: 0, y: 0 })
  const current = useRef<Angles>({ x: 0, y: 0 })
  const frame = useRef(0)
  const drag = useRef<{ id: number; px: number; py: number; start: Angles } | null>(null)
  const turnedByUser = useRef(false)

  const apply = useCallback(() => {
    const el = objectRef.current
    if (!el) return
    const { x, y } = current.current
    el.style.transform = `rotateX(${x.toFixed(2)}deg) rotateY(${y.toFixed(2)}deg)`
    // Light falls from the upper left, so the shadow slides the opposite way as it turns.
    el.style.setProperty('--shade-x', `${(-y * 0.6).toFixed(1)}px`)
  }, [])

  /** Ease the current angles toward the target, stopping once they arrive. */
  const animate = useCallback(() => {
    cancelAnimationFrame(frame.current)
    if (prefersReducedMotion()) {
      current.current = { ...target.current }
      apply()
      return
    }
    const tick = () => {
      const c = current.current
      const t = target.current
      c.x += (t.x - c.x) * 0.14
      c.y += (t.y - c.y) * 0.14
      const done = Math.abs(t.x - c.x) < 0.02 && Math.abs(t.y - c.y) < 0.02
      if (done) {
        c.x = t.x
        c.y = t.y
      }
      apply()
      if (!done) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [apply])

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  // Selecting the jaw joint demonstrates it: the jaw swings open.
  useEffect(() => {
    if (active === 'tmj-surgery') setJaw((value) => (value === 0 ? TMJ_DEMO_ANGLE : value))
  }, [active])

  function turnTo(next: Angles) {
    target.current = { x: clamp(next.x, LIMIT_X), y: clamp(next.y, LIMIT_Y) }
    animate()
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest('.hotspot')) return
    drag.current = {
      id: event.pointerId,
      px: event.clientX,
      py: event.clientY,
      start: { ...target.current },
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const d = drag.current
    if (d && d.id === event.pointerId) {
      turnedByUser.current = true
      turnTo({
        x: d.start.x - (event.clientY - d.py) * 0.25,
        y: d.start.y + (event.clientX - d.px) * 0.35,
      })
      return
    }
    // A gentle tilt toward the mouse, until the visitor turns the skull themselves.
    if (event.pointerType !== 'mouse' || turnedByUser.current || prefersReducedMotion()) return
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    turnTo({ x: -ny * 2 * HOVER_X, y: nx * 2 * HOVER_Y })
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id === event.pointerId) drag.current = null
  }

  function onPointerLeave(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && !turnedByUser.current && !drag.current) turnTo({ x: 0, y: 0 })
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = 6
    const moves: Record<string, Angles> = {
      ArrowLeft: { x: 0, y: -step },
      ArrowRight: { x: 0, y: step },
      ArrowUp: { x: step, y: 0 },
      ArrowDown: { x: -step, y: 0 },
    }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    turnedByUser.current = true
    turnTo({ x: target.current.x + move.x, y: target.current.y + move.y })
  }

  function reset() {
    turnedByUser.current = false
    setJaw(0)
    turnTo({ x: 0, y: 0 })
  }

  return (
    <div className="skull3d">
      <div
        className="skull3d-stage"
        tabIndex={0}
        role="group"
        aria-label={labels.stage}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={onPointerLeave}
        onKeyDown={onKeyDown}
      >
        <div className="skull3d-object" ref={objectRef}>
          <div className="skull3d-shadow" aria-hidden="true" />
          <div className="skull3d-layer depth-back">
            <Atlas parts={['cranium']} focus={active} overlay={false} drawing={drawing} />
          </div>
          <div className="skull3d-layer depth-mid">
            <Atlas parts={['face']} focus={active} overlay={false} drawing={drawing} />
          </div>
          <div className="skull3d-layer depth-front">
            <Atlas parts={['upperTeeth', 'mandible']} focus={active} overlay={false} drawing={drawing} jaw={jaw} />
          </div>
          <div className="skull3d-layer depth-overlay">
            <Atlas parts={[]} focus={active} jaw={jaw} />
          </div>
          <div className="skull3d-layer depth-hotspots">
            {procedures.map((item) => {
              const region = atlasRegions[item.slug]
              const [x, y] = region.onJaw ? rotateOnJaw(region.hotspot, jaw) : region.hotspot
              const isActive = item.slug === active
              return (
                <button
                  key={item.slug}
                  type="button"
                  className={isActive ? 'hotspot is-active' : 'hotspot'}
                  style={{ left: `${((x - VX) / VW) * 100}%`, top: `${((y - VY) / VH) * 100}%` }}
                  aria-pressed={isActive}
                  aria-label={item.title}
                  title={item.title}
                  onClick={() => onSelect(item.slug)}
                >
                  <span aria-hidden="true" />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="skull3d-controls">
        <p className="skull3d-hint">{labels.dragHint}</p>
        <label className="skull3d-jaw">
          <span>{labels.jaw}</span>
          <input
            type="range"
            min={0}
            max={JAW_MAX}
            step={1}
            value={jaw}
            onChange={(event) => setJaw(Number(event.target.value))}
          />
        </label>
        <button type="button" className="skull3d-reset" onClick={reset}>
          {labels.reset}
        </button>
      </div>
    </div>
  )
}
