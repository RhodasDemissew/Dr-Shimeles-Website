import { useState, type FormEvent } from 'react'
import { saveBookingRequest } from '../data/booking'
import { useLanguage } from '../i18n/LanguageContext'

type BookingFormProps = {
  compact?: boolean
}

export default function BookingForm({ compact = false }: BookingFormProps) {
  const { t } = useLanguage()
  const procedures = t.content.procedures
  const hospitals = t.content.hospitals.filter((item) => item.current)
  const f = t.form

  const empty = {
    name: '',
    phone: '',
    hospital: hospitals[0].name,
    procedure: '',
    preferredDay: '',
    message: '',
  }

  const [form, setForm] = useState(empty)
  const [submitted, setSubmitted] = useState(false)

  // Hospital names differ per language; fall back to the first one if the
  // stored choice is not in the current list (e.g. after switching language).
  const hospital = hospitals.some((item) => item.name === form.hospital)
    ? form.hospital
    : hospitals[0].name

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    saveBookingRequest({ ...form, hospital })
    setSubmitted(true)
    setForm(empty)
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <p className="eyebrow">{f.successEyebrow}</p>
        <h2>{f.successTitle}</h2>
        <p>{f.successText}</p>
        <button className="btn btn-outline" type="button" onClick={() => setSubmitted(false)}>
          {f.sendAnother}
        </button>
      </div>
    )
  }

  return (
    <form className={compact ? 'form is-compact' : 'form'} onSubmit={onSubmit}>
      <label>
        {f.name}
        <input
          required
          name="name"
          autoComplete="name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
        />
      </label>
      <label>
        {f.phone}
        <input
          required
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder={f.phonePlaceholder}
          value={form.phone}
          onChange={(event) => setForm({ ...form, phone: event.target.value })}
        />
      </label>
      <label>
        {f.hospital}
        <select
          name="hospital"
          value={hospital}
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
        {f.procedure}
        <select
          name="procedure"
          value={form.procedure}
          onChange={(event) => setForm({ ...form, procedure: event.target.value })}
        >
          <option value="">{f.procedurePlaceholder}</option>
          {procedures.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.title}
            </option>
          ))}
          <option value="general-consultation">{f.generalConsultation}</option>
        </select>
      </label>
      <label>
        {f.preferredDay}
        <input
          name="preferredDay"
          placeholder={f.preferredDayPlaceholder}
          value={form.preferredDay}
          onChange={(event) => setForm({ ...form, preferredDay: event.target.value })}
        />
      </label>
      <label className="form-full">
        {f.message}
        <textarea
          name="message"
          rows={compact ? 4 : 5}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
        />
      </label>
      <div className="form-full form-actions">
        <button className="btn btn-gold" type="submit">
          {f.submit}
        </button>
        <p className="form-note">{f.note}</p>
      </div>
    </form>
  )
}
