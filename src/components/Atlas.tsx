import { useId, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { atlasRegions, fullView, JAW_PIVOT } from '../data/atlas'

/** Tooth spans along the jaw, front (incisor) to back (third molar). */
const TEETH: [number, number][] = [
  [97, 106],
  [107, 116],
  [117, 127],
  [128, 139],
  [140, 151],
  [152, 167],
  [168, 183],
  [184, 198],
]

const IMPLANT_TOOTH = 5
const WISDOM_TOOTH = 7

/** Drawing layers. The 3D explorer stacks them at different depths; flat views draw them all. */
export type AtlasPart = 'cranium' | 'face' | 'upperTeeth' | 'mandible'
export const ALL_PARTS: AtlasPart[] = ['cranium', 'face', 'upperTeeth', 'mandible']

function upperTooth([a, b]: [number, number]) {
  const m = (a + b) / 2
  return `M${a} 292 L${a} 304 Q${a} 310 ${m} 310 Q${b} 310 ${b} 304 L${b} 292`
}

function upperRoot([a, b]: [number, number]) {
  const m = (a + b) / 2
  return `M${a + 2} 292 C${a + 2} 281 ${m - 1} 275 ${m} 270 C${m + 1} 275 ${b - 2} 281 ${b - 2} 292`
}

function lowerTooth([a, b]: [number, number]) {
  const m = (a + b) / 2
  return `M${a} 330 L${a} 318 Q${a} 312 ${m} 312 Q${b} 312 ${b} 318 L${b} 330`
}

function lowerRoot([a, b]: [number, number]) {
  const m = (a + b) / 2
  return `M${a + 2} 330 C${a + 2} 342 ${m - 1} 349 ${m} 354 C${m + 1} 349 ${b - 2} 342 ${b - 2} 330`
}

/** Rotation that opens the lower jaw around the jaw joint (TMJ). A CSS transform, so it can animate. */
export function jawStyle(jaw: number): CSSProperties {
  return {
    transform: `rotate(${-jaw}deg)`,
    transformOrigin: `${JAW_PIVOT[0]}px ${JAW_PIVOT[1]}px`,
    transformBox: 'view-box',
  }
}

/* Lines draw on using their measured length (--len), set in Atlas below. */

function Cranium() {
  return (
    <g className="atlas-part">
      <path
        className="atlas-line"
       
        d="M112 178 C100 150 98 110 120 80 C150 38 220 22 280 34 C340 46 385 95 388 160 C390 205 372 240 345 262 C330 274 318 282 305 292 L301 312 C297 319 288 317 286 306 L284 280"
      />
      <path className="atlas-line atlas-fine" d="M262 252 C268 244 284 244 290 252" />
      <circle className="atlas-line" cx="301" cy="262" r="8" />
      <path className="atlas-line atlas-dashed" d="M206 26 C211 70 203 110 214 152 C220 180 214 210 226 236" />
      <path className="atlas-line atlas-dashed" d="M128 112 C180 88 282 96 330 176" />
    </g>
  )
}

function Face() {
  return (
    <g className="atlas-part">
      <path
        className="atlas-line"
       
        d="M112 178 C135 168 160 172 168 192 C172 214 158 232 135 232 C116 232 104 218 104 200 C104 190 107 183 112 178 Z"
      />
      <path className="atlas-line atlas-fine" d="M118 190 C130 184 148 186 156 198" />
      <path className="atlas-line" d="M112 178 C104 195 96 210 82 228" />
      <path className="atlas-line" d="M86 226 C100 232 106 248 102 262 C96 266 88 262 84 256" />
      <path className="atlas-line" d="M102 262 C96 272 92 282 94 292 L205 292" />
      <path className="atlas-line" d="M135 232 C140 250 152 262 175 256" />
      <path className="atlas-line" d="M205 292 C212 280 210 266 200 258" />
      <path className="atlas-line" d="M160 226 C170 246 190 250 210 246 C235 242 255 240 270 244" />
      <path className="atlas-line" d="M175 256 C200 262 240 258 268 256" />
    </g>
  )
}

function UpperTeeth() {
  return (
    <g className="atlas-part atlas-teeth">
      {TEETH.map((span, index) => (
        <g key={index}>
          <path className="atlas-line atlas-fine" d={upperRoot(span)} />
          <path className="atlas-line" d={upperTooth(span)} />
        </g>
      ))}
    </g>
  )
}

function Mandible({ jaw }: { jaw: number }) {
  return (
    <g className="atlas-part atlas-jaw" style={jawStyle(jaw)}>
      <path
        className="atlas-line"
       
        d="M96 330 C92 345 90 362 100 378 C110 392 140 394 175 388 C210 382 240 378 256 368 C268 360 272 340 270 320 C268 300 268 285 266 272 C264 262 272 254 280 258 C286 262 284 272 276 276 C270 280 262 280 258 290 C250 300 236 300 228 288 L222 268 C216 280 212 300 210 316 L205 330 L96 330"
      />
      <circle className="atlas-line atlas-fine" cx="130" cy="358" r="3" />
      <g className="atlas-teeth">
        {TEETH.map((span, index) => (
          <g key={index}>
            <path className="atlas-line atlas-fine" d={lowerRoot(span)} />
            <path className="atlas-line" d={lowerTooth(span)} />
          </g>
        ))}
      </g>
    </g>
  )
}

type OverlayShapes = { upper?: ReactNode; lower?: ReactNode }

/** Highlights for each procedure, split into the fixed upper skull and the movable lower jaw. */
function overlayShapes(slug: string, hatchId: string): OverlayShapes {
  switch (slug) {
    case 'orthognathic-surgery':
      return {
        upper: (
          <>
            <path className="atlas-zone" d="M94 292 L205 292 C212 280 210 266 200 258 L102 262 C96 272 92 282 94 292 Z" />
            <path className="atlas-cut" d="M90 270 C130 266 170 262 206 262" />
          </>
        ),
        lower: (
          <>
            <path className="atlas-zone" d="M96 330 L205 330 L210 316 C212 300 216 280 222 268 L228 288 C236 300 250 300 258 290 C262 300 268 320 270 330 C272 345 268 360 256 368 C240 378 210 382 175 388 C140 394 110 392 100 378 C90 362 92 345 96 330 Z" />
            <path className="atlas-cut" d="M218 300 C226 318 236 336 248 352" />
          </>
        ),
      }
    case 'dental-implants':
      return {
        lower: (
          <>
            <path className="atlas-zone" d={lowerTooth(TEETH[IMPLANT_TOOTH])} />
            <path className="atlas-accent" d="M155 330 L155 360 L159.5 366 L164 360 L164 330" />
            {[336, 342, 348, 354].map((y) => (
              <path key={y} className="atlas-accent" d={`M153 ${y} L166 ${y + 3}`} />
            ))}
            <path className="atlas-accent" d="M152 330 L167 330" />
          </>
        ),
      }
    case 'wisdom-teeth':
      return {
        upper: <path className="atlas-zone" d={upperTooth(TEETH[WISDOM_TOOTH])} />,
        lower: (
          <g transform="rotate(-28 191 340)">
            <path className="atlas-zone" d="M184 352 L184 336 Q184 330 191 330 Q198 330 198 336 L198 352 Z" />
            <path
              className="atlas-accent"
             
              d="M184 352 L184 336 Q184 330 191 330 Q198 330 198 336 L198 352 M186 352 C186 360 190 364 191 368 C192 364 196 360 196 352"
            />
          </g>
        ),
      }
    case 'tmj-surgery':
      return {
        upper: (
          <>
            <path className="atlas-accent" d="M262 252 C268 244 284 244 290 252" />
            <path className="atlas-accent" d="M266 256 C272 250 282 250 286 256" />
          </>
        ),
        lower: (
          <path className="atlas-zone" d="M266 272 C264 262 272 254 280 258 C286 262 284 272 276 276 C270 280 264 279 266 272 Z" />
        ),
      }
    case 'facial-trauma':
      return {
        upper: <path className="atlas-accent" d="M224 240 L218 246 L226 250 L220 258" />,
        lower: (
          <>
            <path className="atlas-accent" d="M122 332 L116 344 L124 352 L117 364 L125 374 L119 390" />
            <rect className="atlas-plate" x="104" y="360" width="34" height="8" rx="4" />
            {[110, 118, 124, 132].map((cx) => (
              <circle key={cx} className="atlas-accent" cx={cx} cy="364" r="1.8" />
            ))}
          </>
        ),
      }
    case 'oral-pathology':
      return {
        lower: (
          <>
            <ellipse className="atlas-zone" cx="236" cy="346" rx="15" ry="11" />
            <ellipse className="atlas-accent atlas-dashed" cx="236" cy="346" rx="15" ry="11" />
          </>
        ),
      }
    case 'cleft-lip-palate':
      return {
        upper: (
          <>
            <path className="atlas-zone" d="M84 256 C90 268 92 282 94 292 L118 292 C116 278 110 266 102 262 C96 266 88 262 84 256 Z" />
            <path className="atlas-accent atlas-dashed" d="M100 262 C102 272 104 282 106 292" />
          </>
        ),
      }
    case 'reconstructive-surgery':
      return {
        lower: (
          <>
            <path
              className="atlas-zone"
              fill={`url(#${hatchId})`}
              d="M100 378 C110 392 140 394 175 388 L175 352 L98 352 C92 360 94 370 100 378 Z"
            />
            <path className="atlas-accent" d="M98 352 L175 352 L175 388" />
          </>
        ),
      }
    default:
      return {}
  }
}

function Overlay({ slug, hatchId, jaw }: { slug: string; hatchId: string; jaw: number }) {
  const { upper, lower } = overlayShapes(slug, hatchId)
  return (
    <g className="atlas-overlay">
      {upper ? <g>{upper}</g> : null}
      {lower ? <g className="atlas-jaw" style={jawStyle(jaw)}>{lower}</g> : null}
    </g>
  )
}

type AtlasProps = {
  /** Procedure slug to highlight. */
  focus?: string | null
  /** Crop to the focused region instead of showing the whole skull. */
  cropped?: boolean
  /** Run the one-time line drawing animation. */
  drawing?: boolean
  /** Which layers of the skull to draw (default: all). */
  parts?: AtlasPart[]
  /** Draw the procedure highlight (default: true). */
  overlay?: boolean
  /** How far the lower jaw is opened, in degrees. */
  jaw?: number
  className?: string
  title?: string
}

export default function Atlas({
  focus = null,
  cropped = false,
  drawing = false,
  parts = ALL_PARTS,
  overlay = true,
  jaw = 0,
  className,
  title,
}: AtlasProps) {
  const hatchId = `atlas-hatch-${useId().replace(/:/g, '')}`
  const svgRef = useRef<SVGSVGElement>(null)

  // Measure each line so the draw-on animation knows its real length. (SVG pathLength would be
  // simpler, but Chrome ignores it for dashes inside 3D-transformed layers.)
  useLayoutEffect(() => {
    svgRef.current?.querySelectorAll<SVGGeometryElement>('.atlas-line, .atlas-accent').forEach((el) => {
      el.style.setProperty('--len', String(Math.ceil(el.getTotalLength()) + 1))
    })
  })
  const view = cropped && focus && atlasRegions[focus] ? atlasRegions[focus].view : fullView
  const viewWidth = view[2]

  // Zoomed-in crops would otherwise draw thick or hairline strokes depending on the zoom and the
  // plate size. --u is "drawing units per screen pixel", so crops can set line widths in pixels.
  useLayoutEffect(() => {
    const svg = svgRef.current
    if (!cropped || !svg) return
    const update = () => {
      const width = svg.clientWidth
      if (width) svg.style.setProperty('--u', String(viewWidth / width))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(svg)
    return () => observer.disconnect()
  }, [cropped, viewWidth])
  const classes = [
    'atlas',
    drawing ? 'is-drawing' : '',
    cropped ? 'is-cropped' : '',
    focus ? 'has-focus' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <svg
      ref={svgRef}
      className={classes}
      viewBox={view.join(' ')}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id={hatchId} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" className="atlas-hatch" />
        </pattern>
      </defs>
      <g className="atlas-skull">
        {parts.includes('cranium') ? <Cranium /> : null}
        {parts.includes('face') ? <Face /> : null}
        {parts.includes('upperTeeth') ? <UpperTeeth /> : null}
        {parts.includes('mandible') ? <Mandible jaw={jaw} /> : null}
      </g>
      {overlay && focus ? <Overlay key={focus} slug={focus} hatchId={hatchId} jaw={jaw} /> : null}
    </svg>
  )
}
