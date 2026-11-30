import { useEffect, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, CircleHelp, MessageSquareText, ShieldCheck } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { apiRequest } from '../lib/api'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

const brandName = '\u1ECCJ\u00C0 AI'

export function ContactPage() {
  const { user, signOut } = useAuth()
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    document.title = `Contact ${brandName}`
  }, [])

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    setSubmitting(true)
    setStatus(null)
    try {
      await apiRequest('/api/v1/accounts/contact/', {
        method: 'POST',
        body: JSON.stringify({
          name: String(form.get('name') || '').trim(),
          email: String(form.get('email') || '').trim(),
          topic: String(form.get('topic') || '').trim(),
          message: String(form.get('message') || '').trim(),
          website: String(form.get('website') || '').trim(),
        }),
      })
      formElement.reset()
      setStatus({ type: 'success', message: 'Your message has been submitted. We’ll get back to you by email.' })
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'We couldn’t submit your message. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return <div className="min-h-screen bg-gray-50 text-gray-900">
    <SiteHeader activePage="contact" signedIn={!!user} displayName={user?.username} onSignOut={signOut} />

    <main>
      <section className="contact-hero">
        <div className="page-container">
          <a href="/" className="contact-back-link"><ArrowLeft size={16} aria-hidden="true" /> Back to home</a>
          <div className="contact-hero-copy">
            <span className="contact-eyebrow"><MessageSquareText size={15} aria-hidden="true" /> We’re here to help</span>
            <h1>Help shape {brandName}</h1>
            <p>Have a question about {brandName}, need help sharing a model or dataset, or want to explore working together? Send us a message.</p>
          </div>
        </div>
      </section>

      <section className="page-container contact-content" aria-label={`Contact ${brandName}`}>
        <div className="contact-grid">
          <Card className="contact-form-card">
            <CardHeader>
              <CardTitle>Send us a message</CardTitle>
              <CardDescription>Share a few details so we can direct your question to the right place.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="contact-form" onSubmit={submitContact}>
                <div className="contact-honeypot" aria-hidden="true">
                  <Label htmlFor="contact-website">Leave this field empty</Label>
                  <Input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="contact-form-two-col">
                  <div><Label htmlFor="contact-name">Your name</Label><Input id="contact-name" name="name" autoComplete="name" required defaultValue={user?.username || ''} placeholder="Name" /></div>
                  <div><Label htmlFor="contact-email">Email address</Label><Input id="contact-email" name="email" type="email" autoComplete="email" required defaultValue={user?.email || ''} placeholder="you@example.com" /></div>
                </div>
                <div>
                  <Label htmlFor="contact-topic">What can we help with?</Label>
                  <select id="contact-topic" name="topic" required defaultValue="">
                    <option value="" disabled>Select a topic</option>
                    <option>Platform question</option>
                    <option>Upload or contribution support</option>
                    <option>Research or partnership</option>
                    <option>Report a problem</option>
                    <option>Other</option>
                  </select>
                </div>
                <div><Label htmlFor="contact-message">Message</Label><Textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Tell us how we can help…" /></div>
                {status && <p className={`contact-form-status contact-form-status-${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>{status.message}</p>}
                <Button type="submit" size="lg" disabled={submitting} className="contact-submit">{submitting ? 'Sending…' : 'Send message'} <ArrowRight size={16} aria-hidden="true" /></Button>
              </form>
            </CardContent>
          </Card>

          <aside className="contact-aside" aria-label="Contact information">
            <div className="contact-aside-intro">
              <h2>How can we help?</h2>
              <p>{brandName} brings models, datasets, and the people building with them into one shared marketplace.</p>
            </div>
            <Card className="contact-info-card">
              <CardContent>
                <span className="contact-info-icon"><CircleHelp size={20} aria-hidden="true" /></span>
                <div><h3>Platform support</h3><p>Questions about accounts, downloads, or using the marketplace.</p></div>
              </CardContent>
            </Card>
            <Card className="contact-info-card">
              <CardContent>
                <span className="contact-info-icon"><BookOpen size={20} aria-hidden="true" /></span>
                <div><h3>Contributions</h3><p>Help with publishing, versioning, metadata, or provenance.</p></div>
              </CardContent>
            </Card>
            <Card className="contact-info-card">
              <CardContent>
                <span className="contact-info-icon"><ShieldCheck size={20} aria-hidden="true" /></span>
                <div><h3>Research and partnerships</h3><p>Ideas for collaborations and responsible sharing across AI fields.</p></div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
}
