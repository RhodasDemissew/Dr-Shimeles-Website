import { useState, type SubmitEvent } from 'react'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { StarRatingInput, Stars } from '../components/StarRating'
import { getMyReviews, publishedReviews, saveReview, type Review } from '../data/reviews'
import { useLanguage } from '../i18n/LanguageContext'

const MIN_LENGTH = 20

const empty = { name: '', procedure: '', rating: 0, text: '', consent: false }

export default function Reviews() {
  const { t, lang } = useLanguage()
  const r = t.reviews
  const procedures = t.content.procedures
  const [mine, setMine] = useState<Review[]>(getMyReviews)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState<{ rating?: string; text?: string }>({})
  const [submitted, setSubmitted] = useState(false)

  const reviews = [...mine, ...publishedReviews]
  const procedureTitle = (slug: string) => procedures.find((item) => item.slug === slug)?.title
  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(lang === 'am' ? 'am-ET' : 'en-GB', { dateStyle: 'medium' }).format(new Date(iso))

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: typeof errors = {}
    if (!form.rating) next.rating = r.ratingRequired
    if (form.text.trim().length < MIN_LENGTH) next.text = r.experienceTooShort
    setErrors(next)
    if (Object.keys(next).length) return

    const review = saveReview({
      name: form.name.trim(),
      procedure: form.procedure,
      rating: form.rating,
      text: form.text.trim(),
    })
    setMine((list) => [review, ...list])
    setForm(empty)
    setSubmitted(true)
  }

  return (
    <>
      <Seo title={r.seoTitle} description={r.seoDescription} />
      <PageHeader eyebrow={r.eyebrow} title={r.title} intro={r.intro} />

      <section className="section">
        <div className="container reviews-grid">
          <div>
            <h2>{r.listTitle}</h2>
            {reviews.length === 0 ? (
              <div className="empty-state">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M8 10h32v22H20l-8 7v-7H8z" />
                  <path d="M16 19h16M16 25h10" />
                </svg>
                <h3>{r.emptyTitle}</h3>
                <p>{r.emptyText}</p>
              </div>
            ) : (
              <ul className="review-list">
                {reviews.map((item) => (
                  <li key={item.id} className={item.status === 'pending' ? 'review is-pending' : 'review'}>
                    <div className="review-head">
                      <Stars value={item.rating} label={r.starsOutOf.replace('{n}', String(item.rating))} />
                      <time dateTime={item.createdAt}>{formatDate(item.createdAt)}</time>
                    </div>
                    <p className="review-text">{item.text}</p>
                    <p className="review-meta">
                      <strong>{item.name || r.anonymous}</strong>
                      {item.procedure && procedureTitle(item.procedure) ? (
                        <span>{procedureTitle(item.procedure)}</span>
                      ) : null}
                    </p>
                    {item.status === 'pending' ? <p className="review-pending">{r.pendingLabel}</p> : null}
                  </li>
                ))}
              </ul>
            )}

            <div className="aside-card review-guidelines">
              <h3>{r.guidelinesTitle}</h3>
              <ul className="check-list">
                {r.guidelines.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="review-form-card" id="write-review">
            {submitted ? (
              <div className="form-success" role="status">
                <h2>{r.successTitle}</h2>
                <p>{r.successText}</p>
                <button className="btn btn-outline" type="button" onClick={() => setSubmitted(false)}>
                  {r.writeAnother}
                </button>
              </div>
            ) : (
              <form className="form review-form" onSubmit={onSubmit} noValidate>
                <h2 className="form-full">{r.formTitle}</h2>
                <div className="form-full">
                  <StarRatingInput
                    legend={r.rating}
                    names={r.ratingNames}
                    value={form.rating}
                    onChange={(rating) => setForm({ ...form, rating })}
                    error={errors.rating}
                  />
                </div>
                <label>
                  {r.name}
                  <input
                    name="name"
                    autoComplete="given-name"
                    maxLength={60}
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                  />
                  <small className="field-hint">{r.nameHint}</small>
                </label>
                <label>
                  {r.procedure}
                  <select
                    name="procedure"
                    value={form.procedure}
                    onChange={(event) => setForm({ ...form, procedure: event.target.value })}
                  >
                    <option value="">{r.procedurePlaceholder}</option>
                    {procedures.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="form-full">
                  {r.experience}
                  <textarea
                    name="text"
                    rows={6}
                    maxLength={1500}
                    required
                    aria-invalid={errors.text ? true : undefined}
                    aria-describedby="review-text-hint"
                    value={form.text}
                    onChange={(event) => setForm({ ...form, text: event.target.value })}
                  />
                  <small className="field-hint" id="review-text-hint">
                    {r.experienceHint}
                  </small>
                  {errors.text ? <span className="field-error">{errors.text}</span> : null}
                </label>
                <label className="form-full checkbox">
                  <input
                    type="checkbox"
                    required
                    checked={form.consent}
                    onChange={(event) => setForm({ ...form, consent: event.target.checked })}
                  />
                  <span>{r.consent}</span>
                </label>
                <div className="form-full form-actions">
                  <button className="btn btn-gold" type="submit" disabled={!form.consent}>
                    {r.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
