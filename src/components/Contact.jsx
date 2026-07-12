import { useEffect, useState } from 'react'
import site from '../config/site'

/* --------------------------------------------------------------- fields */
const INITIAL = {
  names: '',
  email: '',
  date: '',
  venue: '',
  package: '',
  source: '',
  message: '',
}

function validate(values) {
  const errors = {}
  if (!values.names.trim()) errors.names = 'Please tell us your names.'
  if (!values.email.trim()) errors.email = 'We need an email to reply to.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'That email doesn\u2019t look quite right.'
  if (!values.date) errors.date = 'A rough date is fine — you can change it later.'
  if (!values.message.trim()) errors.message = 'Tell us a little about your day.'
  return errors
}

function Field({ label, name, error, children, full }) {
  return (
    <div className={`form__field ${full ? 'form__field--full' : ''} ${error ? 'has-error' : ''}`}>
      <label className="form__label" htmlFor={name}>{label}</label>
      {children}
      <p className="form__error" role={error ? 'alert' : undefined}>{error || ''}</p>
    </div>
  )
}

/* ---------------------------------------------------------------- section */
export default function Contact() {
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  // Service cards can prefill the package selector ("Check your date" CTA)
  useEffect(() => {
    const onPrefill = (e) => setValues((v) => ({ ...v, package: e.detail }))
    window.addEventListener('prefill-package', onPrefill)
    return () => window.removeEventListener('prefill-package', onPrefill)
  }, [])

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return

    setStatus('sending')
    try {
      const endpoint = site.contact.formEndpoint
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error('send failed')
      } else {
        // DEMO MODE — no endpoint configured in site.js yet.
        await new Promise((r) => setTimeout(r, 900))
      }
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const c = site.contactSection

  return (
    <section id="contact" className="contact">
      <div className="container contact__grid">
        {/* Left: warm intro + direct channels */}
        <div className="contact__intro">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2 className="h2">{c.heading}</h2>
          <p className="contact__sub">{c.sub}</p>

          <div className="contact__channels">
            <div className="contact__channel">
              <span className="contact__channel-label">Email</span>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </div>
            <div className="contact__channel">
              <span className="contact__channel-label">WhatsApp</span>
              <a href={site.contact.whatsapp} target="_blank" rel="noreferrer">{site.contact.phone}</a>
            </div>
            <div className="contact__channel">
              <span className="contact__channel-label">Instagram</span>
              <a href={site.contact.instagram} target="_blank" rel="noreferrer">{site.contact.instagramHandle}</a>
            </div>
          </div>
        </div>

        {/* Right: the inquiry form / success state */}
        {status === 'success' ? (
          <div className="form-success" role="status">
            <div className="form-success__mark" aria-hidden="true">
              <svg width="26" height="20" viewBox="0 0 26 20"><path d="M2 10.5 L9.5 17.5 L24 2.5" /></svg>
            </div>
            <h3 className="form-success__heading">{c.successHeading}</h3>
            <p className="form-success__body">{c.successBody}</p>
            <a className="form-success__wa" href={site.contact.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp us →
            </a>
          </div>
        ) : (
          <form className="form" onSubmit={onSubmit} noValidate>
            <Field label="Your names" name="names" error={errors.names}>
              <input id="names" className="form__input" type="text" autoComplete="name"
                placeholder="e.g. Ada & Tunde" value={values.names} onChange={set('names')} />
              <span className="form__underline" aria-hidden="true" />
            </Field>

            <Field label="Email" name="email" error={errors.email}>
              <input id="email" className="form__input" type="email" autoComplete="email"
                placeholder="you@example.com" value={values.email} onChange={set('email')} />
              <span className="form__underline" aria-hidden="true" />
            </Field>

            <Field label="Wedding date" name="date" error={errors.date}>
              <input id="date" className="form__input" type="date" value={values.date} onChange={set('date')} />
              <span className="form__underline" aria-hidden="true" />
            </Field>

            <Field label="Venue / location" name="venue">
              <input id="venue" className="form__input" type="text"
                placeholder="Venue, city — or 'still deciding'" value={values.venue} onChange={set('venue')} />
              <span className="form__underline" aria-hidden="true" />
            </Field>

            <Field label="Package you're considering" name="package">
              <select id="package" className="form__input" value={values.package} onChange={set('package')}>
                <option value="">Select a collection</option>
                {c.packageOptions.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <span className="form__underline" aria-hidden="true" />
            </Field>

            <Field label="How did you find us?" name="source">
              <select id="source" className="form__input" value={values.source} onChange={set('source')}>
                <option value="">Choose one</option>
                {c.sourceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <span className="form__underline" aria-hidden="true" />
            </Field>

            <Field label="Tell us about your day" name="message" error={errors.message} full>
              <textarea id="message" className="form__input" rows="4"
                placeholder="How you met, what your day looks like, anything you want us to know…"
                value={values.message} onChange={set('message')} />
              <span className="form__underline" aria-hidden="true" />
            </Field>

            {status === 'error' && (
              <p className="form__error form__field--full" role="alert">
                The message didn&rsquo;t send. Please try again, or email us directly at {site.contact.email}.
              </p>
            )}

            <button className="form__submit" type="submit" disabled={status === 'sending'} data-cursor="true">
              {status === 'sending' ? 'Sending…' : 'Send enquiry'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
