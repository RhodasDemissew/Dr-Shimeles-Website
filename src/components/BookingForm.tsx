import { useState, type FormEvent } from 'react'
import { hospitals, procedures } from '../data/content'
import { saveBookingRequest } from '../data/booking'

type BookingFormProps = {
  compact?: boolean
}

const empty = {
  name: '',
  phone: '',
  hospital: hospitals[0].name,
  procedure: '',
  preferredDay: '',
  message: '',
}

export default function BookingForm({ compact = false }: BookingFormProps) {
  const [form, setForm] = useState(empty)
  const [submitted, setSubmitted] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    saveBookingRequest(form)
    setSubmitted(true)
    setForm(empty)
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <p className="eyebrow">Request received</p>
        <h2>Thank you. Your consultation request is saved on this device.</h2>
        <p>
          This is a demo form — it does not yet send a message to the hospital. Please also call
          Lancet General Hospital to confirm. Once Dr. Shimelis provides a WhatsApp or email, this
          form will be connected.
        </p>
        <button className="btn btn-outline" type="button" onClick={() => setSubmitted(false)}>
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form className={compact ? 'form is-compact' : 'form'} onSubmit={onSubmit}>
      <label>
        Full name
        <input
          required
          name="name"
          autoComplete="name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
        />
      </label>
      <label>
        Phone
        <input
          required
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+251 …"
          value={form.phone}
          onChange={(event) => setForm({ ...form, phone: event.target.value })}
        />
      </label>
      <label>
        Preferred hospital
        <select
          name="hospital"
          value={form.hospital}
          onChange={(event) => setForm({ ...form, hospital: event.target.value })}
        >
          {hospitals.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Area of interest
        <select
          name="procedure"
          value={form.procedure}
          onChange={(event) => setForm({ ...form, procedure: event.target.value })}
        >
          <option value="">Select a procedure</option>
          {procedures.map((item) => (
            <option key={item.slug} value={item.title}>
              {item.title}
            </option>
          ))}
          <option value="General consultation">General consultation</option>
        </select>
      </label>
      <label>
        Preferred day
        <input
          name="preferredDay"
          placeholder="Monday, Wednesday, or another day"
          value={form.preferredDay}
          onChange={(event) => setForm({ ...form, preferredDay: event.target.value })}
        />
      </label>
      <label className="form-full">
        Message
        <textarea
          name="message"
          rows={compact ? 4 : 5}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
        />
      </label>
      <div className="form-full form-actions">
        <button className="btn btn-gold" type="submit">
          Request appointment
        </button>
        <p className="form-note">Demo only — saved in this browser until email is connected.</p>
      </div>
    </form>
  )
}
