/**
 * Geometry for the anatomical atlas illustration (src/components/Atlas.tsx).
 * Coordinates are in the skull drawing's 420 × 440 viewBox.
 */
export type AtlasRegion = {
  /** Marker position for the interactive explorer. */
  hotspot: [number, number]
  /** The marker sits on the lower jaw and moves when the jaw opens. */
  onJaw?: boolean
  /** Cropped view [x, y, width, height] used for card and page illustrations. Keep it 4:3 and
   *  wide enough to show the surrounding jaw and skull, so the area is recognisable. */
  view: [number, number, number, number]
}

export const ATLAS_SIZE = { width: 420, height: 440 }

export const atlasRegions: Record<string, AtlasRegion> = {
  'orthognathic-surgery': { hotspot: [150, 272], view: [48, 140, 280, 210] },
  'dental-implants': { onJaw: true, hotspot: [160, 348], view: [70, 222, 220, 165] },
  'wisdom-teeth': { onJaw: true, hotspot: [193, 320], view: [100, 214, 220, 165] },
  'tmj-surgery': { hotspot: [276, 266], view: [150, 160, 220, 165] },
  'facial-trauma': { hotspot: [222, 248], view: [40, 90, 320, 240] },
  'oral-pathology': { onJaw: true, hotspot: [236, 346], view: [120, 236, 220, 165] },
  'cleft-lip-palate': { hotspot: [92, 276], view: [30, 170, 220, 165] },
  'reconstructive-surgery': { onJaw: true, hotspot: [132, 378], view: [40, 210, 260, 195] },
}

/** Full-skull view. */
export const fullView: [number, number, number, number] = [40, 10, 370, 400]

/** Centre of the jaw joint (condyle), the point the lower jaw rotates around. */
export const JAW_PIVOT: [number, number] = [275, 266]

/** Where a point on the lower jaw ends up when the jaw is opened by `jaw` degrees. */
export function rotateOnJaw([x, y]: [number, number], jaw: number): [number, number] {
  const rad = (-jaw * Math.PI) / 180
  const dx = x - JAW_PIVOT[0]
  const dy = y - JAW_PIVOT[1]
  return [
    JAW_PIVOT[0] + dx * Math.cos(rad) - dy * Math.sin(rad),
    JAW_PIVOT[1] + dx * Math.sin(rad) + dy * Math.cos(rad),
  ]
}
