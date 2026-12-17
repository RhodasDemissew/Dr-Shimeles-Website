/**
 * Patient reviews.
 *
 * Prototype only: reviews are saved in this browser (localStorage), like booking requests,
 * and stay "pending" until the practice has a way to approve them. Once a backend or form
 * service is connected, `publishedReviews` should come from there; never add invented
 * reviews here.
 */
export type Review = {
  id: string
  name: string
  procedure: string
  rating: number
  text: string
  createdAt: string
  status: 'pending' | 'published'
}

const STORAGE_KEY = 'dr-shimelis-reviews'

/** Reviews approved by the practice. Empty until real, consented reviews exist. */
export const publishedReviews: Review[] = []

export function getMyReviews(): Review[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Review[]) : []
  } catch {
    return []
  }
}

export function saveReview(data: Pick<Review, 'name' | 'procedure' | 'rating' | 'text'>): Review {
  const review: Review = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: 'pending',
  }
  const existing = getMyReviews()
  existing.unshift(review)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
  } catch {
    // Storage unavailable: the review is still shown for this visit.
  }
  return review
}
