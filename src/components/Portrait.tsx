import { doctor } from '../data/content'

export default function Portrait() {
  if (doctor.photoUrl) {
    return (
      <figure className="portrait portrait-photo">
        <img src={doctor.photoUrl} alt={doctor.name} />
      </figure>
    )
  }

  return (
    <figure className="portrait portrait-placeholder" aria-label={`${doctor.name} portrait placeholder`}>
      <span className="portrait-initials">{doctor.initials}</span>
      <figcaption>Portrait to be added</figcaption>
    </figure>
  )
}
