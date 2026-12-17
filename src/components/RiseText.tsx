import { Fragment, type CSSProperties } from 'react'

type RiseTextProps = {
  text: string
  /** Seconds before the first word starts to rise. */
  delay?: number
}

/**
 * Splits a heading into words that rise into place one after another,
 * the same entrance the home page cover uses for the doctor's name.
 */
export default function RiseText({ text, delay = 0.15 }: RiseTextProps) {
  const words = text.split(/\s+/).filter(Boolean)
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {/* The space sits outside the clipping box, where it is not collapsed. */}
          {index > 0 ? ' ' : null}
          <span className="rise-word">
            <span style={{ '--i': index, '--d': `${delay}s` } as CSSProperties}>{word}</span>
          </span>
        </Fragment>
      ))}
    </>
  )
}
