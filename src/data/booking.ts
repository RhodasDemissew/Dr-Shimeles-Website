export type BookingRequest = {
  id: string
  name: string
  phone: string
  hospital: string
  procedure: string
  preferredDay: string
  message: string
  createdAt: string
}

const STORAGE_KEY = 'dr-shimelis-booking-requests'

export function saveBookingRequest(
  data: Omit<BookingRequest, 'id' | 'createdAt'>,
): BookingRequest {
  const request: BookingRequest = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }

  const existing = getBookingRequests()
  existing.unshift(request)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
  return request
}

export function getBookingRequests(): BookingRequest[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as BookingRequest[]) : []
  } catch {
    return []
  }
}
