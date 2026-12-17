/**
 * Site settings that are the same in every language.
 * All visible text lives in src/locales/<lang>.json.
 */
export const site = {
  initials: 'SM',
  /** Scrub-cap portrait, used on the About page. */
  photoUrl: '/images/dr-shimelis.webp',
  /** White-coat cutout, used in the home page cover. */
  heroPhotoUrl: '/images/dr-shimelis-coat.webp',
  phone: '',
  whatsapp: '',
  email: '',
}

/** Procedures featured on the home page, by slug. */
export const signatureSlugs = [
  'orthognathic-surgery',
  'dental-implants',
  'facial-trauma',
  'tmj-surgery',
]
