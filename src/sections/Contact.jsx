import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, CheckCircle2, Mail } from 'lucide-react'
import { site } from '../data/site'
import { Button, Card, Section } from '../components/ui'

const intents = [
  'Web app',
  'Backend API',
  'Student project',
  'Collaboration',
  'Hiring me',
]
const timelines = ['Not sure yet', 'Under 2 weeks', '1-2 months', '3+ months']
const budgets = ['Not applicable', 'Unpaid / learning', 'Small budget', 'Open to discuss']

const initial = { intent: '', idea: '', timeline: timelines[0], budget: budgets[0], name: '', email: '' }

const inputCls =
  'w-full rounded-xl border border-line bg-bg px-3 py-2.5 text-sm outline-none transition focus:border-accent'

export default function Contact() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | sent | error

  useEffect(() => {
    const onPrefill = (e) => {
      setForm((f) => ({ ...f, intent: f.intent || 'Collaboration', idea: `Idea: ${e.detail.idea}\n\nMy thoughts: ` }))
      setStep(1)
      setState('idle')
    }
    window.addEventListener('prefill-idea', onPrefill)
    return () => window.removeEventListener('prefill-idea', onPrefill)
  }, [])

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  function validate(s) {
    const e = {}
    if (s === 0 && !form.intent) e.intent = 'Please choose one option.'
    if (s === 1 && form.idea.trim().length < 10) e.idea = 'Please describe your idea in a few words (10+ characters).'
    if (s === 2) {
      if (!form.name.trim()) e.name = 'Please enter your name.'
      if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid email.'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function next() {
    if (validate(step)) setStep((s) => s + 1)
  }

  async function submit(e) {
    e.preventDefault()
    if (!validate(2)) return
    const key = import.meta.env.VITE_WEB3FORMS_KEY
    if (!key) {
      // Fallback so the form still works before you configure a key.
      const body = encodeURIComponent(
        `Intent: ${form.intent}\nTimeline: ${form.timeline}\nBudget: ${form.budget}\nFrom: ${form.name} (${form.email})\n\n${form.idea}`,
      )
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Portfolio enquiry: ' + form.intent)}&body=${body}`
      setState('sent')
      return
    }
    setState('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key,
          subject: `Portfolio enquiry: ${form.intent}`,
          name: form.name,
          email: form.email,
          intent: form.intent,
          timeline: form.timeline,
          budget: form.budget,
          message: form.idea,
        }),
      })
      const json = await res.json()
      if (!json.success) throw new Error('failed')
      setState('sent')
    } catch {
      setState('error')
    }
  }

  const steps = ['Intent', 'Idea', 'Details']

  return (
    <Section
      id="contact"
      eyebrow="Let's build together"
      title="Have an idea? Let's make it real."
      intro="Tell me what you want to build, whether it is your idea, mine, or something we shape together. I reply personally."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {state === 'sent' ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-10 text-center"
                role="status"
              >
                <CheckCircle2 size={48} className="text-emerald-500" />
                <h3 className="mt-4 text-xl font-semibold">Thank you, {form.name || 'friend'}!</h3>
                <p className="mt-2 max-w-sm text-sm text-muted">Your message is on its way. I will get back to you soon.</p>
                <div className="mt-6">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setForm(initial)
                      setStep(0)
                      setState('idle')
                    }}
                  >
                    Send another
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <ol className="mb-6 flex gap-2" aria-label="Progress">
                  {steps.map((s, i) => (
                    <li
                      key={s}
                      className={`flex-1 rounded-full py-1 text-center text-xs ${
                        i <= step ? 'bg-accent text-on-accent' : 'bg-line text-muted'
                      }`}
                      aria-current={i === step ? 'step' : undefined}
                    >
                      {s}
                    </li>
                  ))}
                </ol>

                {step === 0 && (
                  <fieldset>
                    <legend className="font-semibold">What would you like to do?</legend>
                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                      {intents.map((i) => (
                        <label
                          key={i}
                          className={`cursor-pointer rounded-xl border px-4 py-3 text-sm transition ${
                            form.intent === i ? 'border-accent bg-accent/10' : 'border-line hover:border-accent/60'
                          }`}
                        >
                          <input
                            type="radio"
                            name="intent"
                            value={i}
                            checked={form.intent === i}
                            onChange={() => set('intent', i)}
                            className="sr-only"
                          />
                          {i}
                        </label>
                      ))}
                    </div>
                    {errors.intent && <p className="mt-2 text-sm text-red-500">{errors.intent}</p>}
                  </fieldset>
                )}

                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="idea" className="font-semibold">Describe the idea</label>
                      <textarea
                        id="idea"
                        rows={5}
                        value={form.idea}
                        onChange={(e) => set('idea', e.target.value)}
                        className={`${inputCls} mt-2`}
                        placeholder="What problem are you solving and who is it for?"
                      />
                      {errors.idea && <p className="mt-1 text-sm text-red-500">{errors.idea}</p>}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="timeline" className="text-sm">Timeline (optional)</label>
                        <select id="timeline" value={form.timeline} onChange={(e) => set('timeline', e.target.value)} className={`${inputCls} mt-1`}>
                          {timelines.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="budget" className="text-sm">Budget (optional)</label>
                        <select id="budget" value={form.budget} onChange={(e) => set('budget', e.target.value)} className={`${inputCls} mt-1`}>
                          {budgets.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="name" className="font-semibold">Your name</label>
                      <input id="name" value={form.name} onChange={(e) => set('name', e.target.value)} className={`${inputCls} mt-2`} autoComplete="name" />
                      {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="font-semibold">Your email</label>
                      <input id="email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={`${inputCls} mt-2`} autoComplete="email" />
                      {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                    </div>
                    {state === 'error' && (
                      <p className="text-sm text-red-500" role="alert">
                        Something went wrong. Please try again or email me directly.
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-6 flex justify-between">
                  <Button type="button" variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                    Back
                  </Button>
                  {step < 2 ? (
                    <Button type="button" onClick={next}>Next</Button>
                  ) : (
                    <Button type="submit" disabled={state === 'sending'}>
                      {state === 'sending' ? 'Sending…' : 'Send message'}
                    </Button>
                  )}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </Card>

        <div className="space-y-4">
          <Card>
            <h3 className="font-semibold">Prefer direct contact?</h3>
            <a href={`mailto:${site.email}`} className="mt-3 flex items-center gap-2 text-sm text-accent hover:underline">
              <Mail size={16} /> {site.email}
            </a>
            {site.bookCall && (
              <a href={site.bookCall} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-sm text-accent hover:underline">
                <CalendarDays size={16} /> Book a call
              </a>
            )}
          </Card>
          <Card>
            <h3 className="font-semibold">Good fits</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
              <li>Hiring for a Java / backend role</li>
              <li>A student or startup MVP</li>
              <li>Open-source or learning projects</li>
            </ul>
          </Card>
        </div>
      </div>
    </Section>
  )
}
